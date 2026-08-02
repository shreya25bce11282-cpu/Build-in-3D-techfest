# Techfest IIT Bombay - 3D Interactive Website

This is a premium, high-performance 3D interactive website designed and developed for **Techfest, IIT Bombay** — Asia's largest Science and Technology festival. 

The website utilizes bleeding-edge web technologies to create a cinematic, immersive experience featuring a "Quantum Core" aesthetic, 3D scroll-based camera flights, and dynamic glassmorphism UI.

## Features

- **The Quantum Core 3D Scene:** A massive, procedural 3D environment built with React Three Fiber, utilizing InstancedMeshes for high-performance particle rings and geometries.
- **Cinematic Scroll Animations:** GSAP (ScrollTrigger) is wired directly to the Three.js camera. As you scroll, the camera flies *through* the 3D structures instead of just panning around them.
- **Advanced Post-Processing:** Built-in WebGL post-processing effects including high-intensity Bloom, Chromatic Aberration, Vignette, and Film Noise for a gritty cyberpunk feel.
- **Parallax Interactivity:** The 3D scene subtly reacts to cursor movements in real-time.
- **Ultra-Premium UI:** A dark-mode glassmorphism overlay with high-contrast text, custom text shadows for readability, and Framer Motion micro-animations on scroll reveals and button hovers.

## Tech Stack

- **Framework:** React + Vite
- **3D Rendering:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Post-Processing:** `@react-three/postprocessing`
- **Animations:** GSAP (ScrollTrigger) & Framer Motion
- **Styling:** Vanilla CSS 

## Quick Start

### 1. Install Dependencies
```bash
npm install
```
*(This project relies on `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `gsap`, and `framer-motion`)*

### 2. Run the Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```
This will output optimized static assets in the `dist` folder.

## Customization Guide

- **Colors:** The primary neon colors can be tweaked in `src/index.css` via the CSS variables `--accent-cyan` and `--accent-magenta`.
- **3D Core:** To change the number of rings or the core geometry, edit the `<QuantumCore>` component within `src/components/Experience.jsx`.
- **Camera Path:** The scroll-based camera flight path is controlled via the `gsap.timeline()` inside `src/components/Experience.jsx`. Adjust the `z`, `x`, `y`, and `rotation` values to change how the camera moves through the scene.
- **Content:** Update the text and sections inside `src/components/Overlay.jsx`.

---
*Developed for Techfest, IIT Bombay.*
