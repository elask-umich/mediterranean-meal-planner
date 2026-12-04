# Weekly Shopping Checklist

## Intent

Turn the missing ingredients across a generated meal week into one practical shopping checklist, so visitors can take the plan to the store without combining the meal cards themselves.

## Goals

- Show one deduplicated list of ingredients the current plan still needs, based on each recipe’s ingredients and its grocery matches.
- Let visitors check off items while shopping.
- Provide a Copy list button that copies one ingredient per line, with a clear status message if copying is unavailable.
- Refresh the checklist when a new plan is generated, and keep it available after a visitor chooses the plan and the grocery input clears.
- If no ingredients are missing, show a clear “you have what these meal ideas need” message instead of an empty list.

## Non-goals

- Adding quantities, prices, store categories, or grocery-store integrations.
- Saving checklist state after the page is closed or refreshed.
- Changing how recipes match groceries or how the weekly schedule works.

## Experience

Add a “Shopping list” section to the generated plan. It lists unique missing recipe ingredients once each, in alphabetical order, with a checkbox beside each item. Checking an item marks it complete for the current visit. A “Copy list” button copies the ingredients as plain text, one item per line. If clipboard access is unavailable, the page keeps the checklist usable and reports that copying could not be completed.

Generating or rerolling creates a new unchecked list from the new plan. Rearranging meals does not lose checked state because the week still contains the same meals. Choosing a plan clears the grocery input as before, but the checklist remains based on the saved current plan.

When every recipe ingredient in the plan is already in the grocery list, show a short confirmation in place of the checkboxes. The list is still based on the complete five-day plan and updates from the current plan state.

## Constraints

- Keep the project as a dependency-free static HTML, CSS, and JavaScript site.
- Use semantic labels and keyboard-operable checkboxes and button.
- Announce copy success or failure through an accessible status message.
- Do not clear or replace the selected meal plan when rendering or copying the list.

## Left to the builder

- Choose concise success, failure, and empty-state wording consistent with Olive & Oats.
- Keep the checklist visually consistent with the current results panel and responsive layout.
