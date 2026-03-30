# AI Usage Note

I used AI tools (ChatGPT) to assist with brainstorming, structuring the UI, refining wording, and improving overall design clarity.

---

## Where AI helped
- Suggested initial component structure and layout organization
- Helped refine mock data for findings, services, and recommended actions
- Provided guidance on visual hierarchy, spacing, and typography
- Assisted in drafting documentation (README, technical note, testing approach)

---

## What AI got wrong or I adjusted
- Some suggested UI layouts were overly dense and not aligned with AWS/ServiceNow design patterns, so I simplified spacing and improved readability
- Some mock data had inconsistencies (e.g., mismatched counts between findings and metrics), which I corrected manually
- Some styling suggestions resulted in text that was too small or lacked proper hierarchy, so I adjusted font sizes and spacing for better usability
- Some recommendations were too generic, so I refined them to better match a realistic compliance dashboard

---

## What I improved through iteration
- Initially, all data (metrics, findings, styles) was handled directly inside JSX, which made the code harder to manage
- I identified this as a design issue and refactored the structure to use separate JSON files (`findings`, `actions`, `services`, `score`)
- I used AI to validate and refine this approach, improving separation of concerns and making the UI more scalable and maintainable

---

## What I validated or improved
- I manually reviewed and adjusted layout, spacing, and wording
- I tested all UI states (loaded, loading, empty, error) in the browser
- I ensured metrics aligned with findings by deriving them dynamically
- I refined CSS and component behavior based on actual rendering, not just generated suggestions

---

## Summary
AI was used as a productivity and iteration tool, but architectural decisions, validation, and final refinements were driven by my own judgment to ensure correctness, usability, and alignment with real-world dashboard design patterns.