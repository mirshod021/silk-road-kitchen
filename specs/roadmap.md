# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen

## Phase 3 — Book a table
- [x] Date/time/guest form, customer and table model, availability, and alternative slot suggestion.
- [x] Preserve the selected table and slot for the pre-order flow.

## Phase 4 — Pre-order
- [ ] Select dishes and quantities, show UZS total, enforce two-hour lead time.
- [ ] Capture guest details, confirm the booking, create a simulated kitchen ticket, show confirmation.

## Phase 5 — My Bookings
- [ ] Save bookings locally, list confirmations and cancelled bookings, support cancellation and release the table.
- [ ] Validate complete flow and data persistence, then document launch and screenshots.

Later (not planned yet): online payment, reviews, loyalty points.
