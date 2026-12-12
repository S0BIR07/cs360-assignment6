# Refactoring Notes

## Baseline Static Analysis Evidence
Running `npm run lint` on the starter codebase produced 5 ESLint warnings:
- `src/report.js:28:8` — `too many lines (81)` (max 40)
- `src/report.js:28:8` — `complexity 17` (max 6)
- `src/report.js:68:23` — `No magic number: 72`
- `src/report.js:70:51` — `No magic number: 24`
- `src/week.js:13:40` — `No magic number: 3600000`

## 1. RF-03: Hard-Coded Policy Values
- **Smell & Location:** Magic numbers (`3600000`, `72`, `24`, ranks) and hardcoded status/priority literals in `src/format.js:9`, `src/week.js:13`, and `src/report.js:4-26, 68, 70, 77`.
- **Refactor:** Created `src/policy.js` to centralize time constants (`MS_PER_HOUR`, `OVERDUE_HOURS`, `HIGH_PRIORITY_AGE_HOURS`, `MEDIUM_PRIORITY_AGE_HOURS`), `PRIORITY`, `PRIORITY_RANK`, `STATUS_RANK`, `STATUS_LABEL`, and `getStatusLabel()`.
- **Benefit:** Eliminated all `no-magic-numbers` ESLint warnings and created a single location for updating business policy rules.

## 2. RF-01: Duplicated Date Calculation Logic
- **Smell & Location:** `hoursSince()` in `src/format.js:1-10` and `isOverdueFor()` in `src/week.js:1-13` both independently constructed `Date` instances, checked `Number.isNaN`, and converted milliseconds to hours.
- **Refactor:** Updated `isOverdueFor()` in `src/week.js` to call `hoursSince()` from `src/format.js` and compare against `OVERDUE_HOURS`.
- **Benefit:** Removed duplicated date parsing and unit conversion logic, ensuring consistent elapsed-hour calculations across modules.

## 3. RF-04: Unclear Identifiers and Nested Branching
- **Smell & Location:** Single-letter variables `d`, `n`, `x` in `src/report.js:33-34, 65-81`, `st` in `src/report.js:12`, and `a`, `b` in `src/week.js:6-7`, along with inline conditional chains for priority assignment.
- **Refactor:** Renamed variables to descriptive domain terms (`enrichedRequests`, `totalCount`, `priority`, `createdDate`, `referenceDate`) and extracted named predicate functions `isHighPriority()`, `isMediumPriority()`, and `determinePriority()`.
- **Benefit:** Made priority rules self-documenting and easier to read without tracing nested conditionals.

## 4. RF-02: Long, High-Complexity Function
- **Smell & Location:** `buildMaintenanceReport()` in `src/report.js:28-108` spanned 81 lines with cyclomatic complexity 17, handling validation, enrichment, counting, sorting, and formatting in one loop.
- **Refactor:** Decomposed `buildMaintenanceReport()` into focused helper functions: `enrichRequests()`, `summarizeCounts()`, `compareRequests()`, `formatSummaryHeader()`, and `formatRequestLine()`.
- **Benefit:** Reduced `buildMaintenanceReport()` to 14 lines with complexity 2, clearing all `max-lines-per-function` and `complexity` ESLint warnings while keeping each step independently testable.

## Verification
- `npm run lint`: 0 warnings, 0 errors.
- `npm test`: All 4 tests pass unchanged.
- `npm start`: Output matches `evidence/baseline-start.txt` identically.