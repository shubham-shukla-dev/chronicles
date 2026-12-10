---
title: "Club Management System"
subtitle: "Role-Based Club Budget Approval & Project Tracking Platform"
track: "Personal"
category: "Full-Stack"
year: 2022
timeline: "Jan 2022 – Mar 2022"
startMonth: 1
endMonth: 3
medium: "PHP 7.4 · MySQL / MariaDB · Bootstrap · Native SMTP mail()"
dimensions: "9 Tables · 2 SQL Triggers · 12 PHP Modules"
role: "Co-Author (CS207 Group 9 · IIT Mandi)"
summary: "Role-based PHP & MySQL web app streamlining project registration, multi-stage budget approvals, archive auditing, and automated email notifications for student club Robotronics."
highlights:
  - "9-table InnoDB schema (robotronics) with 2 database triggers automating sponsor & status transitions"
  - "Separate Coordinator and Authority portals with bcrypt password_verify() authentication"
  - "Automated email notifications on project registration, budget request, approval, and rejection"
featured: true
order: 1
tags: ["PHP", "MySQL", "MariaDB", "SQL Triggers", "Bootstrap", "SMTP"]
githubUrl: "https://github.com/shubham-shukla-dev/Club-Management-System"
architecture:
  overview: "Classic three-tier LAMP architecture pairing role-routed PHP pages with a trigger-driven MySQL relational schema and SMTP email notifications."
  nodes:
    - id: "ui"
      label: "Role Portals (UI)"
      layer: "Client"
      role: "Bootstrap forms & tables for Coordinators (project.php, application.php) and Authorities (requests.php)."
      tech: ["HTML5", "Bootstrap 3/4", "jQuery"]
      x: 16
      y: 22
    - id: "auth"
      label: "Auth & Role Router"
      layer: "Gateway"
      role: "Verifies credentials with password_verify() and routes authority vs coordinator sessions."
      tech: ["PHP Sessions", "bcrypt", "login.php"]
      x: 50
      y: 28
    - id: "handlers"
      label: "Workflow Handlers"
      layer: "Core"
      role: "Executes registration, budget submit/update/delete, and Approve/Reject state transitions."
      tech: ["Register_s.php", "action.php", "Approve.php"]
      x: 34
      y: 56
    - id: "mailer"
      label: "SMTP Mail Notifier"
      layer: "Core"
      role: "Dispatches confirmation, sponsor demand, approval, and rejection alerts via PHP mail()."
      tech: ["PHP mail()", "Local SMTP"]
      x: 74
      y: 56
    - id: "mysql"
      label: "MySQL (robotronics)"
      layer: "Data"
      role: "9 InnoDB tables plus addNewProject and after_requests_robo_insert triggers maintaining state integrity."
      tech: ["MySQL / MariaDB", "9 Tables", "2 Triggers"]
      x: 52
      y: 82
  edges:
    - from: "ui"
      to: "auth"
      label: "POST Login"
    - from: "auth"
      to: "handlers"
      label: "Role Route"
    - from: "handlers"
      to: "mysql"
      label: "SQL + Triggers"
    - from: "handlers"
      to: "mailer"
      label: "Trigger Alert"
    - from: "mysql"
      to: "ui"
      label: "Status Tables"
workflow:
  overview: "End-to-end budget approval lifecycle from coordinator registration through trigger-updated database states to authority decision and archival."
  steps:
    - step: 1
      title: "Role Login & Routing"
      actor: "login.php"
      input: "Username + Password"
      output: "Session + Portal Redirect"
      detail: "Queries the login table and validates bcrypt hashes via password_verify(), routing to requests.php (authority) or project.php (coordinator)."
      metric: "bcrypt check"
      intensity: 40
    - step: 2
      title: "Project Registration"
      actor: "Register_s.php + Trigger"
      input: "Project ID, Head, Sponsor, Due Date"
      output: "project_robo ('Not Requested')"
      detail: "Inserts into new_pro_robo; the addNewProject AFTER INSERT trigger auto-populates sponsor_robo and initializes project_robo."
      metric: "Trigger #1"
      intensity: 62
    - step: 3
      title: "Budget Request Submission"
      actor: "action.php + Trigger"
      input: "Club, Project ID, Budget, Contact"
      output: "requests_robo ('Requested')"
      detail: "Inserts into requests_robo; after_requests_robo_insert flips project status to 'Requested' and emails both applicant and title sponsor."
      metric: "Trigger #2 + 2 Emails"
      intensity: 86
    - step: 4
      title: "Pending Edit / Withdrawal"
      actor: "change.php → Update / Delete"
      input: "Modified fields or Cancel"
      output: "Updated row or 'Not Requested'"
      detail: "Allows coordinators to revise pending budget requests in requests_robo or delete them and reset project status."
      metric: "Mutable window"
      intensity: 58
    - step: 5
      title: "Authority Review & Archive"
      actor: "Approve.php / Reject.php"
      input: "Pending request row"
      output: "app_req_robo / rej_req_robo"
      detail: "Moves resolved requests out of requests_robo into permanent approved or rejected archive tables and emails the applicant."
      metric: "Audit archive"
      intensity: 92
---

Developed as the **CS207 Applied Database Practicum** project (Group 9, IIT Mandi), **Club Management System** (Club Budget Approval System) models real organizational approval chains using relational database triggers and role-segregated dashboards.

### Database Highlights
- **Active vs Archive Separation:** Active proposals live in `requests_robo`, while resolved proposals move atomically into `app_req_robo` or `rej_req_robo` with decision dates.
- **Trigger Automation:** `addNewProject` and `after_requests_robo_insert` keep `project_robo.status` and `sponsor_robo` synchronized without duplicate application queries.
