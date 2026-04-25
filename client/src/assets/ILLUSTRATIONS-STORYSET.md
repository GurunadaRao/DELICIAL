# Storyset Illustration Sources

The app renders Storyset illustrations via local files under `client/public`.

Current mapped entries:

- `orderSuccess` -> local: `client/src/assets/DELIVERY.svg`
  - source page: https://storyset.com/illustration/delivery/cuate

- `error404` -> local: `/Lunch time-amico.svg`
  - source page: https://storyset.com/illustration/location-review/cuate

- `reservationFlow` -> local: `/Lunch time-amico.svg`
  - source page: https://storyset.com/illustration/coffee-shop/amico

## How to replace with exact Storyset assets

1. Open each source page and click **Download SVG**.
2. Save files into `client/public/illustrations/`.
3. Update `client/src/data/storysetIllustrations.js` with new local paths.
4. Keep attribution according to Storyset/Freepik license terms.
