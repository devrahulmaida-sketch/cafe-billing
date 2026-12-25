# Counter — Cafe Billing

A mobile-friendly cafe billing website built with plain HTML, CSS, and JavaScript. No installation, framework, or build step is required.

## Run locally

```bash
python3 -m http.server 3000
```

Open `http://localhost:3000` in a browser.

## What is included

- Touch-friendly product menu with search, categories, and quantity controls.
- Dine-in and takeaway orders with optional table, customer name, kitchen note, discount, and Cash/UPI/Card payment method.
- Confirm an order to create a numbered kitchen parchi and optionally open the print dialog automatically.
- Share the kitchen parchi or the customer bill as a PDF on WhatsApp straight from the confirmation screen, so the cafe can run without a printer. Android Chrome uses the Web Share API with the PDF file attached; other browsers download the PDF and open WhatsApp with a short message.
- Kitchen board: Preparing → Ready → Delivered. Sales are counted only when an order is delivered.
- Order history with date/status/search filters, order details, cancellation, and reprinting.
- Day closing with daily totals, payment breakdown, printable closing slip, and closed-day locking.
- Daily history and monthly reports, sales charts, top products, and CSV exports.
- Editable cafe details, menu items, prices, tax percentage, receipt footer, and 58mm/80mm printer width.
- Local browser persistence, JSON backup/restore, offline app-shell cache, and home-screen installation support.

## Printing from Android

1. In **Settings → Billing & printing**, select the roll installed in the printer (58 mm or 80 mm). Keep **Mobile: exact-size PDF use karein** on to use the PDF whenever a direct printer is not connected.
2. **Confirm order** creates a numbered kitchen slip. Close the auto-opened PDF if needed, then choose **Download parchi PDF** or **Download bill PDF** on the confirmation screen. To choose a different width for this print, use **Preview receipt layouts**.
3. Open the downloaded PDF, choose **Print**, select the actual thermal printer, and choose the matching paper width. Use **Actual size / 100%** with **Fit to page** off if those controls are available. A correctly sized PDF cannot force the print service to offer a 58 mm or 80 mm paper setting. If only A4 is offered, check the printer's Android print service and model-specific settings. Do not use the Arena page's own Print command.

**Direct printing:** The app shows a route only if the current browser exposes and allows its API. This does not confirm printer compatibility. Bluetooth serial requires a compatible RFCOMM printer; BLE and USB are separate routes. Direct printing requires HTTPS or localhost. Device policy and embedded previews can limit access. A physical test print is the check that matters.

## Hindi / Devanagari text

Receipts with Hindi item names or Hindi kitchen notes stay on the same thermal width, but they are drawn with the phone's own text shaping and embedded as a single high-resolution page image, so matras and conjuncts come out correct. English-only receipts still use the small vector-text PDF. Direct ESC/POS printing on a thermal printer is Latin-only, so Hindi receipts use the PDF route.

## Important data note

This first version saves data in the current browser on the current device using `localStorage`. It does **not** sync between phones or computers. At day close, tap **Download JSON backup** and check your Downloads. The same backup is available in **Settings → Data & backup**. Keep a copy outside the browser. CSVs are for reporting only. Clearing browser/site data can remove the local records. Restore replaces existing data; confirm the preview counts and back up the destination first if it already contains records.

Monthly and daily reports use the business date on which an order was created. Delivered orders count toward that day's sales. Active and cancelled orders are excluded from sales.

## Deployment handoff

- Serve the files in this folder together at the chosen HTTPS address. No build or server-side code is required. Keep the file paths relative as supplied. Do not publish a real menu or orders as project files.
- The new hostname has separate, initially empty browser storage. If there are existing cafe records, download the JSON at the current address first. At the new address, use **Settings → Data & backup → Restore backup** and verify menu, orders and closed-day totals before using it for live orders. Do not clear the old site's data just to update the app.
- In a separate test browser/session, check New order, a numbered kitchen PDF, the end-of-day JSON download and restore. On the actual Android phone and thermal printer, verify the chosen roll width and inspect the paper result before calling physical printing fixed.
