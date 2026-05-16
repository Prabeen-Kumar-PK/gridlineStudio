# Gridline Studio

A responsive creative studio landing page built with Vite, vanilla JavaScript, GSAP, and Locomotive Scroll. The site uses bold typography, large visual sections, hover interactions, custom cursor previews, scroll-triggered theme changes, and responsive layouts for small, medium, large, and extra-large screens.

## Features

- Animated hero text using GSAP timelines.
- Smooth scrolling with Locomotive Scroll.
- Scroll-triggered light and dark section transitions.
- Custom cursor image preview on client hover cards.
- Responsive CSS for tablet and mobile devices.
- Media-rich sections with video, image, service, client, and footer content.

## Tech Stack

- Vite
- Vanilla JavaScript
- GSAP
- GSAP ScrollTrigger
- Locomotive Scroll
- CSS media queries

## Project Structure

```text
.
+-- index.html
+-- package.json
+-- public/
|   +-- Logo.svg
|   +-- video.mp4
|   +-- selected_work.mp4
|   +-- image assets
+-- src/
    +-- main.js
    +-- style.css
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` creates a production build in `dist/`.
- `npm run preview` serves the production build locally.

## Responsive Behavior

The desktop design is kept as the default layout. Responsive overrides are added in `src/style.css` for smaller screens:

- `max-width: 1024px` adjusts tablet spacing, type scale, media sizes, and section rhythm.
- `max-width: 768px` stacks the main content sections for mobile and improves media sizing.
- `max-width: 480px` tightens navigation, headings, client rows, and footer text for narrow phones.

The existing GSAP animations and scroll triggers are handled in `src/main.js` and are preserved across screen sizes.
