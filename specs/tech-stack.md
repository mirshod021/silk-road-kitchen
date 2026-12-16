# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files, no server yet | Static menu and table fixtures in src/lib; sample reservations for availability testing. |
| Saving bookings | @react-native-async-storage/async-storage | Local persistence on Android, iOS and web; no account required |
| Styling | React Native `StyleSheet` | Warm cream #F7F3E8, deep green #174438, gold #B68A45; large labels, at least 56 pt action targets and readable 18 pt primary button text |

## Data model
The data model follows the class diagram in `docs/uml/`. The class diagram is also represented by the temporary design reference until the hand-drawn photos are added.

- Customer: name, phone.
- Table: number, seats.
- Booking: confirmation number, customer, table, date, time, guests, status (requested / confirmed / cancelled), optional pre-order.
- PreOrder: items, total, kitchen start.
- OrderItem: menu item, quantity, subtotal.
- MenuItem: id, name, category, price, preparation time, description and local photo.
- BookingService: availability, alternative slots, confirmation, cancellation and mock kitchen ticket.

Use React context and built-in hooks for shared state. Use native React Native controls, Expo Router and the existing template dependencies. Use bundled image files and Expo Image or React Native Image; no image network dependency at runtime.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version
- No payment integration, authentication, additional UI framework, or real kitchen network service.
