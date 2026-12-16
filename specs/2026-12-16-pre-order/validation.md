# Validation — pre-order

1. Adding/removing or changing quantities updates the total correctly; plov x1 + salad x2 gives 75,000 UZS.
2. Invalid/late pre-order or duplicate table slot is blocked; table-only booking is allowed.
3. Valid confirmation shows unique number, reservation and dish summary; mock ticket reflects quantities and start time.
4. npx tsc --noEmit and pure domain tests pass; web end-to-end scenario is exercised.
