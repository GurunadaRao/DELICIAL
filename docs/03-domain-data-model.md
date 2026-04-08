# 03 Domain and Data Model

## 1. Domain Boundaries

1. Identity and Access
2. Catalog
3. Cart and Checkout
4. Orders
5. Reservations
6. Content and Marketing

## 2. Core Entities

## User

- id
- name
- email
- phone
- role (customer/admin)
- authProvider
- createdAt/updatedAt

## Product

- id
- name
- category
- description
- price
- media
- tags (veg, spicy, sweet, chill)
- availability
- createdAt/updatedAt

## Cart

- id
- userId or sessionId
- items[]
- subtotal, tax, total
- updatedAt

## Order

- id
- userId
- orderItems[] (price snapshot)
- paymentMethod
- paymentStatus
- orderStatus
- deliveryAddress
- totalAmount
- createdAt/updatedAt

## Reservation

- id
- customerName
- phone
- email
- date
- time
- guests
- occasion
- notes
- status (pending/confirmed/cancelled)
- createdAt/updatedAt

## 3. Data Modeling Principles

1. Keep immutable snapshots for price-critical flows (orders).
2. Validate status transitions using state rules.
3. Use explicit indexes for date/time and category queries.
4. Avoid over-normalization that complicates read paths.

## 4. Suggested Indexes

1. Product: category, availability
2. Order: userId + createdAt, paymentStatus, orderStatus
3. Reservation: date + time, status
4. User: unique email
