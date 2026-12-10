---
title: "EWA Partner Integration (Partner A)"
subtitle: "Post-Tax Deduction API, Real-Time Webhooks & Scheduled Batch Policy"
track: "Organization"
organization: "UKG"
category: "Microservice / API"
year: 2026
timeline: "Aug 2026 – Dec 2026"
startDate: "2026-08"
endDate: "2026-12"
role: "Software Engineer · End-to-End Design & Implementation"
medium: "Java REST APIs · Event Listeners · Notification XML · Batch Tasks"
dimensions: "Versioned API · Dual-Path Delivery (Real-Time + Batch)"
summary: "Built the Ready-side Earned Wage Access (EWA) deduction foundation and dual-path webhook notification system—combining real-time lifecycle listeners with scheduled batch aggregation and delivery policies for Partner A."
highlights:
  - "Authored versioned employee EWA deduction registration API backed by idempotent partner/vendor setup"
  - "Designed dual delivery architecture: real-time listener webhooks for urgent lifecycle events + scheduled batch aggregation"
  - "Delivered notification profiles, XML event templates, delivery policy controls, and comprehensive unit/integration tests"
featured: true
order: 2
tags: ["Java", "EWA", "REST API", "Webhooks", "Batch Processing", "Event-Driven", "Contract Design"]
architecture:
  overview: "Dual-path integration architecture supporting synchronous EWA deduction registration alongside real-time listener webhooks and scheduled batch event delivery to Partner A."
  nodes:
    - id: "optin"
      label: "Company Marketplace Opt-In"
      layer: "Client"
      role: "Configures Partner A participation, eligibility, and associates notification profiles with companies."
      tech: ["Marketplace Setup", "Notification Profiles"]
      x: 24
      y: 11
    - id: "reg_api"
      label: "EWA Registration API"
      layer: "Gateway"
      role: "Versioned REST endpoint validating and persisting employee post-tax EWA deduction registrations."
      tech: ["Versioned REST API", "Validation"]
      x: 68
      y: 11
    - id: "listeners"
      label: "Domain Event Listeners"
      layer: "Core"
      role: "Observes hire, rehire, reactivation, enrollment, payroll completion, and deduction changes."
      tech: ["Java Listeners", "Templates/XML"]
      x: 24
      y: 50
    - id: "webhook_svc"
      label: "Real-Time & Batch Services"
      layer: "Core"
      role: "Routes urgent updates via real-time webhooks and aggregates lower-priority changes under batch delivery policy."
      tech: ["Webhook Service", "Scheduled Task", "Delivery Policy"]
      x: 70
      y: 50
    - id: "deduction_db"
      label: "Deduction & Migration Store"
      layer: "Data"
      role: "Idempotent vendor/deduction setup data, registration persistence, and changed-object tracking."
      tech: ["DB Migrations", "Payroll Deduction Model"]
      x: 46
      y: 71
    - id: "partner_a"
      label: "External EWA Partner A"
      layer: "External"
      role: "Receives contract-compliant real-time and batched webhook payloads over outbound notification endpoints."
      tech: ["Partner Webhook Contract", "JSON Payloads"]
      x: 50
      y: 90
  edges:
    - from: "optin"
      to: "reg_api"
      label: "Enable Partner"
    - from: "reg_api"
      to: "deduction_db"
      label: "Persist Registration"
    - from: "optin"
      to: "listeners"
      label: "Attach Profiles"
    - from: "listeners"
      to: "webhook_svc"
      label: "Real-Time Events"
    - from: "deduction_db"
      to: "webhook_svc"
      label: "Batch Aggregation"
    - from: "webhook_svc"
      to: "partner_a"
      label: "Contract Webhooks"
workflow:
  overview: "Seven-step product workflow from idempotent partner/deduction provisioning through real-time event listening and policy-governed batch delivery."
  steps:
    - step: 1
      title: "Partner & Deduction Setup"
      actor: "Configuration & Migrations"
      input: "Vendor & payment config"
      output: "Idempotent EWA deduction type"
      detail: "Defines the EWA vendor and post-tax payroll deduction type using idempotent setup scripts and payment metadata."
      metric: "Idempotent setup"
      intensity: 40
    - step: 2
      title: "Register Employee Deduction"
      actor: "Versioned EWA API"
      input: "Employee registration request"
      output: "Persisted payroll link"
      detail: "Validates incoming API requests, persists registration state, and links it directly to Ready's payroll deduction model."
      metric: "Versioned REST"
      intensity: 64
    - step: 3
      title: "Enable Eligible Companies"
      actor: "Marketplace & Profiles"
      input: "Company opt-in action"
      output: "Bound notification profiles"
      detail: "Enables Partner A in marketplace setup and binds required notification profiles/templates to participating companies."
      metric: "Profile binding"
      intensity: 56
    - step: 4
      title: "Observe Domain Changes"
      actor: "Event Listeners"
      input: "Hire, rehire, payroll, deduction"
      output: "Normalized domain events"
      detail: "Listens for company/employee enrollment shifts, lifecycle transitions (hire/rehire/reactivation), and payroll completions."
      metric: "Lifecycle coverage"
      intensity: 80
    - step: 5
      title: "Select Delivery Path"
      actor: "Real-Time vs Batch Router"
      input: "Event priority & object state"
      output: "Immediate or queued batch"
      detail: "Dispatches time-sensitive events via real-time webhook listeners while aggregating lower-priority changes in a scheduled task."
      metric: "Dual-path flow"
      intensity: 94
    - step: 6
      title: "Apply Policy & Deliver"
      actor: "Webhook & Batch Policy"
      input: "Contract payload + policy"
      output: "Partner A HTTP delivery"
      detail: "Builds contract-compliant payloads, applies scheduled batch delivery rules, and routes outbound notifications to Partner A."
      metric: "Policy governed"
      intensity: 88
    - step: 7
      title: "Contract & Edge Testing"
      actor: "Service & Listener Tests"
      input: "Contract updates"
      output: "Verified API & webhooks"
      detail: "Keeps specs aligned as the partner contract evolves, backed by service, listener, configuration, and batch tests."
      metric: "Contract parity"
      intensity: 72
---

**EWA Partner Integration (Partner A)** (**Aug – Dec 2026**) spanned both the foundational post-tax payroll deduction registration APIs and the outbound webhook notification architecture.

### Architectural Highlights
- **Dual-Path Event Delivery:** Time-sensitive employee lifecycle events (hire, rehire, reactivation) fire immediately through listener-driven webhooks, while broader object updates aggregate cleanly through a scheduled batch processor with explicit delivery policies.
- **Contract-Driven Evolution:** Authored API specifications and technical designs, iterating cleanly across notification templates, event schemas, and listener refactoring.

*Note: Partner identity, private contract schemas, and endpoint URLs are omitted or represented generically as **Partner A**.*
