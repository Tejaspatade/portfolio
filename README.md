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

A modern, responsive portfolio website showcasing projects, skills, and professional experience. Features a clean green/teal design with dark mode support and smooth scroll animations.

## Features

- **Responsive Design** — works seamlessly across desktop, tablet, and mobile
- **Dark / Light Mode** — theme toggle with `localStorage` persistence
- **Smooth Scrolling** — navbar links scroll to each section
- **Scroll Animations** — Framer Motion `whileInView` entrance effects
- **Contact Form** — ready to wire up to your preferred backend
- **TypeScript** — fully typed with organized type definitions

## Sections

- **Hero** — landing intro with call-to-action buttons
- **About** — value propositions and personal summary
- **Skills** — technology stack grouped by category
- **Projects** — project showcase with tech tags
- **Experience** — professional timeline
- **Contact** — form and social links

## Getting Started

```bash
# Install dependencies
npm install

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
| React Icons | |

## Project Structure

```
src/
├── components/      # Reusable UI components
├── context/         # React context providers
├── types/           # TypeScript type definitions
├── App.tsx          # Root layout
├── main.tsx         # Entry point
└── index.css        # Global styles
```
