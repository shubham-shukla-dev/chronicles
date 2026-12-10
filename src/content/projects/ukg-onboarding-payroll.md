---
title: "Onboarding Payroll Platform (Backend + Angular UI)"
subtitle: "UKG Onboarding Full-Stack Microservices Capstone"
track: "Organization"
organization: "UKG · Onboarding"
category: "Full-Stack"
year: 2024
timeline: "Jul 2024 – Aug 2024"
startDate: "2024-07"
endDate: "2024-08"
role: "Software Engineer (2-Month Onboarding)"
medium: "Java 17 · Spring Boot 3.3 · Spring Cloud · Angular 18 · Bootstrap 5 · Docker"
dimensions: "6 Spring Services · 8 Angular Routes · H2 + JPA"
summary: "Full-stack microservices payroll suite built during my first 2 months at UKG—combining Spring Cloud Gateway, Eureka, Config Server, Employee/Leave/Payroll services, and an Angular 18 dashboard."
highlights:
  - "Architected 6 Spring Boot / Spring Cloud modules (Config Server :8071, Eureka :8070, Gateway, Employee :8090, Leave :8082, Payroll :8080)"
  - "Built weekend-aware leave balance validation (Sick/Casual/Earned) and automated monthly net-salary calculation"
  - "Delivered an Angular 18 SPA featuring nested dashboard routes, employee onboarding, leave cards, and payroll generation"
featured: false
order: 5
tags: ["Java 17", "Spring Boot", "Spring Cloud", "Eureka", "Angular 18", "Docker Compose"]
githubUrl: "https://github.com/shubham-shukla-dev/Payroll"
githubLabel: "Backend Repo (Spring Boot)"
secondaryGithubUrl: "https://github.com/shubham-shukla-dev/payroll-frontend"
secondaryGithubLabel: "Frontend Repo (Angular 18)"
architecture:
  overview: "Spring Cloud microservices topology paired with an Angular 18 single-page dashboard—separating configuration, service discovery, API routing, and domain databases."
  nodes:
    - id: "angular"
      label: "Angular 18 Dashboard"
      layer: "Client"
      role: "Nested /login and /dashboard/* views for Profile, Create Employee, Leave Request/Balances, and Payroll Generation."
      tech: ["Angular 18", "Bootstrap 5", "RxJS"]
      x: 24
      y: 12
    - id: "gateway"
      label: "Spring Cloud Gateway"
      layer: "Gateway"
      role: "Discovery-locator API gateway routing external client traffic to registered backend microservices."
      tech: ["Spring Cloud Gateway", "Actuator"]
      x: 68
      y: 12
    - id: "eureka_cfg"
      label: "Config (:8071) & Eureka (:8070)"
      layer: "Gateway"
      role: "Centralized Git-backed configuration server and service registry with health probes."
      tech: ["Config Server", "Eureka", "Docker"]
      x: 50
      y: 33
    - id: "employee_svc"
      label: "Employee Service (:8090)"
      layer: "Core"
      role: "Manages employee onboarding, fetch/fetchAll, updates, deletes, and JPA audit metadata."
      tech: ["Spring Boot 3.3", "JPA", "Validation"]
      x: 20
      y: 55
    - id: "leave_svc"
      label: "Leave Service (:8082)"
      layer: "Core"
      role: "Validates office-day leave durations against annual Sick/Casual/Earned balances and manager status."
      tech: ["LeaveController", "countOfficeDays()"]
      x: 50
      y: 55
    - id: "payroll_svc"
      label: "Payroll & Salary (:8080)"
      layer: "Core"
      role: "Computes monthly deductions and netSalary (basic + HRA + allowances - deductions) with Salary CRUD."
      tech: ["PayrollController", "SalaryController"]
      x: 80
      y: 55
    - id: "h2_dbs"
      label: "Service H2 Schemas"
      layer: "Data"
      role: "Isolated per-service schemas (employee, leave, leave_details, salary, payroll) initialized via schema.sql."
      tech: ["H2 In-Memory", "schema.sql", "Hibernate"]
      x: 50
      y: 86
  edges:
    - from: "angular"
      to: "gateway"
      label: "REST / HTTP"
    - from: "gateway"
      to: "eureka_cfg"
      label: "Service Lookup"
    - from: "gateway"
      to: "employee_svc"
      label: "/api/*"
    - from: "gateway"
      to: "leave_svc"
      label: "/api/leave/*"
    - from: "gateway"
      to: "payroll_svc"
      label: "/api/payroll/*"
    - from: "employee_svc"
      to: "h2_dbs"
      label: "employee table"
    - from: "leave_svc"
      to: "h2_dbs"
      label: "leave tables"
    - from: "payroll_svc"
      to: "h2_dbs"
      label: "salary/payroll"
workflow:
  overview: "End-to-end onboarding platform workflow from infrastructure boot and employee creation through weekend-aware leave validation and monthly payroll generation."
  steps:
    - step: 1
      title: "Boot Config & Discovery"
      actor: "Docker Compose + Spring Cloud"
      input: "docker-compose.yml"
      output: "Healthy :8071 & :8070"
      detail: "Config Server starts with readiness probes followed by Eureka registration and Gateway discovery-locator routing."
      metric: "Healthcheck UP"
      intensity: 45
    - step: 2
      title: "Onboard Employee Record"
      actor: "Angular → Employee (:8090)"
      input: "CreateEmployeeComponent form"
      output: "Persisted Employee row"
      detail: "CreateEmployeeService posts validated employee DTOs to /api/create with 10-digit mobile checks and audit columns."
      metric: "POST :8090"
      intensity: 62
    - step: 3
      title: "Validate Leave Balance"
      actor: "Leave Service (:8082)"
      input: "Leave type + start/end dates"
      output: "Approved/Pending Leave row"
      detail: "countOfficeDays() skips weekends and verifies balance against annual Sick (7), Casual (12), and Earned (21) quotas."
      metric: "Weekend-aware"
      intensity: 78
    - step: 4
      title: "Compute Monthly Payroll"
      actor: "Payroll Service (:8080)"
      input: "Employee ID + Salary + Leaves"
      output: "NetSalary Payroll entry"
      detail: "Resolves current month/year, computes deductions, and saves netSalary = basic + HRA + allowances - deductions."
      metric: "POST :8080"
      intensity: 94
    - step: 5
      title: "Inspect Dashboard Views"
      actor: "Angular 18 Dashboard"
      input: "PayrollDetails & Profile APIs"
      output: "Payslip & Leave Cards"
      detail: "Operators review employee profiles, leave quotas, pending requests, and generated monthly payroll breakdowns."
      metric: "8 SPA routes"
      intensity: 70
---

Built during my **first two months at UKG (July – August 2024)** as a full-stack onboarding capstone, this platform models an end-to-end HR & payroll domain using **Spring Boot microservices** and an **Angular 18** frontend.

### Repository Pair
- **Backend (`Payroll`):** 6 Maven/Spring modules (`configserver`, `eurekaserver`, `gatewayserver`, `Employee`, `leave`, `payroll`) plus `docker-compose.yml`.
- **Frontend (`payroll-frontend`):** Angular 18.1 + Bootstrap 5 dashboard with standalone components, RxJS services, and nested `/dashboard/*` routing.
