# Lab 13 verification | 19 December 2026

## Reproduce the checks

From the project root, run these commands after installing the locked dependencies. In Windows PowerShell use `npm.cmd` and `npx.cmd` if the script policy blocks the short names.

```bash
npm test
npx tsc --noEmit
npx expo install --check
npx expo export --platform web
npx expo export --platform android --platform ios --output-dir dist/native
```

## Results

| Check | Observed result |
|---|---|
| Starter and constitution | Original stakeholder README and AGENTS rules retained. Three completed constitution files and five dated feature folders with plans, requirements and validation steps. |
| Home and Menu | Home actions and tabs opened the relevant screens. Mains, Salads and Drinks filtered correctly. Dish quantity stopped at 1. |
| Book a table | Four guests on Friday at 19:00 received Table 4 on a fresh history. A second active booking at the same time received Table 5. Invalid dates blocked the next step. |
| Alternative slot | The simulated Friday 12:00 sitting offered 13:30. Selecting the suggestion reran the check. |
| Pre-order | Quantity changes and removal updated the total. One plov and two salads cost 75,000 UZS. The mock kitchen ticket recorded both lines and an 18:00 start. |
| Cutoff | Exactly 120 minutes of lead time passed. A later order failed. A table-only reservation remained possible. |
| My Bookings | Confirmed and cancelled statuses survived browser reload. Keeping a booking preserved it. Cancelling released the table. The old confirmation link showed the cancellation. |
| Build checks | 17 Node tests, TypeScript, Expo dependency checks and web, Android and iOS bundle exports passed. |
| Browser | Tested the development server and the exported web application using Chromium with mobile viewport sizes. [Screenshots](screenshots/) include the main path, cancellation and an alternative. |

## Scope

No physical handset or Windows desktop was available for runtime checks. The two native bundles were exported, and the Windows launcher is a convenience wrapper for the commands in RUN.md. Browser storage is local to the origin. A booking in one browser does not reserve a real table or synchronize with another device.

The project began with a digital guide while the student's own drawings were unavailable. The initial commit does not contain paper photos. The starter's design-first sequence cannot be retroactively established by adding them later. The Git history retains the original five implementation phases and the later corrections.
