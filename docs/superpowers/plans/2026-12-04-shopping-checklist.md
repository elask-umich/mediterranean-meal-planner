# Weekly Shopping Checklist Implementation Plan

> **For agentic workers:** Implement this plan task by task in this session. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show a deduplicated checklist of the current meal plan’s missing ingredients, with checkboxes and a copy action.

**Architecture:** Derive missing ingredients from the recipe data already stored in `currentPlan`. Render the list within the existing plan panel, keep checked items in page state while the plan is rearranged or confirmed, and use the Clipboard API with an accessible failure message.

**Tech Stack:** HTML, CSS, vanilla JavaScript; GitHub Pages over HTTPS.

**Spec:** `docs/superpowers/specs/2026-12-04-shopping-checklist-design.md`

## Global Constraints

- No new dependencies, services, user accounts, or persistence.
- Shopping items come from the current plan’s recipe ingredients not present in each meal’s `available` list.
- The list is unique, alphabetized, and reflects the complete current plan.
- Checking items, copying the list, and confirming the plan must not alter the generated meals.
- A newly generated plan resets checklist checks; moving meals within the current week preserves them.

## Review Focus

- Ingredients repeated in multiple recipes appear once in the list.
- An ingredient already in the submitted groceries is never presented as missing.
- A plan with no missing ingredients shows a clear empty state and disables copying.
- A successful meal swap preserves checkbox state because the same plan ingredients remain.
- Clipboard denial or lack of clipboard support leaves the checklist available and gives a clear status message.

---

### Task 1: Add the Shopping List Section

**Files:**
- Modify: `index.html`
- Modify: `styles.css`

**Interfaces:**
- Add a section inside `#plan-content` with a heading, `ul#shopping-items`, an empty state, a `#copy-shopping-list` button, and `p#shopping-message` with `role="status"` and `aria-live="polite"`.

- [ ] Add a “Shopping list” section below the weekly schedule and before the plan actions.
- [ ] Include a labeled list container, an empty-state message, a copy button, and an accessible status message.
- [ ] Add styling that matches the existing result cards and remains readable in the single-column mobile layout.
- [ ] Preserve semantic labels and visible keyboard focus for the button and future checkboxes.
- [ ] Review the section order and ids against the implementation interfaces above.
- [ ] Commit the markup and styling as a standalone task commit.

### Task 2: Build a Deduplicated Checklist from the Current Plan

**Files:**
- Modify: `app.js`

**Interfaces:**
- `getMissingIngredients()` returns the sorted unique missing ingredient names from `currentPlan`, or an empty array if no ingredients are missing.
- `renderShoppingList()` updates the checklist from `currentPlan` without changing meal data.

- [ ] Add references to the shopping-list elements and a `Set` for checked item names.
- [ ] Implement `getMissingIngredients()` by collecting each meal’s `ingredients` entries absent from its `available` entries, then deduplicating and alphabetizing them.
- [ ] Implement `renderShoppingList()` with checkbox and label elements, preserving checked names already present in the Set.
- [ ] Show the empty-state message and disable the copy button when there are no missing ingredients; otherwise show the checklist and enable copying.
- [ ] Call `renderShoppingList()` after `renderPlan()` so initial plans and meal swaps keep the list in sync.
- [ ] Clear the checked-item Set only after a new plan is successfully generated; keep it when a plan is rearranged or confirmed.
- [ ] Review the data flow to confirm it uses the current plan after the grocery input has cleared.
- [ ] Commit the checklist generation behavior separately.

### Task 3: Copy the List and Review the Round

**Files:**
- Modify: `app.js`
- Review: `index.html`, `styles.css`, `_config.yml`

- [ ] Add a click handler that copies all missing items as one ingredient per line using `navigator.clipboard.writeText`.
- [ ] Announce successful copying through `#shopping-message`; if clipboard access is missing or rejected, leave the checklist usable and announce that copying failed.
- [ ] Review the full round against the spec for deduplication, checked-state persistence, empty state, copy status, and plan confirmation.
- [ ] Confirm that the new section stays inside `#plan-content` and the spec and plan remain excluded from the published Pages site.
- [ ] Commit the copy behavior and any final corrections in separate descriptive commits.
