# Bahnhofscafé Meschede

Premium one-page website for the café / takeaway / Hermes PaketShop at Meschede station.

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Content sources

- Westfalenpost, 15.05.2026 — opening article (Ilka Trudewind)
- Sauerland.com — business listing and shopfront photo
- Client-supplied sign photo (`public/images/sign.jpg`) — hero image
- Too Good To Go — bakery surprise bag (4,2 ★, 12 € → 4 €)
- OpenStreetMap — map embed and coordinates

No phone number, email address, opening hours or prices were invented. The chalkboard
menu on the shopfront can change daily, so the site describes categories instead of
fixing prices.

## Before going live

1. Add a real **Impressum** and **Datenschutzerklärung** (German legal requirement). The
   current footer links are placeholders.
2. Confirm the licence for the press photo (`public/images/team-press.jpg`, © WP |
   Ilka Trudewind) and the Sauerland.com shopfront photo before commercial use.
3. Set the production domain in `index.html` (Open Graph image URL) and `public/robots.txt`.
4. Add the business phone number / email once available.
