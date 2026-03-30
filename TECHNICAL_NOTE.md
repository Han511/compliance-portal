# Technical Note

## Component Hierarchy
- ComplianceDashboard (page container)
  - TopBar (state controls: loaded, loading, empty, error)
  - MetricsRail (summary KPIs)
  - ScoreCard (compliance score breakdown)
  - ServicesCard (service-level health)
  - FindingsCard (recent findings and drift items)
  - ActionsCard (recommended remediation actions)
  - LoadingSkeleton (loading state UI)
  - EmptyState (no data state)
  - ErrorState (error handling UI)

This modular structure ensures clear separation of concerns and makes the UI easy to extend.

---

## Data Contract
The UI consumes the following structured data:

- `score` → overall compliance score and category breakdown
- `metrics` → aggregated KPIs (open findings, drift items, controls passing, etc.)
- `findings` → list of issues with severity, status, and metadata
- `actions` → remediation recommendations with priority and ownership
- `services` → service-level compliance and health status
- `meta` → environment, timestamps, and framework details

Mock data is stored in JSON files under `src/data`, simulating backend responses.

Metrics are **derived dynamically from findings** to mimic real-world backend aggregation logic.

---

## Design Choices
- Centered portal layout inspired by AWS / ServiceNow dashboards
- Card-based UI for clear content separation
- Strong visual hierarchy to highlight critical information first
- Severity-based color coding for quick risk identification
- Action-oriented design (insight → remediation)
- Explicit handling of loading, empty, and error states

The goal was to create a clean, scannable interface that helps users quickly understand compliance posture and take action.