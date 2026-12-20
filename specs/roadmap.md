# Roadmap

Phases are small: each one is a slice of the app that can be built, checked and merged on its own.

## Phase 1 — Home screen

- [ ] Remove the example code of the Expo template.
- [ ] Create a tab bar with Home, Menu and My Bookings.
- [ ] Display the restaurant name, photo and opening hours.
- [ ] Add a Book a table button.
- [ ] Add a View menu button.
- [ ] Apply the restaurant colours and accessible button sizes.

## Phase 2 — Menu

- [ ] Create mock data for menu items following the MenuItem class.
- [ ] Display menu items grouped by category.
- [ ] Display photos, dish names and prices in UZS.
- [ ] Create the Dish Details screen.
- [ ] Display dish descriptions and preparation times.

## Phase 3 — Book a table

- [ ] Create mock restaurant tables.
- [ ] Create the booking form with date, time and number of guests.
- [ ] Collect the customer's name and phone number.
- [ ] Check table capacity and availability.
- [ ] Suggest another time if no suitable table is available.
- [ ] Allow the guest to continue to the pre-order screen.

## Phase 4 — Pre-order

- [ ] Allow guests to select dishes from the menu.
- [ ] Add, remove and change dish quantities.
- [ ] Calculate subtotals and the total price in UZS.
- [ ] Enforce the two-hour pre-order deadline.
- [ ] Calculate the kitchen preparation start time.
- [ ] Allow guests to confirm bookings with or without a pre-order.
- [ ] Recheck table availability before confirmation.
- [ ] Simulate sending pre-orders to the kitchen.
- [ ] Display a booking confirmation number.
- [ ] Save confirmed bookings locally.

## Phase 5 — My Bookings

- [ ] Display saved bookings.
- [ ] Display booking date, time, guests and status.
- [ ] Display pre-ordered dishes and total price.
- [ ] Allow guests to cancel bookings.
- [ ] Persist booking changes using AsyncStorage.
- [ ] Test the complete booking and pre-order user flow.

Later (not planned yet): online payment, reviews, loyalty points, backend integration and real-time kitchen notifications.