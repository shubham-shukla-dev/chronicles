---
title: "Internal Patient Portal & Exotel Cloud Calling"
subtitle: "MediBuddy Full Stack SDE Intern · Onboarding & Staging Telephony"
track: "Organization"
organization: "MediBuddy"
awardBadge: "Star of the Month · Internship"
awardSlug: "02-star-of-the-month"
category: "Full-Stack"
year: 2023
timeline: "Jan 2023 – Mar 2023"
startDate: "2023-01"
endDate: "2023-03"
role: "Full Stack SDE Intern (On-site · Bangalore)"
medium: "React.js · Node.js · MySQL · Redis · Exotel API · AWS S3"
dimensions: "Patient Data Portal · Dual-Leg Cloud Calling · Webhook Sync"
summary: "Built an internal Patient Portal for secure, efficient patient data access and integrated Exotel cloud telephony into the staging environment to streamline live call debugging."
highlights:
  - "Developed the Internal Patient Portal (React.js + Node.js + MySQL) for fast, secure lookup and management of patient records"
  - "Integrated Exotel Connect/Call APIs and status callback webhooks into staging, accelerating call-flow debugging"
  - "Persisted call session metadata and masked audio/recording references cleanly across MySQL and AWS S3"
featured: false
order: 6
tags: ["React.js", "Node.js", "MySQL", "Redis", "Exotel", "Cloud Telephony", "AWS S3"]
architecture:
  overview: "Full-stack portal and cloud-telephony integration connecting the internal React.js workspace and Node.js APIs with Exotel's two-leg call bridge and asynchronous status webhook callbacks."
  nodes:
    - id: "react_portal"
      label: "React.js Patient Portal"
      layer: "Client"
      role: "Internal staff view patient records, search demographics, and trigger click-to-call debugging sessions."
      tech: ["React.js", "Protected Routes", "Call Controls"]
      x: 24
      y: 12
    - id: "node_api"
      label: "Node.js Portal & Call API"
      layer: "Gateway"
      role: "Authenticates internal requests, queries patient records, and dispatches outbound call requests to Exotel."
      tech: ["Node.js", "REST API", "Auth Middleware"]
      x: 68
      y: 12
    - id: "patient_svc"
      label: "Patient Record & Cache Layer"
      layer: "Core"
      role: "Serves normalized patient profiles with Redis session/lookup caching and masked PII safeguards."
      tech: ["Redis Cache", "Node Services"]
      x: 24
      y: 50
    - id: "webhook_svc"
      label: "Exotel Callback Handler"
      layer: "Core"
      role: "Receives Exotel Passthru/Status callbacks (ringing, answered, completed, failed) and updates call logs."
      tech: ["Webhook Endpoint", "State Machine"]
      x: 70
      y: 50
    - id: "mysql_s3"
      label: "MySQL & AWS S3 Store"
      layer: "Data"
      role: "Stores patient records, call-sid logs in MySQL, and diagnostic artifacts/recordings in AWS S3."
      tech: ["MySQL", "AWS S3"]
      x: 46
      y: 71
    - id: "exotel"
      label: "Exotel Cloud Telephony"
      layer: "External"
      role: "Bridges Leg A (Agent/Tester) and Leg B (Patient/Test Line) over PSTN/VoIP and pushes status callbacks."
      tech: ["Exotel Connect API", "Status Webhooks"]
      x: 50
      y: 90
  edges:
    - from: "react_portal"
      to: "node_api"
      label: "Patient & Call Requests"
    - from: "node_api"
      to: "patient_svc"
      label: "Fetch / Update"
    - from: "patient_svc"
      to: "mysql_s3"
      label: "SQL + Redis"
    - from: "node_api"
      to: "exotel"
      label: "POST Connect Call"
    - from: "exotel"
      to: "webhook_svc"
      label: "Status Webhook"
    - from: "webhook_svc"
      to: "mysql_s3"
      label: "Persist Call SID"
workflow:
  overview: "End-to-end patient lookup and Exotel staging call lifecycle—from initiating click-to-call in React through dual-leg PSTN bridging and webhook status logging."
  steps:
    - step: 1
      title: "Authenticate & Search Patient"
      actor: "React Portal → Node.js"
      input: "Internal staff session + query"
      output: "Secured patient profile"
      detail: "Staff authenticate into the internal portal and retrieve patient records backed by Redis cache and MySQL."
      metric: "Scoped access"
      intensity: 44
    - step: 2
      title: "Trigger Staging Click-to-Call"
      actor: "Node.js Call Controller"
      input: "Agent number + Target number"
      output: "Exotel Connect API call"
      detail: "User triggers a test call from staging UI; Node.js signs and posts the Exotel Connect payload with a callback URL."
      metric: "REST trigger"
      intensity: 62
    - step: 3
      title: "Bridge Leg A (Agent)"
      actor: "Exotel Telephony Engine"
      input: "Exotel Virtual Number (ExoPhone)"
      output: "CallSid + Agent ring"
      detail: "Exotel allocates a virtual ExoPhone and dials Leg A first, returning an immediate CallSid tracking identifier."
      metric: "Leg A ring"
      intensity: 76
    - step: 4
      title: "Bridge Leg B (Destination)"
      actor: "Exotel Call Bridge"
      input: "Agent answered"
      output: "Connected two-way bridge"
      detail: "Once Leg A picks up, Exotel dials Leg B and patches both parties cleanly while masking personal numbers."
      metric: "Masked bridge"
      intensity: 90
    - step: 5
      title: "Handle Status / Passthru Webhook"
      actor: "Node.js Webhook Handler"
      input: "CallSid, Status, Duration"
      output: "Updated MySQL call log"
      detail: "Exotel posts terminal status and recording metadata to the staging webhook, enabling instant call-flow debugging."
      metric: "Live debug trace"
      intensity: 82
    - step: 6
      title: "Surface Trace in Staging UI"
      actor: "React Portal + S3"
      input: "Persisted call log + artifact"
      output: "Debuggable call timeline"
      detail: "Engineers inspect CallSid outcomes, status transitions, and logs directly inside the staging portal."
      metric: "Faster QA"
      intensity: 66
---

Built as my onboarding project and staging telephony enhancement during my **6-month Full Stack SDE Internship at MediBuddy (Bangalore, On-site)**.

### Key Contributions
- **Internal Patient Portal:** Designed a clean, secure React + Node.js + MySQL workspace enabling internal teams to locate and manage patient records without friction.
- **Exotel Staging Calling:** Wired Exotel's two-leg Connect API and asynchronous status callback webhooks into staging so engineers and QA could trace call state transitions and debug failures end-to-end.
