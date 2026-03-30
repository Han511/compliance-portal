# Testing Approach

## What I would test
- Dashboard renders correctly with valid data
- Loading state is displayed during data fetch simulation
- Empty state is shown when no findings are available
- Error state is displayed when data retrieval fails
- Findings and actions render the correct number of rows/cards
- Severity badges and status labels map correctly to data values
- Metrics and score values reflect the underlying data accurately
- Time-based fields (e.g., "last seen") display correctly

---

## Manual validation completed
- Verified loaded state renders all major sections (metrics, findings, services, actions)
- Verified loading, empty, and error demo states using TopBar controls
- Verified scroll behavior for findings and recommended actions panels
- Verified responsive layout across different screen sizes
- Verified visual hierarchy and readability of key metrics

---

## What I would add with more time
- Unit tests for components (e.g., MetricsRail, FindingsCard)
- Integration tests for data flow and state transitions
- Edge case testing (large datasets, missing fields, partial data)
- Accessibility testing (ARIA roles, keyboard navigation)
- Performance testing for rendering larger datasets