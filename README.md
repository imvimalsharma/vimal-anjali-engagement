# Vimal & Anjali — Engagement Invitation

A mobile-first, interactive Engagement Ceremony invitation built with vanilla HTML, CSS, and JavaScript — ready for zero-config deployment on **GitHub Pages**.

## Event Details Included
- **Couple:** Vimal Sharma & Anjali Sharma
- **Event:** Engagement Ceremony
- **Date:** Sunday, 31st January 2027
- **Timings:** 11:00 AM – 4:00 PM IST (Lunch at 1:00 PM)
- **Venue:** Opal Grand Banquet and Lawn, Besides Grand Heritage Resort, R-4, near Delta - I Metro Station, Nawada, Greater Noida, Uttar Pradesh 201310 ([Google Maps](https://maps.app.goo.gl/YeSHrR515eTaLRpaA))

## Customize in `config.js`
Open `config.js` to adjust any text or photo without touching HTML/CSS:
- `couplePhoto`: Path to the couple portrait (`couple-cartoon.jpg`).
- `hostsLine`: Update to include parents' / families' names if desired.
- `schedule`: Edit timings or descriptions in the day itinerary.

## Deploy to GitHub Pages
1. Create a new repository on GitHub (e.g., `vimal-anjali-engagement`).
2. Push this folder's contents (including `couple-cartoon.jpg`) to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Add Vimal & Anjali engagement invite"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/vimal-anjali-engagement.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`, choose `main` and `/ (root)`, and click **Save**.
5. Your live mobile invite URL will be published at `https://<YOUR_USERNAME>.github.io/vimal-anjali-engagement/`.
