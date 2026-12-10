---
title: "Pulse Real-Time Telemetry Mesh"
category: "Systems"
year: 2025
medium: "Go · NATS JetStream · ClickHouse · WebSockets"
dimensions: "42k events/sec · p99 < 38 ms"
role: "Systems Designer & Backend Engineer"
summary: "Low-latency observability pipeline ingesting edge sensor bursts, deduplicating streams, and pushing live anomaly alerts to operator dashboards."
highlights:
  - "Lock-free ring-buffer ingestion gateways sustaining 42,000 events/sec per node"
  - "Sliding-window anomaly detector with backpressure-aware NATS JetStream consumers"
  - "Columnar ClickHouse rollups powering sub-50ms historical query slices"
featured: true
order: 2
tags: ["Go", "NATS", "ClickHouse", "Distributed Systems", "Streaming"]
architecture:
  overview: "Event-driven telemetry mesh decoupling edge ingestion from stateful stream aggregation and columnar time-series storage."
  nodes:
    - id: "edge"
      label: "Edge Collectors"
      layer: "Client"
      role: "Lightweight Go agents batching hardware & API heartbeats over gRPC/TLS."
      tech: ["Go", "gRPC", "Protobuf"]
      x: 12
      y: 22
    - id: "ingest"
      label: "Ingest Gateway"
      layer: "Gateway"
      role: "Validates auth tokens, enforces rate limits, and writes raw frames to JetStream."
      tech: ["Envoy", "Go Gateway"]
      x: 36
      y: 30
    - id: "bus"
      label: "NATS JetStream"
      layer: "Core"
      role: "Replicated commit log buffering traffic spikes and partitioning streams by tenant."
      tech: ["NATS JetStream", "Raft"]
      x: 56
      y: 55
    - id: "worker"
      label: "Anomaly Workers"
      layer: "Core"
      role: "Evaluates 30s z-score sliding windows and dispatches threshold triggers."
      tech: ["Go Workers", "Sliding Window"]
      x: 78
      y: 45
    - id: "store"
      label: "ClickHouse & Redis"
      layer: "Data"
      role: "Persists 90-day raw metrics in ClickHouse and hot alert states in Redis."
      tech: ["ClickHouse", "Redis"]
      x: 56
      y: 82
    - id: "ui"
      label: "Live Operator UI"
      layer: "Client"
      role: "Streams anomaly deltas over WebSockets to interactive canvas charts."
      tech: ["WebSockets", "SVG Canvas"]
      x: 86
      y: 18
  edges:
    - from: "edge"
      to: "ingest"
      label: "gRPC Stream"
    - from: "ingest"
      to: "bus"
      label: "Publish Frame"
    - from: "bus"
      to: "worker"
      label: "Pull Batch"
    - from: "worker"
      to: "store"
      label: "Batch Insert"
    - from: "worker"
      to: "ui"
      label: "Alert Push"
    - from: "store"
      to: "ui"
      label: "Range Query"
workflow:
  overview: "Runtime execution path showing how a sensor spike moves from edge heartbeat through sliding-window scoring to operator alert."
  steps:
    - step: 1
      title: "Heartbeat Batching"
      actor: "Edge Collector"
      input: "Raw CPU/Latency samples"
      output: "100-frame Protobuf batch"
      detail: "Collectors buffer samples for 250ms and compress payloads before opening a persistent gRPC stream."
      metric: "250 ms batch"
      intensity: 42
    - step: 2
      title: "Token & Schema Gate"
      actor: "Ingest Gateway"
      input: "Protobuf frame"
      output: "Validated JetStream msg"
      detail: "Verifies tenant HMAC signature and drops malformed fields without blocking downstream queues."
      metric: "1.4 ms p99"
      intensity: 65
    - step: 3
      title: "Partitioned Log Append"
      actor: "NATS JetStream"
      input: "Validated message"
      output: "Acked stream offset"
      detail: "Appends to tenant-sharded subjects with quorum replication across 3 availability zones."
      metric: "3.8 ms quorum"
      intensity: 85
    - step: 4
      title: "Windowed Z-Score Eval"
      actor: "Anomaly Worker"
      input: "500-msg pull batch"
      output: "Anomaly score + rollup"
      detail: "Computes rolling mean/variance in memory, flushing 10s rollups to ClickHouse asynchronously."
      metric: "12 ms eval"
      intensity: 95
    - step: 5
      title: "WebSocket Fan-Out"
      actor: "Alert Dispatcher"
      input: "Threshold breach event"
      output: "Live dashboard highlight"
      detail: "Deduplicates repeat alerts over 60s cooldowns and pushes live pinpoints to subscribed clients."
      metric: "38 ms E2E"
      intensity: 54
---

**Pulse** was designed to handle bursty telemetry without dropping alerts when downstream analytics databases experience compaction lag.

### Key Trade-offs
- **Pull vs Push Consumers:** Workers pull adaptive batch sizes from JetStream, preventing memory exhaustion during sudden 10× traffic spikes.
- **Hot/Cold Split:** Live threshold state stays in Redis while analytical history lands in ClickHouse MergeTree partitions.
