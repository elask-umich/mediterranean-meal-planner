# Customizable Weekly Schedule Implementation Plan

> **For agentic workers:** Implement this plan task by task in this session. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Generate weeks that use 3–5 distinct grocery matches, label meal periods and times, and let visitors swap meals between weekdays.

**Architecture:** Keep the static HTML, CSS, and JavaScript structure. Add meal-period metadata to the existing meal definitions, choose an eligible 3–5 ingredient set before building the week, and handle drag and keyboard moves through delegated events on the existing day grid.

**Tech Stack:** HTML, CSS, vanilla JavaScript; GitHub Pages/Jekyll.

**Spec:** `docs/superpowers/specs/2026-12-04-customize-week-design.md`

## Global Constraints

- No new dependencies, services, user accounts, or persistence.
- Every generated recipe must match at least one grocery the visitor entered.
- The full week must use exactly 3–5 distinct matched grocery ingredients.
- Moves swap meals only within the same meal period and preserve all 15 weekday slots.
- Keep the grocery clear-on-confirm behavior and allow rearranging the chosen plan.
- Keep the plan summaries and Superpowers files out of the published Pages site.

## Review Focus

- One or two matched groceries cannot meet the three-ingredient minimum; generation must explain how to adjust the list.
- Some meal types have no grocery matches; generation must identify the missing meal type without showing a partial week.
- A recipe may match several groceries; the final week must not use more than five distinct matches.
- Dragging to another meal period or the same day must not replace, delete, or move a meal.
- Arrow keys at the first and last weekday must leave the schedule unchanged and avoid a false announcement.

---

### Task 1: Add Meal Period Labels and Planning Guidance

**Files:**
- Modify: `app.js`
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `_config.yml`

**Interfaces:**
- `meals` remains an array keyed by `breakfast`, `lunch`, and `dinner`; each entry also provides the display label and time window.
- `mealMarkup(meal, dayIndex)` renders the period label, time, and movement metadata for one meal card.

- [ ] Add time windows to the existing meal definitions: Breakfast `7:00–9:00 AM`, Lunch `12:30–2:30 PM`, Dinner `6:30–8:30 PM`.
- [ ] Render the period label from the meal’s `type` using the meal definitions, with a safe fallback so missing metadata never renders as “undefined.”
- [ ] Add a brief instruction beside the plan grid describing same-slot swaps by dragging or using the left and right arrow keys.
- [ ] Replace the dynamic ingredient-count sentence with the exact approved copy: `Built around 3-5 ingredients from your list.`
- [ ] Exclude `docs/superpowers` from the Jekyll build while preserving the existing exclusions.
- [ ] Review the changed markup and copy to confirm all three meal labels have their specified time windows and no template references an absent label property.
- [ ] Commit these changes with a message describing the meal labels and planner guidance.

### Task 2: Generate a Week Using 3–5 Distinct Grocery Matches

**Files:**
- Modify: `app.js`

**Interfaces:**
- `matchingRecipes(type, groceries)` continues to return recipes with their matched `available` ingredients.
- `makePlan(groceries)` returns either `{ plan }` with five complete weekdays or `{ error }` with an explanatory message.

- [ ] Keep the existing per-meal grocery match pools and missing-meal detection.
- [ ] Enumerate one seed recipe from each meal period and collect the distinct union of their `available` grocery matches.
- [ ] Keep only seed combinations whose union contains 3–5 distinct matches; shuffle the eligible combinations before choosing one for a fresh plan.
- [ ] For each meal period, allow later weekdays to use only recipes whose matched ingredients are all within the chosen seed set; use the seed recipe on Monday so every chosen ingredient is represented in the week.
- [ ] Build five weekdays with breakfast, lunch, and dinner, keeping the chosen union between 3 and 5.
- [ ] Return a clear error if no eligible seed combination exists; do not display a partial plan or claim a plan was built around 3–5 ingredients.
- [ ] Review the selection logic to confirm displayed “From your list” ingredients cannot fall outside the seed set and the Monday seeds ensure the final count is at least three.
- [ ] Commit the generator change separately from the labels task.

### Task 3: Swap Meals by Dragging or Keyboard

**Files:**
- Modify: `app.js`
- Modify: `styles.css`

**Interfaces:**
- Each meal card exposes its weekday index and meal-period key as data attributes.
- `swapMeals(fromDayIndex, toDayIndex, mealKey)` swaps the two meal values, rerenders the grid, and announces the completed swap. It returns without changing state for an invalid or same-day destination.

- [ ] Make each rendered meal card draggable, focusable, and identifiable by its weekday index and meal-period key.
- [ ] Add delegated `dragstart`, `dragover`, `dragleave`, `drop`, and `dragend` handlers to the day grid; allow drops only on another day’s matching meal period.
- [ ] On a valid drop, swap the source and destination meals, then announce which weekdays and meal period were swapped.
- [ ] Add delegated left/right arrow key handling to move a focused meal one weekday at a time within the same meal period; do nothing at week boundaries and announce only successful moves.
- [ ] Restore focus to the moved meal card after a keyboard swap so repeated arrow presses work.
- [ ] Add visible dragging, drop-target, and focus styles that remain clear in the responsive layout.
- [ ] Review the swap paths to confirm all 15 slots remain populated and meal periods never change.
- [ ] Commit the schedule movement changes.

### Task 4: Review the Complete Round

**Files:**
- Review: `app.js`, `index.html`, `styles.css`, `_config.yml`

- [ ] Review the complete diff against the spec for grocery-range enforcement, exact summary copy, time labels, same-period swaps, keyboard movement, and confirmation behavior.
- [ ] Confirm no generated meal label can interpolate an undefined value and that Jekyll excludes the design and plan documents.
- [ ] Commit any final corrections separately with a message describing the correction.
