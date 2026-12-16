# Run and submit — Silk Road Kitchen
Lab 13 / U2110038

## Run
1. Extract the ZIP; open the `silk-road-kitchen` directory in VS Code or a terminal.
2. Install a current Node.js LTS version compatible with the Expo dependencies (Node 24 was used for validation).
3. In the terminal:

```bash
npm ci
npx expo start
```

Press `w` for the web app. Alternatively, use a compatible Expo Go version on a phone with the same network; Android/iOS device execution was not tested here.

## Demo
- Home → Book a table. The form defaults to the next Friday, 19:00, four guests.
- Check availability → Table 4 (on a fresh history) → Continue to pre-order.
- Add more dishes → Plov x1; add Achichuk salad x2. Total: 75,000 UZS.
- Enter a sample name and phone, then confirm. The kitchen start is 18:00; ticket is a simulation.
- My Bookings → reload: data persists; cancel the booking, reload, and see Cancelled.
- On that same upcoming Friday, 12:00 is deliberately fully booked in the sample data. The app suggests 13:30.

## Tests
```bash
npm test
npm run typecheck
npx expo export --platform web
```

The six domain tests and the browser full-flow validation passed. Android and iOS bundle exports also succeeded (no physical device test). The tests use a fixed reference date; the app uses the upcoming Friday dynamically.

## Before submission
The original coursework requires drawings made on paper or a whiteboard. The temporary `docs/design-reference.pdf` is a copying guide, **not** a student's completed hand-drawn work. Add your own photographed drawings:
- `docs/wireframes/`: Home (optional example), Menu, Dish details, Book a table, Pre-order, Booking confirmed, and My Bookings; include the labelled user flow.
- `docs/uml/class-diagram.png`
- `docs/uml/sequence-diagram.png`

Screenshots in `docs/screenshots/` show the running web prototype. The confirmation screenshot contains sample customer data.

Create an empty GitHub repository (without adding a README or license). In the project folder, verify the drawings are added, then commit and push. The ZIP already contains the local Git history on `main`.

```bash
git status
git add docs/wireframes docs/uml
git commit -m "Add hand-drawn wireframes, user flow and UML diagrams"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace YOUR_USERNAME and YOUR_REPOSITORY with your real GitHub repository details. If a remote already exists, inspect it with `git remote -v` before changing it. On eClass, submit the GitHub repository URL and an actual app screenshot, as required by the lab.
