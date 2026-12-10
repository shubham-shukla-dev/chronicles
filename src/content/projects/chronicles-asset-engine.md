---
title: "Chronicles Zero-Config Portfolio Engine"
category: "Web Platform"
year: 2026
medium: "Astro 5 · TypeScript · Sharp · Tailwind v4"
dimensions: "Static Edge / < 150 KB JS"
role: "Lead Systems Architect"
summary: "A build-time static asset pipeline that turns folder drops into responsive WebP galleries, Zod-validated schemas, and interactive SVG graphs."
highlights:
  - "Zero runtime framework overhead with native top-layer dialogs and scroll-driven drawers"
  - "Build-time import.meta.glob scanner generating 400w/800w/1400w WebP variants via Sharp"
  - "Strict TypeScript & Zod schema enforcement across 5 content domains"
featured: true
order: 1
tags: ["Astro 5", "TypeScript", "Sharp", "Static Site", "Design System"]
externalUrl: "https://shubham-shukla-dev.github.io/chronicles"
architecture:
  overview: "Four-layer static generation architecture separating local artist content from build-time compilation, responsive image transcoding, and CDN edge delivery."
  nodes:
    - id: "content"
      label: "Markdown & Assets"
      layer: "Data"
      role: "Authoritative source folders holding Zod-validated .md content and raw artwork files."
      tech: ["Markdown", "JSON", "Raw PNG/JPG"]
      x: 15
      y: 80
    - id: "glob"
      label: "Glob Asset Scanner"
      layer: "Core"
      role: "Scans folder paths at build time, sorts plates deterministically, and maps alt metadata."
      tech: ["Vite import.meta.glob", "TypeScript"]
      x: 38
      y: 55
    - id: "sharp"
      label: "Sharp WebP Pipeline"
      layer: "Core"
      role: "Transcodes raw artwork into multi-width WebP srcsets and 1600px Lightbox masters."
      tech: ["Sharp", "astro:assets"]
      x: 64
      y: 55
    - id: "ssg"
      label: "Astro SSG Compiler"
      layer: "Gateway"
      role: "Pre-renders static HTML routes for section hubs and individual drill-down hero pages."
      tech: ["Astro 5", "Zod", "Tailwind v4"]
      x: 50
      y: 28
    - id: "browser"
      label: "Top-Layer Client UI"
      layer: "Client"
      role: "Delivers zero-CLS pages with native <dialog> Lightbox, swipe drawer, and SVG inspectors."
      tech: ["Native Dialog", "Interactive SVG", "CSS Light-Dark"]
      x: 84
      y: 22
  edges:
    - from: "content"
      to: "glob"
      label: "File Discovery"
    - from: "glob"
      to: "sharp"
      label: "ImageMetadata[]"
    - from: "content"
      to: "ssg"
      label: "Zod Validation"
    - from: "sharp"
      to: "ssg"
      label: "WebP Srcsets"
    - from: "ssg"
      to: "browser"
      label: "Static CDN HTML"
workflow:
  overview: "End-to-end build and render execution graph from dropping a new image into a project folder to interactive Lightbox inspection in the browser."
  steps:
    - step: 1
      title: "Drop Assets & Markdown"
      actor: "Creator / File System"
      input: "04-detail.png + project.md"
      output: "Updated workspace tree"
      detail: "New artwork is placed in src/assets/projects/<slug>/ alongside structured frontmatter."
      metric: "~0 ms manual wiring"
      intensity: 35
    - step: 2
      title: "Schema Sync & Validation"
      actor: "Astro Content Layer"
      input: "YAML Frontmatter"
      output: "Typed CollectionEntry"
      detail: "Zod parses architecture nodes, edges, and workflow steps—failing fast if fields are malformed."
      metric: "150 ms check"
      intensity: 58
    - step: 3
      title: "Glob Resolution & Sorting"
      actor: "assetLoader.ts"
      input: "Folder glob matches"
      output: "Sorted LoadedImage[]"
      detail: "Matches cover images first and builds clean accessible alt captions from filenames."
      metric: "Build-time eager"
      intensity: 72
    - step: 4
      title: "Multi-Width WebP Transcoding"
      actor: "Sharp Engine"
      input: "High-res PNG/JPG"
      output: "400w / 800w / 1600w WebP"
      detail: "Compresses heavy studio photos by 85–92% while preserving crisp detail for Lightbox zoom."
      metric: "~90% size drop"
      intensity: 94
    - step: 5
      title: "Edge Hydration & Lightbox"
      actor: "Browser Top-Layer"
      input: "Static HTML + SVG"
      output: "Interactive Portfolio"
      detail: "Renders hero visuals immediately and opens native modal Lightbox with keyboard/swipe controls."
      metric: "0 layout shift"
      intensity: 64
---

**Chronicles** eliminates the friction between making work and publishing it. Rather than maintaining brittle image arrays in source code, each project folder acts as a self-describing module.

### Engineering Highlights
- **Deterministic Builds:** Every route (`/projects`, `/hobbies`, `/education`, `/achievements` and all detail hero pages) compiles to pure static HTML.
- **Native Web Primitives:** Uses `<dialog>` top-layer promotion, `scroll-snap` drawers, and `light-dark()` color tokens without heavy client bundles.
