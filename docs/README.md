Put photos of your design here:

- docs/wireframes/  — one photo per screen, and one photo of the user flow
- docs/uml/class-diagram.png
- docs/uml/sequence-diagram.png

## Silk Road Kitchen · Paper designs and app screens

The ten PNGs below come from five paper scans. Each drawing is shown separately and upright. The [digital design reference](design-reference.pdf) and [running app screenshots](screenshots/) are separate from the scans.

| Drawing | Original scan page | Running app |
|---|:---:|---|
| [Home](wireframes/01-home.png) | 1 | [Home and opening hours](screenshots/01-home.png) |
| [Menu](wireframes/02-menu.png) | 1 | [Categories and UZS prices](screenshots/02-menu.png) |
| [Dish details](wireframes/03-dish-details.png) | 1 | [Plov and quantity controls](screenshots/03-dish-details.png) |
| [Book a table](wireframes/04-book-table.png) | 1 | [Available table](screenshots/04-book-table.png) · [Alternative time](screenshots/10-alternative-slot.png) |
| [Pre-order](wireframes/05-pre-order.png) | 2 | [Dishes and total](screenshots/05-pre-order.png) · [Guest details](screenshots/06-guest-details.png) |
| [Booking confirmed](wireframes/06-booking-confirmed.png) | 2 | [Confirmation and kitchen start](screenshots/07-booking-confirmed.png) |
| [My Bookings](wireframes/07-my-bookings.png) | 2 | [Confirmed](screenshots/08-my-bookings.png) · [Cancelled](screenshots/09-cancelled.png) |
| [User flow](wireframes/08-user-flow.png) | 3 | [Walkthrough](../RUN.md#try-the-lab-scenario) |
| [UML class diagram](uml/class-diagram.png) | 4 | [Booking model](../src/lib/domain.ts) · [Menu items](../src/lib/menu.ts) |
| [UML sequence diagram](uml/sequence-diagram.png) | 5 | [Availability and confirmation](../src/lib/domain.ts) · [Pre-order screen](../src/app/pre-order.tsx) |

## Reading the booking example

The guest chooses **Book a table**, sets Friday at 19:00 for four people and taps **Check availability**.

- **No free table** — review the next available time, tap **Use … instead** and check the updated slot. A full 12:00 sitting in the demo offers 13:30.
- **Table found** — tap **Continue to pre-order**. Choose **Add more dishes**, open a dish, set its quantity and tap **Add to pre-order**. Repeat for the second dish.
- **Confirmation** — enter a name and phone number, tap **Confirm booking**, then tap **View my bookings** to see the saved reservation.

The handwritten pre-order screen shows a quantity of one beside the salad. The required example uses **two salads**, as shown in the sequence diagram and the running app.

| Dish | Quantity | Unit price | Subtotal |
|---|---:|---:|---:|
| Plov | 1 | 45,000 UZS | 45,000 UZS |
| Achichuk salad | 2 | 15,000 UZS | 30,000 UZS |
| **Total** | | | **75,000 UZS** |

Confirm food by **17:00** for the 19:00 reservation. Plov takes 60 minutes and salad takes 10, so the kitchen starts at **18:00**.

## Sequence message details

The full message labels below expand the abbreviated arrows on the scan. The app models the service and kitchen locally.

| From | To | Message | Result |
|---|---|---|---|
| Booking service | Table | `isFree(date, time)` | `free: bool` |
| App | Booking service | `createBooking(slot, guest, cart)` | A confirmation number after the table is rechecked and the booking is confirmed |
| Booking service | Kitchen | `sendPreOrder(items, quantities, kitchenStart)` | `accepted` |

See the [validation record](validation.md) for test coverage.
