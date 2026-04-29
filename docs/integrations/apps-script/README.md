# Delicial Google Apps Script Mailers

This folder contains separate Apps Script handlers for each form use-case.

## Included Scripts

1. `contact-mailer.gs`

- Purpose: Contact form notifications.
- Sends:
- Admin email with full request details.
- User acknowledgement email.

2. `reservation-mailer.gs`

- Purpose: Reservation form notifications.
- Sends:
- Admin reservation alert.
- Guest confirmation email.

3. `order-mailer.gs`

- Purpose: Checkout/order notifications.
- Sends:
- Admin order alert.
- Customer order confirmation email.

## Why separate scripts

1. Isolated ownership per business use-case.
2. Easier rollout and testing.
3. Lower blast radius when changing one flow.

## Deployment Steps (per script)

1. Open Google Apps Script.
2. Create a new project.
3. Paste one `.gs` file into `Code.gs`.
4. Set config values at top:

- `adminEmail`
- `senderName`
- `apiKey`
- `sheetId`
- `sheetName`
- `timezone`

5. Deploy as Web App:

- Execute as: Me
- Who has access: Anyone with link (or restricted according to your infra)

6. Copy deployment URL.

## Request Format

All scripts expect JSON body and `apiKey` in body.

Common example:

```json
{
  "apiKey": "YOUR_SHARED_SECRET",
  "source": "Contact Page"
}
```

## Contact payload example

```json
{
  "apiKey": "YOUR_SHARED_SECRET",
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "phone": "9876543210",
  "subject": "Catering Enquiry",
  "message": "Need menu options for 60 guests.",
  "source": "Contact Page"
}
```

## Contact sheet layout

The contact script appends each submission to the configured Google Sheet using these columns:

1. Submitted At
2. Request ID
3. Name
4. Email
5. Phone
6. Subject
7. Message
8. Source

## Reservation payload example

```json
{
  "apiKey": "YOUR_SHARED_SECRET",
  "name": "Priya Menon",
  "email": "priya@example.com",
  "phone": "9123456780",
  "guests": 4,
  "date": "2026-04-20",
  "time": "20:00",
  "occasion": "Anniversary",
  "notes": "Window seating preferred",
  "source": "Reservation Page"
}
```

## Order payload example

```json
{
  "apiKey": "YOUR_SHARED_SECRET",
  "orderId": "DL12345678",
  "customerName": "Nikhil Rao",
  "customerEmail": "nikhil@example.com",
  "customerPhone": "9988776655",
  "paymentMethod": "online",
  "paymentStatus": "Paid",
  "totalAmount": 1249,
  "deliveryAddress": {
    "street": "Road 8, Jubilee Hills",
    "city": "Hyderabad",
    "pincode": "500033"
  },
  "orderItems": [
    { "name": "Paneer Tikka", "qty": 2, "price": 299 },
    { "name": "Biryani", "qty": 1, "price": 651 }
  ],
  "source": "Checkout"
}
```

## Frontend integration tip

Call the specific script URL from your backend (recommended) or frontend.

```js
await fetch(SCRIPT_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});
```

## Production notes

1. Keep `apiKey` secret, rotate periodically.
2. Prefer calling Apps Script from backend to avoid exposing secret in client.
3. Add retry logic for transient failures.
4. Log request IDs in your backend for traceability.
