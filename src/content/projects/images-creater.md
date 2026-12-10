---
title: "ImagesCreater"
subtitle: "Part 3.2 · Graph Algorithm Execution & Image-Generation Microservice"
track: "Personal"
category: "Microservice / API"
year: 2022
timeline: "Nov 2022 – Dec 2022"
startMonth: 11
endMonth: 12
medium: "Python 3.8 · Django 4.0 · NetworkX · Matplotlib · Pandas"
dimensions: "/solve ZIP Endpoint · Kamada-Kawai Layout · Table Exporter"
role: "Creator & Backend Systems Engineer"
summary: "Companion Django microservice powering GraphVisualiser (3.1): executes DFS, BFS, Dijkstra, Kruskal, and Prim step-by-step, renders color-coded PNG states and distance tables, and streams them as a .zip archive."
highlights:
  - "Deterministic Kamada-Kawai graph layouts computed from all-pairs shortest-path matrices"
  - "Three-state visual encoding (CURRENT=red, ACTIVE=green, VISITED=grey) across every traversal step"
  - "Exports paired Pandas distance/visited tables (data*.png) alongside graph frames via dataframe_image"
featured: false
order: 4
tags: ["Microservice", "NetworkX", "Matplotlib", "Pandas", "ZIP Stream", "Python"]
githubUrl: "https://github.com/shubham-shukla-dev/ImagesCreater"
companionSlug: "graph-visualiser"
companionLabel: "Frontend Client (3.1): GraphVisualiser"
architecture:
  overview: "Stateless-style HTTP rendering microservice receiving graph definitions from GraphVisualiser (3.1), computing deterministic graph layouts, and streaming zipped PNG stage frames."
  nodes:
    - id: "caller"
      label: "GraphVisualiser Client (3.1)"
      layer: "Client"
      role: "Upstream Django app requesting /solve?nodes=&algo=&edges= over HTTP GET."
      tech: ["HTTP GET", "Query Params"]
      x: 16
      y: 22
    - id: "api"
      label: "Django /solve Endpoint"
      layer: "Gateway"
      role: "Accepts request in views.solve(), triggers rendering, and streams application/zip back."
      tech: ["Django 4.0.5", "FileWrapper"]
      x: 50
      y: 28
    - id: "algo"
      label: "Algorithm Engine (simulation.py)"
      layer: "Core"
      role: "Runs DFS, BFS, Dijkstra (heapq), Kruskal (DSU), and Prim (heapq) while emitting color states."
      tech: ["NetworkX", "heapq", "DSU"]
      x: 30
      y: 56
    - id: "render"
      label: "Graph & Table Renderers"
      layer: "Core"
      role: "Draws Kamada-Kawai figures via Matplotlib and DataFrame tables via dataframe_image."
      tech: ["Matplotlib", "Pandas", "dataframe_image"]
      x: 72
      y: 56
    - id: "zip"
      label: "Temp ZIP Packager"
      layer: "Data"
      role: "Collects static/output/*.png into a deflated TemporaryFile archive streamed to caller."
      tech: ["zipfile", "TemporaryFile"]
      x: 50
      y: 82
  edges:
    - from: "caller"
      to: "api"
      label: "GET /solve"
    - from: "api"
      to: "algo"
      label: "Validated Params"
    - from: "algo"
      to: "render"
      label: "Color States"
    - from: "render"
      to: "zip"
      label: "graph*.png + data*.png"
    - from: "zip"
      to: "caller"
      label: "application/zip"
workflow:
  overview: "Backend execution and rendering loop turning a raw edge list into a compressed multi-frame visual trace."
  steps:
    - step: 1
      title: "Request Cleanup & Parse"
      actor: "process.simulateGraph()"
      input: "nodes, algo, newline edges"
      output: "Typed edge list"
      detail: "Clears previous artifacts in static/output/, verifies node bounds and edge tuple lengths, and dispatches by algorithm."
      metric: "Clean slate"
      intensity: 40
    - step: 2
      title: "Kamada-Kawai Layout Solve"
      actor: "captureGraph()"
      input: "NetworkX Graph G"
      output: "Consistent 2D node coords"
      detail: "Computes all-pairs shortest-path distances so every stage frame keeps vertices anchored in stable positions."
      metric: "Stable layout"
      intensity: 70
    - step: 3
      title: "Stepwise Algorithm Trace"
      actor: "simulation.py"
      input: "Start node + edges"
      output: "Color maps per step"
      detail: "Updates vertex & edge colors (red=CURRENT, green=ACTIVE, grey=VISITED) at each visit, relaxation, or MST selection."
      metric: "396-line engine"
      intensity: 95
    - step: 4
      title: "Dual Graph + Table Capture"
      actor: "Matplotlib + dfi.export"
      input: "Graph state + DataFrame"
      output: "graph<N>.png & data<N>.png"
      detail: "Saves each graph snapshot and, for Dijkstra, exports the live Visited/Distance table as a paired PNG."
      metric: "Paired PNGs"
      intensity: 88
    - step: 5
      title: "Deflated ZIP Streaming"
      actor: "views.solve()"
      input: "static/output/*.png"
      output: "test.zip HTTP stream"
      detail: "Packs generated frames into an anonymous TemporaryFile zip and streams bytes back via wsgiref FileWrapper."
      metric: "ZIP_DEFLATED"
      intensity: 60
---

**ImagesCreater (3.2)** is the dedicated backend image-generation engine built to decouple scientific Python plotting dependencies (`networkx`, `matplotlib`, `scipy`, `pandas`, `dataframe_image`) from **[GraphVisualiser (3.1)](/chronicles/projects/graph-visualiser)**.

### Visual State Encoding
- **`red` (`CURRENT`):** Active vertex under inspection or newly selected MST edge.
- **`green` (`ACTIVE`):** Discovered neighbor or active DFS recursion branch.
- **`grey` (`VISITED`):** Completed vertex or rejected/explored edge.
