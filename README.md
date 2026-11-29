<div align="center">
  <br/>
  <h1>Portfolio</h1>
  <p>
    <strong>Personal portfolio built with React, TypeScript &amp; Tailwind CSS</strong>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS"/>
    <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  </p>
  <br/>
</div>

## Overview

A responsive portfolio site covering professional experience, projects and skills. Playful "sticker sheet" light theme and a "bubblegum terminal" dark theme, with code-style navigation and buttons.

## Features

- **Responsive Design** — works across desktop, tablet and mobile
- **Dark / Light Mode** — follows the OS preference, toggle persisted to `localStorage`, no flash on load
- **Scroll-spy Navbar** — highlights the section in view, with a reading-progress bar
- **Experience Detail Pages** — each role has its own route at `/experience/:id`
- **Contact Form** — sends via [EmailJS](https://www.emailjs.com); falls back to a `mailto:` link when unconfigured
- **Drop-in Assets** — add a résumé, portrait, logos or project media to `public/` and they appear automatically
- **Reduced Motion** — animations respect `prefers-reduced-motion`

## Sections

- **Hero** — intro, headline stats and calls to action
- **Experience** — role timeline (linking to a detail page per role) and education
- **Projects** — bento grid of project cards with optional hover video
- **Skills** — technology stack grouped by category
- **About** — personal summary and portrait
- **Contact** — form and social links

## Getting Started

```bash
# Install dependencies
npm install

# (Optional) enable the contact form — fill in your EmailJS keys
cp .env.example .env.local

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Tech Stack

| Frontend | Tooling |
|----------|---------|
| React 19 | Vite |
| TypeScript | ESLint |
| Tailwind CSS 3 | PostCSS |
| Framer Motion | Autoprefixer |
| React Router | |
| React Icons | |
| EmailJS | |

## Project Structure

```
src/
├── components/      # Page sections and shared UI (Section.tsx is the common shell)
├── context/         # Theme provider
├── data/            # All site content — edit these to change copy
├── hooks/           # Scroll-spy and in-view helpers
├── lib/             # Optional-asset probing (assets.ts)
├── pages/           # Routed pages (experience detail)
├── types/           # TypeScript type definitions
├── App.tsx          # Routes and section order
├── main.tsx         # Entry point
└── index.css        # Global styles and utility classes
```

## Optional Assets

Nothing below is required — each slot shows a designed placeholder until the file exists.

| File | Used for |
|------|----------|
| `public/resume.pdf` | Résumé buttons in navbar and hero |
| `public/og.png` | Social preview card (1200×630) |
| `public/profile.jpg` | Portrait in About |
| `public/projects/<id>.jpg` | Project card poster |
| `public/projects/<id>.mp4` | Project card hover video |
| `public/logos/<company-id>.svg` | Company mark on experience cards |
