# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early |
| Framework | React Native with Expo | One codebase for Android and iPhone |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files, no server yet | Menu items and restaurant tables are defined locally |
| Saving bookings | AsyncStorage | Bookings remain saved after restarting the app |
| Styling | React Native StyleSheet | Simple styling without additional libraries |
| State management | React Context and useState | Simple shared application state |

## Design

- Primary colour: dark green (#244D3B).
- Background colour: cream (#FFF8EC).
- Accent colour: gold (#D4A373).
- Main text colour: #222222.
- Buttons must be at least 56 units high.
- Button text must be at least 18 units.
- Body text must be at least 16 units.
- Prices are displayed in UZS.
- The interface is in English.

## Data model

The data model follows the class diagram in docs/uml/.

### Customer

- id: string
- name: string
- phone: string

### Booking

- id: string
- customerId: string
- tableId: number
- date: string
- time: string
- guests: number
- status: requested | confirmed | cancelled
- preOrder: PreOrder (optional)

### Table

- number: number
- seats: number

### MenuItem

- id: string
- name: string
- category: string
- price: number
- preparationTime: number
- description: string
- image: string

### OrderItem

- menuItemId: string
- quantity: number

### PreOrder

- items: OrderItem[]
- total: number
- cookingStartTime: string

## Business logic

- Tables must have enough seats for the selected number of guests.
- Confirmed bookings cannot overlap on the same table.
- Each reservation occupies a table for two hours.
- Cancelled bookings do not block table availability.
- Pre-orders must be submitted at least two hours before arrival.
- The total price is the sum of each dish price multiplied by its quantity.
- Cooking start time is the booking time minus the longest dish preparation time, assuming dishes are prepared in parallel.
- Kitchen notifications are simulated locally.

## Running the app

- Run npx expo start.
- Scan the QR code with Expo Go or press w to open the app in a browser.
- Run npx tsc --noEmit to check TypeScript errors.

## What we are not using

- No backend server or database in the first version.
- No authentication service.
- No payment system.
- No external state management library.
- No real kitchen notification service.