# Customize the Weekly Meal Schedule

## Intent

Make a generated week more useful by showing clear meal times, keeping its grocery summary accurate, and letting visitors rearrange meals across weekdays without generating a new plan.

## Goals

- Show a defined meal label and time window on every card: Breakfast, 7:00–9:00 AM; Lunch, 12:30–2:30 PM; Dinner, 6:30–8:30 PM. No meal card should display “undefined.”
- Let visitors drag a meal card to the same meal slot on another weekday. Dropping swaps the two meals so the plan keeps all 15 meals.
- Provide a keyboard alternative: focus a meal and press the left or right arrow key to swap it with the same meal slot on the adjacent weekday. At the week’s edges, the key does nothing and the visitor receives no misleading movement announcement.
- Keep every planned meal matched to at least one grocery the visitor entered.
- Choose a weekly plan whose meals collectively match exactly 3–5 distinct ingredients from the visitor’s grocery list. Display the requested summary: “Built around 3-5 ingredients from your list.”
- If no valid combination can fill breakfast, lunch, and dinner while using 3–5 distinct grocery matches, show a clear message explaining that the groceries need adjustment.
- Preserve rerolling and confirmation. A chosen plan remains visible, and choosing it still clears the grocery field.

## Non-goals

- Moving meals between breakfast, lunch, and dinner slots.
- Adding or removing meals or weekdays.
- Persisting a rearranged plan after the page is closed or refreshed.
- Changing the recipe collection or adding accounts, APIs, or dependencies.

## Experience

Each meal card displays its type and time window. A short instruction near the plan explains that visitors may drag a meal to the same slot on another day, or focus the card and use the left and right arrow keys. Dragging or using a key swaps the two meals. The app announces successful changes through the existing live status area.

Plan generation considers the grocery-matched recipes for breakfast, lunch, and dinner together. It selects a compatible set of recipes whose available grocery matches use 3–5 distinct ingredients in total, then fills the Monday–Friday schedule only with recipes whose grocery matches stay within that set. Thus the number in the summary is grounded in the generated plan, rather than being a fixed claim disconnected from the meals.

If the input cannot produce a valid plan within those constraints, the app explains that it needs enough matching groceries for all three meal types and a 3–5 ingredient plan. It does not show a partial week or a summary that overstates the matches.

## Constraints

- Keep the project as a dependency-free static HTML, CSS, and JavaScript site.
- Preserve the current responsive visual style and accessible labels, focus indicators, and live status messages.
- A move must keep every meal in its existing meal-time category and preserve all 15 meal slots.

## Left to the builder

- Choose concise instructional and error-message wording consistent with the current Olive & Oats voice.
- Keep drag targets and keyboard focus clear on mobile and desktop layouts.
