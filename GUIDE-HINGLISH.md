# Counter Cafe Billing — Chhota Guide

## Pehli baar setup

1. **Settings → Cafe details** mein cafe ka naam, address aur phone number likhein.
2. **Menu items** mein apne products aur price set karein. Sample menu edit ya delete kar sakte hain.
3. **Settings → Billing & printing** mein 58mm ya 80mm printer chunen. Printer ka test bhi de sakte hain.

## Order lena

1. **New order** par product ke `+` button ko tap karein.
2. Dine-in/Takeaway, table number, customer name, note aur discount chaahein to add karein.
3. Payment method chunen aur **Confirm order** dabayein.
4. Order number ke saath kitchen parchi banegi. Auto-print on hai to print ka chuna hua tareeka shuru hoga. Android par direct printer connect nahi hai to aam taur par PDF khulegi.

## Printer nahi hai? WhatsApp par bhejein

1. **Confirm order** ke baad screen par **Share parchi** aur **Share bill** ke button aate hain.
2. **Share parchi** dabayein → Android ka share menu khulega → **WhatsApp** chunein → PDF file apne aap attach ho jayegi. Kitchen walon ko bhej dein.
3. **Share bill** se wahi cheez customer ke liye - bill PDF WhatsApp par.
4. Agar phone ka browser file share support nahi karta, to PDF pehle **Downloads** folder me save hoti hai aur WhatsApp khulta hai. Wahan chat chunein aur PDF ko **attach (📎)** karke bhej dein.
5. Hindi item naam aur Hindi note PDF me theek print hote hain (Hindi matra/conjunct sahi aate hain).
6. Print wale button pehle ki tarah waise hi hain - printer aane par wahi use karein.

## Kitchen aur delivery

- **Kitchen orders** mein naya order **Preparing** dikhega.
- Khana ban jaaye to **Mark ready** dabayein.
- Customer ko order dene ke baad **Delivered** dabayein.
- Delivered order hi sales mein count hoga. Active aur cancelled orders sales mein nahi aayenge.

## Din ka hisaab

1. **Sales & reports → Today** kholein.
2. Saare active orders delivered ya cancelled karein.
3. **Close day & see total** dabayein.
4. Total, order count aur payment breakdown check karke **Close day & save total** karein.
5. **Print closing slip** se aaj ka summary nikal sakte hain.

## Purana aur mahine ka hisaab

- **Daily history** se kisi bhi din ka summary, orders aur closing slip dobara dekh/print kar sakte hain.
- **Monthly report** mein month chun kar total sales, daily chart, payment breakdown aur top products dekh sakte hain.
- Reports aur history ko **CSV** mein download bhi kar sakte hain.

## Zaroori baatein

- Data isi phone/browser mein save hota hai. Doosre device par apne aap sync nahi hota.
- Din close karne ke baad **Download JSON backup** dabayein aur Downloads mein file check karein. Ye option **Settings → Data & backup** mein bhi hai. CSV se data restore nahi hota. Naye website address par data khali hoga. Purane address se JSON download karein, phir naye address par **Restore backup** se load karke menu, orders aur totals check karein. Restore wahan ka purana data replace karega.
- Printer browser ke print dialog mein select hota hai. Installed thermal printer ya “Save as PDF” use kar sakte hain.

## Parchi aur bill ka layout check karna

- **Settings → Billing & printing** mein 58mm ya 80mm paper chunen.
- **Preview kitchen parchi** aur **Preview customer bill** se exact layout dekh sakte hain. Preview mein bhi 58/80mm switch kar sakte hain.
- Printed text chhota lage to **Receipt text size → Large** karein. Printer ₹ ko sahi na print kare to **“Rs.” instead of “₹”** on karein.
- Print dialog mein **Scale: 100%**, **Margins: None**, aur **Headers and footers: Off** rakhein. Apne thermal printer ka paper size bhi select karein.

## A4 ke bina seedha thermal print

- **Settings → Direct thermal printer** mein **USB / Bluetooth serial**, **USB printer**, ya **BLE printer** connect karein.
- Phone par Bluetooth printer ko pehle system Bluetooth settings se pair karein. Supported Chrome/Edge mein connect hone ke baad print buttons seedha thermal printer par bhejenge; A4 dialog nahi khulega.
- Direct printer available na ho to order confirmation se **Download parchi PDF** dabayein. PDF kholkar actual thermal printer aur uska 58 ya 80 mm roll chunein; agar option ho to **Actual size / 100%** rakhein aur **Fit to page** band karein. Sirf A4 dikhe to printer ki Android print service ki setting check karein.
- Receipt preview mein **Open PDF** aur **Download PDF** ke option bhi hain. Ye files A4 size mein nahi banti.
- Mobile PDF default chahiye to **Settings → Billing & printing → Mobile: exact-size PDF use karein** on rakhein.
- Android par Chrome menu se **Add to Home screen / Install app** kar sakte hain.
