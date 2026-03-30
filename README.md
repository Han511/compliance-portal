# Cloud Infrastructure Compliance Portal

## Overview
This project is a client-facing portal prototype for monitoring operational health, compliance posture, configuration drift, and security findings.

It presents a unified view of:
- Integrity and compliance scores
- Open findings and drift items
- Service-level health
- Recommended remediation actions

The goal is to simulate a realistic enterprise portal experience similar to ServiceNow or AWS dashboards.

---

## Key Features
- Centralized compliance overview
- Real-time style metrics and scoring
- Findings table with severity, status, and assets
- Recommended actions with prioritization
- Service health breakdown
- Loading, empty, and error states

---

## Assumptions
- The portal uses mock JSON data instead of a live backend.
- Findings and actions represent simplified compliance signals.
- Demo state toggles simulate real-world API states (loading, empty, error).
- The UI is designed as a React prototype that can map to ServiceNow Next UI / UI Builder.

---

## Tradeoffs
- Focused on frontend UX and structure rather than backend integration.
- Used static JSON instead of building APIs to stay within time constraints.
- Simplified data models to highlight clarity and usability over completeness.

---

## What I Would Do Next
- Integrate with a real backend or ServiceNow data source
- Add filtering, sorting, and search for findings
- Implement role-based access (Admin / Viewer)
- Add alerts, notifications, and automation workflows
- Improve accessibility and performance optimization
- Align components directly with ServiceNow UI Builder patterns

---

## Tech Stack
- React (Vite)
- CSS (custom styling)
- JSON (mock data)

---

## Live website
- you can access the portal here: https://compliance-portal-nine-roan.vercel.app/

## Run Locally

```bash
npm install
npm run dev
