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

## Publish the project

The [scanned paper designs](docs/README.md) and the Git history are included. Extract the archive into a new folder and open the directory containing `package.json` and the hidden `.git` folder. Run `git status` and verify you are on `main`. If you update a paper drawing, replace its PNG, commit that change and check the result before publishing.

Create an empty GitHub repository. Leave README, license and .gitignore initialization off. Replace the example URL with the HTTPS URL of your empty repository.

```bash
git remote add origin https://github.com/YOUR_USERNAME/silk-road-kitchen.git
git push -u origin main
```

Open the repository on GitHub. Check that the instructor can read it and that the drawings are visible under `docs/wireframes/` and `docs/uml/`. Submit the repository link and [one screenshot of the running app](docs/screenshots/07-booking-confirmed.png) on eClass.
