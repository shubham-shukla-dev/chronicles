---
title: "Payroll-Only Overtime Configuration & Engine"
subtitle: "Eligible Earning Setup, Calculation Pipeline & Validation Reporting"
track: "Organization"
organization: "UKG"
category: "Full-Stack"
year: 2026
timeline: "Jul 2026 – Aug 2026"
startDate: "2026-07"
endDate: "2026-08"
role: "Software Engineer"
medium: "Admin UI · Java Payroll Services · Stored Procedures · Reports"
dimensions: "Mass Edit · Release Controls · Edge-Case Regression Suite"
summary: "Implemented an end-to-end payroll-only overtime configuration and calculation path—spanning earning eligibility setup, mass edit, overtime/memo calculation, validation reporting, and release controls."
highlights:
  - "Built administrator overtime eligibility configuration UI with account-level mass edit support"
  - "Delivered database tables, stored procedures, and Java payroll calculation/population services"
  - "Created validation reporting, business/technical flow docs, release gating, and edge-case test suites"
featured: false
order: 3
tags: ["Java", "Payroll Engine", "Stored Procedures", "Validation Reports", "Feature Controls"]
architecture:
  overview: "Full-stack payroll calculation flow connecting administrator eligibility setup and mass-edit controls through persisted SQL rules into overtime calculation and validation reporting."
  nodes:
    - id: "ot_ui"
      label: "Overtime Config & Mass Edit UI"
      layer: "Client"
      role: "Payroll-only administrators select eligible earnings and apply account-level mass edits."
      tech: ["Admin UI", "Mass Edit"]
      x: 24
      y: 14
    - id: "gate"
      label: "Release & Earning Gate"
      layer: "Gateway"
      role: "Enforces release controls and validates earning-type eligibility before persistence."
      tech: ["Release Controls", "Earning Setup"]
      x: 70
      y: 14
    - id: "calc"
      label: "Overtime Calculation Service"
      layer: "Core"
      role: "Consumes eligible earning config to calculate and populate overtime amounts and memo data."
      tech: ["Java Services", "Calculation Utilities"]
      x: 34
      y: 52
    - id: "report"
      label: "Validation Report Generator"
      layer: "Core"
      role: "Surfaces calculated eligibility and overtime outcomes for administrator audit and sign-off."
      tech: ["Validation Report", "Audit Output"]
      x: 74
      y: 52
    - id: "db"
      label: "Eligible Earning Tables & Procs"
      layer: "Data"
      role: "Stores earning eligibility rules via database-backed model/home persistence and stored procedures."
      tech: ["SQL Tables", "Stored Procedures"]
      x: 50
      y: 85
  edges:
    - from: "ot_ui"
      to: "gate"
      label: "Submit Config"
    - from: "gate"
      to: "db"
      label: "Persist Rules"
    - from: "db"
      to: "calc"
      label: "Load Eligible Earnings"
    - from: "calc"
      to: "report"
      label: "Calculated Memos"
    - from: "report"
      to: "ot_ui"
      label: "Admin Review"
workflow:
  overview: "Five-step payroll-only overtime pipeline from administrator earning configuration through calculation, memo population, and validation reporting."
  steps:
    - step: 1
      title: "Configure Eligible Earnings"
      actor: "Payroll-Only Admin UI"
      input: "Earning type selections"
      output: "Validated config payload"
      detail: "Administrators select which earning types qualify for overtime treatment or apply changes across accounts via mass edit."
      metric: "Mass edit ready"
      intensity: 44
    - step: 2
      title: "Persist Configuration"
      actor: "Model/Home & Stored Procs"
      input: "Eligibility rules"
      output: "Stored DB configuration"
      detail: "Saves configuration through database-backed home/model logic and stored procedures under release-control gating."
      metric: "Stored procs"
      intensity: 64
    - step: 3
      title: "Calculate Overtime & Memos"
      actor: "Payroll Calculation Service"
      input: "Payroll earnings + config"
      output: "Overtime amounts & memos"
      detail: "Payroll utilities inspect eligible earning setups and compute accurate overtime amounts and memo fields."
      metric: "Precision calc"
      intensity: 95
    - step: 4
      title: "Generate Validation Report"
      actor: "Reporting Module"
      input: "Calculated payroll state"
      output: "Admin audit report"
      detail: "Produces a validation report so administrators can verify configuration inputs and calculated overtime outputs."
      metric: "Audit clarity"
      intensity: 76
    - step: 5
      title: "Gate & Verify Edge Cases"
      actor: "Release Controls & Tests"
      input: "Boundary payroll cases"
      output: "Verified release readiness"
      detail: "Covered by unit and edge-case tests across persistence, calculation rounding, and mass-edit scenarios."
      metric: "Edge coverage"
      intensity: 70
---

Delivered during **July – August 2026**, this stream enabled payroll-only customers to configure overtime-eligible earnings cleanly without manual workaround calculations.

### Technical Scope
- **Full Vertical Ownership:** Touched UI configuration, mass-edit workflows, release controls, database schema & stored procedures, calculation utilities, validation reporting, and technical/business flow documentation.
