# Reflection: Revenue Intelligence Console

## Assumptions
1.  **Revenue Recognition**: Revenue is recognized based on `closedAt` date for "Closed Won" deals.
2.  **Targets**: Targets in `targets.json` are monthly. For Quarterly targets, I summed the monthly targets.
3.  **Drivers vs Trends**:
    -   "Drivers" (Sparklines) show a 6-month history to give context to the current number.
    -   "Trend" (Main Chart) shows the last 6 months of Revenue vs Target to help answer "Why are we behind?".
4.  **Data Quality**: I assumed the provided JSON data is the "source of truth", but in a real app, I'd expect better relational integrity (e.g., deals linked to existing reps).

## Data Issues Identified
1.  **Pipeline History**: The provided data is a snapshot. Reconstructing historical pipeline value (what *was* open 3 months ago) required computationally expensive iteration over all deals to check `createdAt` and `closedAt` timestamps. A daily snapshot table would be better.
2.  **Missing Dates**: Some deals might have `Closed Won` status but missing `closedAt` dates. I filtered these out for revenue calculations to avoid bad data.
3.  **Hardcoded Recommendations**: The "Risk" and "Recommendation" logic is currently simplistic or hardcoded (as per design for recommendations). Real implementation would need a rules engine or ML model.

## Tradeoffs
1.  **On-demand Aggregation**: I used Prisma aggregates (`_sum`, `count`) in real-time.
    -   *Pros*: Always fresh data, simple architecture.
    -   *Cons*: Slow if deal volume grows to millions.
2.  **Frontend Complexity**: I used D3 for charts instead of a high-level library (like Recharts) to have full control over the "SkyGeni" look, but this increased code complexity.
3.  **Sparkline Granularity**: I chose monthly granularity for sparklines. Weekly might be more actionable but would clutter the UI.

## Scaling (What would break at 10x?)
1.  **Drivers Service**: `getDrivers` iterates over all deals multiple times to reconstruct history. At 10x or 100x scale, this would time out.
    -   *Fix*: Pre-compute daily/monthly metrics into a `Stats` table.
2.  **Frontend Bundling**: Loading all data (if not paginated) would slow down the dashboard. Currently, I fetch summary stats, which is fine, but if we listed thousands of deals, it would lag.
3.  **Database**: sqlite is fine for dev, but for concurrent writes/reads, we'd need Postgres.

## AI Usage
1.  **Boilerplate**: AI helped scaffold the Express routes and React component structure quickly.
2.  **D3 Charts**: AI generated the initial D3 code for the Sparkline and Trend chart, which usually takes a lot of trial and error.
3.  **Logic**: I manually refined the "QTD" and "YoY" logic in `summary.service.ts` to ensure it matched business expectations, as AI often defaults to simple "all time" or "last 30 days" logic.
