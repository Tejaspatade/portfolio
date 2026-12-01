import { useCallback, useEffect, useRef, useState } from 'react'
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiArrowUp } from 'react-icons/fi'

const SIZE = 18 // cells per side
const CELL = 18 // canvas pixels per cell; CSS scales the canvas to fit
const TICK = 110 // ms per move
const BEST_KEY = 'snake-best'

type Point = { x: number; y: number }
type DirName = 'up' | 'down' | 'left' | 'right'
type GameState = 'ready' | 'playing' | 'over'

const DIRS: Record<DirName, Point> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
}

const KEYS: Record<string, DirName> = {
  ArrowUp: 'up',
  w: 'up',
  ArrowDown: 'down',
  s: 'down',
  ArrowLeft: 'left',
  a: 'left',
  ArrowRight: 'right',
  d: 'right',
}

const START: Point[] = [
  { x: 8, y: 9 },
  { x: 7, y: 9 },
  { x: 6, y: 9 },
]

function readBest(): number {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0
  } catch {
    return 0
  }
}

function saveBest(score: number) {
  try {
    localStorage.setItem(BEST_KEY, String(score))
  } catch {
    /* storage blocked — the best score just won't survive a reload */
  }
}

/** Reads a theme token at draw time, so the board follows the light/dark toggle. */
const token = (name: string) =>
  `rgb(${getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim()})`

function randomFood(snake: Point[]): Point {
  for (;;) {
    const p = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) }
    if (!snake.some((s) => s.x === p.x && s.y === p.y)) return p
  }
}

export default function Snake() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const snake = useRef<Point[]>(START)
  const dir = useRef<Point>(DIRS.right)
  const queued = useRef<Point>(DIRS.right)
  const food = useRef<Point>({ x: 13, y: 9 })
  const scoreRef = useRef(0)
  const stateRef = useRef<GameState>('ready')

  const [state, setState] = useState<GameState>('ready')
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(readBest)

  const changeState = useCallback((next: GameState) => {
    stateRef.current = next
    setState(next)
  }, [])

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = token('raised')
    ctx.fillRect(0, 0, SIZE * CELL, SIZE * CELL)

    ctx.fillStyle = token('hair')
    for (let x = 0; x < SIZE; x++) {
      for (let y = 0; y < SIZE; y++) {
        ctx.fillRect(x * CELL + CELL / 2 - 1, y * CELL + CELL / 2 - 1, 2, 2)
      }
    }

    ctx.fillStyle = token('accent')
    ctx.fillRect(food.current.x * CELL + 3, food.current.y * CELL + 3, CELL - 6, CELL - 6)

    snake.current.forEach((seg, i) => {
      ctx.fillStyle = token(i === 0 ? 'ink' : 'fresh')
      ctx.fillRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2)
    })
  }, [])

  const start = useCallback(() => {
    snake.current = START
    dir.current = DIRS.right
    queued.current = DIRS.right
    food.current = randomFood(START)
    scoreRef.current = 0
    setScore(0)
    changeState('playing')
  }, [changeState])

  const steer = useCallback(
    (name: DirName) => {
      const next = DIRS[name]
      const cur = dir.current
      // No reversing straight into yourself.
      if (next.x === -cur.x && next.y === -cur.y) return
      queued.current = next
      if (stateRef.current !== 'playing') start()
    },
    [start],
  )

  // First paint, and repaint whenever the theme class on <html> changes.
  useEffect(() => {
    draw()
    const observer = new MutationObserver(draw)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [draw])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const name = KEYS[key]
      if (name) {
        e.preventDefault() // arrow keys would otherwise scroll the page
        steer(name)
      } else if ((key === ' ' || key === 'Enter') && stateRef.current !== 'playing') {
        e.preventDefault()
        start()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [steer, start])

  useEffect(() => {
    if (state !== 'playing') return

    const id = setInterval(() => {
      const d = queued.current
      dir.current = d
      const head = { x: snake.current[0].x + d.x, y: snake.current[0].y + d.y }
      const crashed =
        head.x < 0 ||
        head.y < 0 ||
        head.x >= SIZE ||
        head.y >= SIZE ||
        snake.current.some((s) => s.x === head.x && s.y === head.y)

      if (crashed) {
        changeState('over')
        setBest((b) => {
          if (scoreRef.current <= b) return b
          saveBest(scoreRef.current)
          return scoreRef.current
        })
        return
      }

      const ate = head.x === food.current.x && head.y === food.current.y
      snake.current = [head, ...snake.current]
      if (ate) {
        food.current = randomFood(snake.current)
        scoreRef.current += 1
        setScore(scoreRef.current)
      } else {
        snake.current.pop()
      }
      draw()
    }, TICK)

    return () => clearInterval(id)
  }, [state, draw, changeState])

  const pad = 'icon-btn h-12 w-12'

  return (
    <div className="card w-full max-w-sm p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-xs">
        <span className="text-muted">~/games/snake</span>
        <span>
          score <span className="text-accent-ink">{score}</span>
          <span className="text-faint"> · best {best}</span>
        </span>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={SIZE * CELL}
          height={SIZE * CELL}
          className="block aspect-square w-full rounded-lg border-sticker [image-rendering:pixelated]"
          role="img"
          aria-label={`Snake game. Score ${score}. Use the arrow keys or WASD to steer.`}
        />

        {state !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-lg bg-bg/80 text-center backdrop-blur-[2px]">
            <p className="font-display text-xl font-extrabold">
              {state === 'over' ? `Game over · ${score}` : 'Snake'}
            </p>
            <p className="font-mono text-xs text-muted">arrows / WASD / buttons below</p>
            <button onClick={start} className="btn-primary px-4 py-2 text-xs">
              {state === 'over' ? './retry' : './press-start'}
            </button>
          </div>
        )}
      </div>

      {/* Touch controls; also handy with a mouse */}
      <div className="mt-4 grid grid-cols-3 justify-items-center gap-2" aria-label="Snake controls">
        <span />
        <button className={pad} onClick={() => steer('up')} aria-label="Up">
          <FiArrowUp />
        </button>
        <span />
        <button className={pad} onClick={() => steer('left')} aria-label="Left">
          <FiArrowLeft />
        </button>
        <button className={pad} onClick={() => steer('down')} aria-label="Down">
          <FiArrowDown />
        </button>
        <button className={pad} onClick={() => steer('right')} aria-label="Right">
          <FiArrowRight />
        </button>
      </div>
    </div>
  )
}
