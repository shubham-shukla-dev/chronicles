---
title: "High-Traffic API Optimization & Staging Platform"
subtitle: "MediBuddy Full Stack SDE Intern · 95% Latency Reduction & AWS Rollout"
track: "Organization"
organization: "MediBuddy"
awardBadge: "Star of the Month · Internship"
awardSlug: "02-star-of-the-month"
category: "Systems"
year: 2023
timeline: "Apr 2023 – Jun 2023"
startDate: "2023-04"
endDate: "2023-06"
role: "Full Stack SDE Intern (On-site · Bangalore)"
medium: "Node.js · React.js · MySQL · Redis · AWS S3 · SQS · CloudFront · Lambda"
dimensions: "15 APIs (>5k hits/day) · 5 APIs 95% Faster · Reformed Staging"
summary: "Optimized 15 high-traffic Node.js/MySQL APIs (>5,000 hits/day) achieving up to 95% speedup on 5 core endpoints via targeted indexing, Redis caching, and SQS/Lambda offloading—plus end-to-end React staging deployment."
highlights:
  - "Profiled slow MySQL queries with EXPLAIN, adding targeted single and composite indexes on filter/join columns to eliminate full-table scans"
  - "Introduced Redis cache-aside TTL layers, lean column projections, and AWS SQS + Lambda async offloading—boosting 5 crucial APIs by 95%"
  - "Partnered with seniors to stand up a reformed Staging environment end-to-end, deploying the React frontend on S3/CloudFront with all 3P integrations"
featured: true
order: 7
tags: ["MySQL Indexing", "Redis", "Node.js", "AWS SQS", "Lambda", "CloudFront", "React.js"]
architecture:
  overview: "Performance-tuned request architecture combining CloudFront/S3 static React delivery, Node.js APIs, Redis cache-aside reads, indexed MySQL queries, and SQS/Lambda async workers."
  nodes:
    - id: "cloudfront"
      label: "AWS CloudFront + S3 (React)"
      layer: "Client"
      role: "Serves the reformed staging React.js build and third-party dependencies globally over HTTPS."
      tech: ["React.js", "AWS S3", "CloudFront CDN"]
      x: 24
      y: 12
    - id: "node_cluster"
      label: "Node.js API Layer (15+ Routes)"
      layer: "Gateway"
      role: "Handles >5,000 hits/day endpoints with lean payload projections, connection pooling, and cache checks."
      tech: ["Node.js", "Lean Projections", "Pool Tuning"]
      x: 70
      y: 12
    - id: "redis"
      label: "Redis Cache-Aside Layer"
      layer: "Core"
      role: "Serves hot read lookups in sub-millisecond memory hits with TTL invalidation on writes."
      tech: ["Redis", "Cache-Aside", "TTL"]
      x: 24
      y: 50
    - id: "sqs_lambda"
      label: "AWS SQS + Lambda Workers"
      layer: "Core"
      role: "Decouples non-blocking notifications, audit writes, and heavy background hooks out of the request path."
      tech: ["AWS SQS", "AWS Lambda", "Async Queue"]
      x: 72
      y: 50
    - id: "mysql_idx"
      label: "Indexed MySQL Cluster"
      layer: "Data"
      role: "B-Tree single & composite indexes on WHERE/JOIN/ORDER BY columns eliminating slow full-table scans."
      tech: ["MySQL", "Composite Indexes", "EXPLAIN"]
      x: 48
      y: 84
  edges:
    - from: "cloudfront"
      to: "node_cluster"
      label: "API Requests"
    - from: "node_cluster"
      to: "redis"
      label: "Cache Lookup"
    - from: "node_cluster"
      to: "mysql_idx"
      label: "Indexed Query (Miss)"
    - from: "node_cluster"
      to: "sqs_lambda"
      label: "Async Offload"
    - from: "sqs_lambda"
      to: "mysql_idx"
      label: "Background Write"
workflow:
  overview: "Six-step optimization and staging deployment workflow explaining how 5 high-traffic APIs (>5k hits/day) achieved 95% performance improvement."
  steps:
    - step: 1
      title: "Profile Slow Endpoints (>5k/day)"
      actor: "Logs & MySQL EXPLAIN"
      input: "15 high-traffic APIs"
      output: "Query bottleneck map"
      detail: "Audited latency histograms and ran EXPLAIN plans on slow SQL queries to uncover full-table scans and N+1 loops."
      metric: "15 APIs audited"
      intensity: 48
    - step: 2
      title: "Apply Composite MySQL Indexes"
      actor: "Schema & Query Tuning"
      input: "Unindexed WHERE / JOIN cols"
      output: "Index-seek execution"
      detail: "Added selective B-Tree and composite indexes matching left-prefix filter and sort order, cutting row scans dramatically."
      metric: "Scan → Seek"
      intensity: 88
    - step: 3
      title: "Add Redis Cache-Aside Layer"
      actor: "Node.js + Redis"
      input: "Repeated read lookups"
      output: "Sub-ms cache hits"
      detail: "Cached frequent read payloads in Redis with bounded TTLs and explicit write-path invalidation."
      metric: "Sub-ms reads"
      intensity: 95
    - step: 4
      title: "Trim N+1 & Offload to SQS/Lambda"
      actor: "Node.js + AWS SQS"
      input: "Heavy inline side-effects"
      output: "Non-blocking async jobs"
      detail: "Batched N+1 queries, trimmed unused response columns, and pushed secondary hooks to SQS queues consumed by Lambda."
      metric: "95% faster (5 APIs)"
      intensity: 96
    - step: 5
      title: "Deploy React Frontend on S3/CF"
      actor: "Staging Build & CDN"
      input: "React bundle + 3P deps"
      output: "Reformed staging UI"
      detail: "Configured environment builds, third-party dependencies, and CloudFront distribution for the new staging stack."
      metric: "S3 + CloudFront"
      intensity: 72
    - step: 6
      title: "Verify End-to-End Staging Flow"
      actor: "QA & Integration Checks"
      input: "Standard user journeys"
      output: "Production-parity staging"
      detail: "Validated login, portal workflows, third-party hooks, and latency improvements across the reformed staging environment."
      metric: "Full E2E pass"
      intensity: 68
---

During the second half of my **MediBuddy Full Stack SDE Internship (Jan – Jun 2023, Bangalore)**, I focused on backend API throughput and standing up a reformed Staging environment alongside senior engineers.

### Practical Optimization Playbook (95% Improvement on 5 Core APIs)
- **Right-Column & Composite Indexing:** Replaced full-table scans (`type: ALL` in `EXPLAIN`) with composite indexes aligned to exact `WHERE`, `JOIN`, and `ORDER BY` predicates.
- **Redis Cache-Aside:** Eliminated redundant database round-trips on high-frequency (>5,000 hits/day) read endpoints.
- **Payload & Async Trimming:** Replaced N+1 queries with batched joins and offloaded non-critical post-processing onto **AWS SQS + Lambda** workers.
- **Reformed Staging Rollout:** Built and deployed the **React.js** staging frontend with all third-party dependencies via **AWS S3 & CloudFront**, ensuring every standard user flow worked reliably.
