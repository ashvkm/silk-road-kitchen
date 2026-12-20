# Roadmap

Phases are small: each one is a slice of the app that can be built, checked and merged on its own.

## Phase 1 — Home screen

- [x] Remove the example code of the Expo template.
- [x] Create a tab bar with Home, Menu and My Bookings.
- [x] Display the restaurant name, photo and opening hours.
- [x] Add a Book a table button.
- [x] Add a View menu button.
- [x] Apply the restaurant colours and accessible button sizes.

## Phase 2 — Menu

- [x] Create mock data for menu items following the MenuItem class.
- [x] Display menu items grouped by category.
- [x] Display photos, dish names and prices in UZS.
- [x] Create the Dish Details screen.
- [x] Display dish descriptions and preparation times.

## Phase 3 — Book a table

- [x] Create mock restaurant tables.
- [x] Create the booking form with date, time and number of guests.
- [x] Collect the customer's name and phone number.
- [x] Check table capacity and availability.
- [x] Suggest another time if no suitable table is available.
- [x] Allow the guest to continue to the pre-order screen.

## Phase 4 — Pre-order

- [x] Allow guests to select dishes from the menu.
- [x] Add, remove and change dish quantities.
- [x] Calculate subtotals and the total price in UZS.
- [x] Enforce the two-hour pre-order deadline.
- [x] Calculate the kitchen preparation start time.
- [x] Allow guests to confirm bookings with or without a pre-order.
- [x] Recheck table availability before confirmation.
- [x] Simulate sending pre-orders to the kitchen.
- [x] Display a booking confirmation number.
- [x] Save confirmed bookings locally.

## Phase 5 — My Bookings

- [x] Display saved bookings.
- [x] Display booking date, time, guests and status.
- [x] Display pre-ordered dishes and total price.
- [x] Allow guests to cancel bookings.
- [x] Persist booking changes using AsyncStorage.
- [x] Test the complete booking and pre-order user flow.

Later (not planned yet): online payment, reviews, loyalty points, backend integration and real-time kitchen notifications.