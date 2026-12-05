# Rounds

Base: 5899d853df27ed8c5047d26f7b4564dbd57f252d

## 1. Customizable Weekly Schedule

- **Spec:** docs/superpowers/specs/2026-12-04-customize-week-design.md
- **Plan:** docs/superpowers/plans/2026-12-04-customize-week.md
- **Commits:** 7faaa97..faca659

### What's new (my own words)

In this revision, I implemented more customization capabilities within the generated weekly meal plan, a user can now drag and drop a meal to any day of the week they choose within the same meal type (breakfast, lunch, or dinner). As well, the meal times are more clearly labeled. Lastly, the meals now only requires 3-5 items to generate meal ideas from.

<!-- attested 2026-12-04 sha256:21a6fe52bce0 -->

### Why next (my own words)

These changes are to give the meal plan more structure for the user to schedule their week. Also, the timing structure allows for more flexibility with the user's grocery input. As well, if a user doesn't have many ingredients on hand, they can gather meals to plan and shop for, without guessing in the store for additional ingredients that they may need.

<!-- attested 2026-12-04 sha256:481861563485 -->

## 2. Weekly Shopping Checklist

- **Spec:** docs/superpowers/specs/2026-12-04-shopping-checklist-design.md
- **Plan:** docs/superpowers/plans/2026-12-04-shopping-checklist.md
- **Commits:** 50136c5..9e01702

### What's new (my own words)

For round 2, I've decided to add a consolidated shopping checklist. This list now combines missing ingredients across the week, remove duplicates, allows the user check items off, and provide a Copy List button.

<!-- attested 2026-12-04 sha256:c77538b6bfdd -->

### Why next (my own words)

This shopping list updates when a user generates a new plan and stays available after they choose the weekly meal plan. This way, the user can copy and paste this list where-ever they want, keep it within the site page to come back to, and compiles their full shopping list so that they do not need to manually write it themselves.

<!-- attested 2026-12-04 sha256:1d8223798baf -->
