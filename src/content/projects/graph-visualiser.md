---
title: "GraphVisualiser"
subtitle: "Part 3.1 · Interactive Graph Algorithm Frontend & Frame Player"
track: "Personal"
category: "Web Platform"
year: 2022
timeline: "Aug 2022 – Oct 2022"
startMonth: 8
endMonth: 10
medium: "Python · Django 4.0 · Requests · Bootstrap 4 · Vanilla JS"
dimensions: "5 Algorithms · Zip Frame Client · Dual Dijkstra Player"
role: "Creator & Full-Stack Developer"
summary: "Frontend Django web app and interactive frame-playback player for DFS, BFS, Prim's, Kruskal's, and Dijkstra's algorithms—delegating image rendering to companion microservice ImagesCreater (3.2)."
highlights:
  - "Supports 5 classic graph algorithms with strict unweighted vs weighted & non-negative Dijkstra validation"
  - "Consumes streamed .zip PNG frame archives from the ImagesCreater (3.2) microservice over HTTP"
  - "Interactive JS state player featuring Prev, Next, 1000ms Start/Stop autoplay, Reset, and dual-pane Dijkstra view"
featured: true
order: 3
tags: ["Django", "Graph Algorithms", "Microservice Client", "JavaScript", "Dijkstra"]
githubUrl: "https://github.com/shubham-shukla-dev/GraphVisualiser"
companionSlug: "images-creater"
companionLabel: "Companion Renderer (3.2): ImagesCreater"
architecture:
  overview: "Decoupled frontend-to-renderer architecture where GraphVisualiser (3.1) validates graph topology and orchestrates frame playback while delegating heavy NetworkX/Matplotlib rendering to ImagesCreater (3.2)."
  nodes:
    - id: "browser"
      label: "Input & Frame Player"
      layer: "Client"
      role: "Collects nodes/algo/edges in index.html and animates extracted frames in single or dual-pane JS players."
      tech: ["Bootstrap 4", "Tilt.js", "Vanilla JS Player"]
      x: 15
      y: 22
    - id: "router"
      label: "Django Views (/solve)"
      layer: "Gateway"
      role: "Routes GET /solve requests to validation and switches between dijkstra.html and DFSBFSPrimKruskal.html."
      tech: ["Django 4.0", "views.solve"]
      x: 50
      y: 28
    - id: "validator"
      label: "Graph Validator (process.py)"
      layer: "Core"
      role: "Enforces node bounds (1..N), 2-token unweighted vs 3-token weighted edges, and non-negative Dijkstra weights."
      tech: ["process.py", "Edge Rules"]
      x: 28
      y: 56
    - id: "client"
      label: "Zip Stream Client (simulation.py)"
      layer: "Core"
      role: "Sends validated graph params to ImagesCreater (3.2) via HTTP GET and unpacks the returned .zip archive."
      tech: ["requests", "zipfile", "BytesIO"]
      x: 72
      y: 56
    - id: "frames"
      label: "ImagesCreater (3.2) & Frame Store"
      layer: "Data"
      role: "External rendering microservice returning graph*.png and data*.png extracted into static/output/."
      tech: ["ImagesCreater API", "static/output/"]
      x: 50
      y: 82
  edges:
    - from: "browser"
      to: "router"
      label: "GET /solve"
    - from: "router"
      to: "validator"
      label: "Validate Graph"
    - from: "validator"
      to: "client"
      label: "Clean Edges"
    - from: "client"
      to: "frames"
      label: "HTTP /solve → .zip"
    - from: "frames"
      to: "browser"
      label: "PNG Stage Frames"
workflow:
  overview: "Runtime execution trace from graph edge entry through algorithm-specific validation and remote microservice rendering to synchronized browser playback."
  steps:
    - step: 1
      title: "Graph Topology Input"
      actor: "index.html"
      input: "Node count, algorithm, edge list"
      output: "GET /solve query"
      detail: "Users specify vertex count (1..N), select one of 5 algorithms, and paste edge pairs or weighted triples."
      metric: "5 algorithms"
      intensity: 38
    - step: 2
      title: "Algorithm-Aware Validation"
      actor: "process.simulateGraph()"
      input: "Raw nodes, algo, edges"
      output: "Validated graph or error"
      detail: "Blocks 0 nodes, out-of-range vertices, wrong token counts per algorithm, and negative weights for Dijkstra."
      metric: "Strict guard"
      intensity: 64
    - step: 3
      title: "Remote Microservice Call"
      actor: "simulation.py → ImagesCreater"
      input: "nodes, algo, edges payload"
      output: "Binary .zip stream"
      detail: "Forwards clean parameters over HTTP to the companion ImagesCreater (3.2) service /solve endpoint."
      metric: "Service split"
      intensity: 85
    - step: 4
      title: "Archive Unpack & Stage Count"
      actor: "zipfile + BytesIO"
      input: "test.zip response bytes"
      output: "graph1..N.png (+ data1..N.png)"
      detail: "Clears static/output/, extracts all stage PNGs in memory, and computes stage count (halved for dual Dijkstra frames)."
      metric: "In-memory unzip"
      intensity: 78
    - step: 5
      title: "Synchronized Stage Playback"
      actor: "DFSBFSPrimKruskal / dijkstra.html"
      input: "Stage frame URLs"
      output: "Interactive step animation"
      detail: "Lets learners step Prev/Next, toggle 1000ms autoplay, or inspect paired graph + distance table frames for Dijkstra."
      metric: "1000 ms tick"
      intensity: 90
---

**GraphVisualiser (3.1)** separates user interaction and algorithm simulation cleanly: the web app focuses on input correctness and responsive playback while offloading heavy Matplotlib/NetworkX graph drawing to **[ImagesCreater (3.2)](/chronicles/projects/images-creater)**.

### Playback Modes
- **Single-Stream Player (`DFSBFSPrimKruskal.html`):** Steps through DFS, BFS, Prim's MST, and Kruskal's MST stage-by-stage.
- **Dual-Pane Dijkstra Player (`dijkstra.html`):** Synchronizes the colored graph canvas (`graph*.png`) side-by-side with the live visited/distance table (`data*.png`).
