# Silk Road Kitchen | Homework 13

This Expo prototype stores reservations in the current browser or on the current device. The restaurant, kitchen acknowledgement and table inventory are simulated. Use sample contact details.

## Start on Windows

Extract the entire archive to a new folder. Open the directory containing `package.json`. Install Node.js with npm if needed. The project was tested with Node.js 24.

Double-click `START-WEB.cmd`. It installs the locked dependencies on the first run. Keep the window open while using the app. Press Ctrl+C to stop the server.

For PowerShell in the same directory, run the following commands instead.

```powershell
npm.cmd ci
npx.cmd expo start --web --localhost
```

Use `npm ci` and `npx expo start --web --localhost` on macOS or Linux. For a phone, run `npx expo start` (on Windows, `npx.cmd expo start`) and use a compatible Expo Go client on the same network.

## Try the lab scenario

1. On Home, choose **Book a table**. Keep a future Friday at 19:00 for four guests. Press **Check availability**. With a fresh history the smallest free match is Table 4.
2. Choose **Continue to pre-order**. Press **Add more dishes**, open **Plov**, keep 1 and choose **Add to pre-order**.
3. Repeat for **Achichuk salad**, increasing the quantity to 2. The total is 45,000 + 2 × 15,000 = **75,000 UZS**.
4. Enter a sample name and phone number. Choose **Confirm booking**. The example kitchen start is 18:00 because the longest dish takes 60 minutes. Food requires confirmation by 17:00 for the 19:00 slot.
5. Open **View my bookings** and refresh. Check the saved order. Cancel it, confirm the cancellation, refresh again and check the released table.
6. For the alternative path, try the default Friday at 12:00 while that time is still in the future. The mock lunch sitting ends at 13:30. Choose **Use 13:30 instead** to check the suggestion.

For the full set of checks see [the validation record](docs/validation.md).

## Add the paper designs and publish

Follow [the drawing checklist](docs/README.md). The guide is a digital reference. Add the photos of drawings made by hand before submitting. Git history is included in this archive. Open a terminal in the extracted project and use your own Git identity. Create an empty GitHub repository without a generated README, then replace the example remote URL with its actual URL.

```bash
git status
git add docs/wireframes docs/uml
git commit -m "Add hand-drawn wireframes, user flow and UML diagrams"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Verify the files on GitHub and make sure the instructor can access them. Submit the repository link and [a screenshot of the running app](docs/screenshots/07-booking-confirmed.png) on eClass.
