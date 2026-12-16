# Validation — book-table

1. Four guests can find a suitable table on a future Friday at 19:00.
2. A fully occupied slot returns a later free time, and selecting it rechecks availability; invalid date/time and guest input cannot proceed.
3. npx tsc --noEmit passes; pure service tests cover capacity, overlap and suggestions.
