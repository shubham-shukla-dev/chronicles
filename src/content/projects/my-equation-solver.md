---
title: "My Equation Solver"
subtitle: "Gaussian & Gauss-Jordan Linear System Solver From Scratch"
track: "Personal"
category: "Algorithms & Math"
year: 2022
timeline: "Apr 2022 – Jul 2022"
startMonth: 4
endMonth: 7
medium: "Python 3.9 · Django 4.0 · fractions.Fraction · Bootstrap 4"
dimensions: "750-line Custom Solver · Exact Rational Arithmetic"
role: "Creator & Algorithm Engineer"
summary: "Django web application solving systems of linear equations (Ax = b) from scratch using exact rational Gaussian and Gauss-Jordan elimination with full step-by-step row operations."
highlights:
  - "Pure Python mathematical engine (Solver.py) using fractions.Fraction—zero external linear algebra libraries"
  - "Prints every elementary row operation, echelon form, RREF, and elementary tracking matrix [A | b | E]"
  - "Classifies Unique, No Solution, and Infinite Solution spaces with parametric basis & pointing vectors"
featured: true
order: 2
tags: ["Python", "Django", "Linear Algebra", "Gaussian Elimination", "Exact Math"]
githubUrl: "https://github.com/shubham-shukla-dev/My-Equation-Solver"
architecture:
  overview: "Request-to-math-engine architecture capturing stdout traces from a pure-Python rational elimination engine into formatted web output."
  nodes:
    - id: "form"
      label: "Matrix Input UI"
      layer: "Client"
      role: "Collects matrix dimensions (rows, cols) and augmented matrix entries via GET /solve."
      tech: ["HTML5", "Bootstrap 4", "Carousel Walkthrough"]
      x: 16
      y: 22
    - id: "router"
      label: "Django Router & Views"
      layer: "Gateway"
      role: "Maps / and /solve endpoints in urls.py to views.index() and views.solve()."
      tech: ["Django 4.0", "WhiteNoise", "Gunicorn"]
      x: 50
      y: 28
    - id: "parser"
      label: "Matrix Parser (process.py)"
      layer: "Core"
      role: "Validates dimensions and maps integer, decimal, and fractional inputs to fractions.Fraction."
      tech: ["fractions.Fraction", "Validation"]
      x: 28
      y: 56
    - id: "solver"
      label: "Gaussian Engine (Solver.py)"
      layer: "Core"
      role: "Runs 750-line row-reduction pipeline, rank calculation, and basis-vector extraction."
      tech: ["RREF", "4 Subspaces", "Exact Fractions"]
      x: 68
      y: 56
    - id: "buffer"
      label: "Trace Buffer & View"
      layer: "Data"
      role: "Captures sys.stdout via io.StringIO and renders padded matrices inside answer.html."
      tech: ["io.StringIO", "answer.html"]
      x: 50
      y: 82
  edges:
    - from: "form"
      to: "router"
      label: "GET /solve"
    - from: "router"
      to: "parser"
      label: "Query Params"
    - from: "parser"
      to: "solver"
      label: "Fraction[][]"
    - from: "solver"
      to: "buffer"
      label: "Row Trace"
    - from: "buffer"
      to: "form"
      label: "<pre> Output"
workflow:
  overview: "Exact step-by-step elimination pipeline transforming a raw text augmented matrix into Reduced Row-Echelon Form and parametric solution spaces."
  steps:
    - step: 1
      title: "Dimension & Fraction Parsing"
      actor: "processMatrix()"
      input: "rows, cols, raw matrix text"
      output: "2D Fraction array"
      detail: "Splits rows, validates column widths (>= 2), and converts integers, decimals, and strings like '3/4' into exact Fraction objects."
      metric: "Zero float drift"
      intensity: 42
    - step: 2
      title: "Augmented Identity Setup"
      actor: "knock_down_the_system()"
      input: "Augmented [A | b]"
      output: "[A | b | E] + padded trace"
      detail: "Attaches an n×n identity matrix to track cumulative row transformations alongside dynamically aligned column printing."
      metric: "Exact E tracking"
      intensity: 58
    - step: 3
      title: "GCD & Leading-Zero Ordering"
      actor: "removeGCD / orderRows"
      input: "Unordered rows"
      output: "Normalized pivot order"
      detail: "Divides rows by common row factors, sorts rows by leading zeroes, and scales leading non-zero pivots to 1."
      metric: "Clean pivots"
      intensity: 74
    - step: 4
      title: "Forward & Backward RREF"
      actor: "Elimination Passes"
      input: "Ordered matrix"
      output: "Echelon + RREF + Rank"
      detail: "Eliminates entries below pivots for echelon form, then clears entries above pivots to produce Reduced Row-Echelon Form and rank."
      metric: "Full row log"
      intensity: 95
    - step: 5
      title: "Solution Space Classification"
      actor: "Back-Substitution / Nullspace"
      input: "RREF + pivot map"
      output: "Unique / None / Infinite"
      detail: "Detects inconsistent rows, solves unique systems via back-substitution, or emits particular + free-variable basis vectors."
      metric: "3 solution modes"
      intensity: 82
---

**My Equation Solver** (Gaussian Eliminator) avoids floating-point rounding drift completely by running every row operation in exact `fractions.Fraction` arithmetic.

### Mathematical Depth
- **Stepwise Pedagogy:** Rather than outputting only the final vector, it logs every `Ri ---> Ri / factor`, `Ri <---> Rj`, and pivot elimination step inside an aligned matrix view.
- **Beyond Ax = b:** `Solver.py` also implements Gauss-Jordan matrix inversion (`M⁻¹`) and a four-fundamental-subspaces analyzer (Row Space, Column Space, Nullspace, Left Nullspace).
