# Margalla Motors Car Showroom Website

Frontend car showroom website built with HTML5, CSS3 and JavaScript (AICT Lab project).

## Features
- Dark luxury home page: swipeable 3-car hero slider (arrows, dots, auto-play), services cards and featured cars
- Services, About Us (mission, vision) and Contact sections
- Inventory grid with brand pills, status tags (Reserved/Sold), images, prices, year, mileage and fuel
- Car details popup (engine, transmission, fuel, year, price)
- Search by name; filter by brand, category and max price; sorting
- Compare up to 3 cars side by side
- Contact page with info and a validated inquiry form
- Motion: page fade, hero road-line + mouse parallax, 3D card tilt with glare, staggered card entrance, image shimmer, spinning wheels on drawn cars, button ripple, animated price + power/torque/economy meters in the details pop-up (all switch off for visitors who prefer reduced motion)
- Responsive layout (desktop, tablet, mobile); black/white/red theme

## Run
Open `index.html` in a modern browser. No installation needed.

## Structure
```
index.html      home page (slider, featured cars)
inventory.html  search, filters, compare
services.html   services
about.html      about us
contact.html    showroom info and inquiry form
margalla-motors-standalone.html   whole site in one file (same navigation)
style.css       styling and responsive design
script.js       car data and behaviour for all pages
```

## 2026 stock (Pakistani specs)
All 12 cars are 2026 models with ex-factory prices and full specs. Added in this step: Suzuki Alto VXL AGS, Hyundai Tucson Hybrid, Hyundai Elantra Hybrid and Kia Picanto 1.0 AT (Kia Pakistan discontinued the Picanto in Aug 2026, so it is shown as final stock). Prices are ex-factory and change often: re-check on PakWheels / Gari.pk before submitting.

## Add real car photos
Four photos are still needed (see `images/PUT-CAR-PHOTOS-HERE.txt`): suzuki-alto-vxl.jpg, hyundai-tucson.jpg, hyundai-elantra.jpg, kia-picanto.jpg. In `script.js`, add `img:"images/civic.jpg"` to any car object and put the file in an `images/` folder.

## Out of scope
Payments, database, login, inventory management, online purchase, live chat.

## Git workflow
git init; git add .; git commit -m "Add car showroom website"; then create a GitHub repo, add the remote and push. Use branches per feature and merge into main.


## Smart Garage additions
- Smart car finder with budget, body type and fuel filters.
- Interactive 360-style visual preview (slider-based perspective effect; not a true multi-angle 360 photo viewer).
- Comparison table for up to four vehicles.
- Illustrative price trend chart (sample index, not verified historical market prices).
- Pakistan registration cost planning estimator (user-entered estimate rate).
- Local My Garage shortlist stored in the current browser.
- Margalla Motors Assistant for inventory questions and navigation help. The assistant uses built-in local responses and is not connected to a live AI model or external AI service.


## Upgrade notes
- Existing pages, inventory, filters, comparison tools, calculators, saved garage, and other existing features have been retained.
- Added a showroom-wide AI Car Expert widget (except Smart Garage, which keeps its existing assistant panel with upgraded answers).
- The assistant can answer detailed questions from the local `cars` inventory data, including specifications, features, prices, mileage, budget matches, body types, and comparisons.
- The assistant currently runs locally using the site's inventory data; it does not call a hosted large-language-model API. To enable open-ended generative AI, connect a secure backend and provider API key (never expose API keys in browser JavaScript).
- Improved dark/light theme styling and repaired footer layout/visibility and copyright year display.

## Additional Smart Garage tools (December 2026)
- Finance planner with editable principal, down payment, annual markup and term (illustrative reducing-balance estimate; not a bank offer).
- Monthly fuel-cost calculator.
- Ownership-cost and depreciation estimator.
- Recommendation quiz using the current showroom inventory.
- Test-drive request message prepared for WhatsApp (customer reviews and sends it; no server-side booking is created).
- General maintenance guidance for common vehicle symptoms (not a diagnostic service).
- A clear production-integration guide for accounts, admin permissions, cloud data, live AI, notifications, payment processing, true 360-degree media and AR.

## Production integration requirements
This remains a static HTML/CSS/JavaScript project. It does not create secure customer accounts, staff/admin authentication, a cloud database, live booking records, payment processing, verified price alerts, real-time chat, or a hosted AI service. Those functions require a backend, database, authentication/authorization, provider credentials and deployment configuration. The 360-style preview remains a slider-based visual effect until real multi-angle images or 3D assets are supplied. Do not use the prototype as a production system for sensitive customer or payment information.
