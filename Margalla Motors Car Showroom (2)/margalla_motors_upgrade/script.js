// Car data: replace prices, mileage and specs with your real stock details.
// Real photos: save a JPG in the images/ folder named like the car, e.g. images/honda-civic-rs.jpg (or set img:"..." on a car). Optional status:"Reserved" or "Sold".
const cars = [
 {
  "id": 1,
  "name": "Toyota Corolla Altis",
  "variant": "Altis Grande X CVT-i 1.8",
  "brand": "Toyota",
  "cat": "Sedan",
  "year": 2026,
  "km": "New",
  "price": 7749000,
  "engine": "1.8L (1798cc) 16-Valve DOHC Dual VVT-i",
  "power": "138 HP @ 6,400 rpm",
  "torque": "173 Nm @ 4,000 rpm",
  "trans": "7-Speed Sport CVT Sequential Shiftmatic",
  "fuel": "Petrol",
  "mileage": "12 \u2013 14 km/l",
  "dimensions": "4620 \u00d7 1775 \u00d7 1475 mm (Wheelbase: 2700 mm)",
  "tank": "55 Liters",
  "boot": "470 Liters",
  "seating": "5 Persons",
  "features": "9\" Capacitive Touchscreen (Wireless Apple CarPlay & Android Auto), Sunroof, Paddle Shifters, Cruise Control, Front & Rear Parking Sensors, Auto-Folding Mirrors, Rain-Sensing Wipers, Vehicle Stability Control (VSC), ABS + EBD + BA",
  "color": "#a8aeb5",
  "img": "images/toyota-corolla-altis.jpg",
  "featured": 1
 },
 {
  "id": 2,
  "name": "Toyota Fortuner",
  "variant": "Fortuner GR-S / Legender 2.8L 4x4",
  "brand": "Toyota",
  "cat": "SUV",
  "year": 2026,
  "km": "New",
  "price": 20499000,
  "engine": "2.8L (2755cc) 1GD-FTV 4-Cyl Turbo Diesel",
  "power": "201 HP @ 3,000\u20133,400 rpm",
  "torque": "500 Nm @ 1,600\u20132,800 rpm",
  "trans": "6-Speed Sequential Automatic with Paddle Shifters",
  "fuel": "Diesel",
  "mileage": "8 \u2013 11 km/l",
  "dimensions": "4795 \u00d7 1855 \u00d7 1835 mm (Ground Clearance: 279 mm)",
  "tank": "80 Liters",
  "boot": "296 Liters (7-Seater)",
  "seating": "7 Persons",
  "features": "4x4 Drive with A-TRC, HAC, DAC & LSD, 8.95\" HD Display (Apple CarPlay & Android Auto), 8-Way Power Front Seats, Power Back-Door with Memory, Dual-Zone Auto Climate Control, Bi-Beam LED Headlamps, 18\" Alloy Wheels, Vehicle Stability Control",
  "color": "#1d1d1f",
  "img": "images/toyota-fortuner.jpg"
 },
 {
  "id": 3,
  "name": "Honda Civic RS",
  "variant": "Civic RS 1.5L VTEC Turbo",
  "brand": "Honda",
  "cat": "Sedan",
  "year": 2026,
  "km": "New",
  "price": 10100000,
  "engine": "1.5L (1498cc) 4-Cyl DOHC VTEC Single-Turbo",
  "power": "176 HP @ 6,000 rpm",
  "torque": "220 Nm @ 5,500 rpm",
  "trans": "7-Speed CVT with Paddle Shifters (ECON/Normal/Sport)",
  "fuel": "Petrol",
  "mileage": "11 \u2013 14 km/l",
  "dimensions": "4695 \u00d7 1802 \u00d7 1432 mm (Wheelbase: 2735 mm)",
  "tank": "47 Liters",
  "boot": "409 Liters",
  "seating": "5 Persons",
  "features": "Honda Sensing ADAS (Adaptive Cruise Control, Lane Keep Assist, Collision Mitigation Braking), 9\" Android Touchscreen (Wireless Apple CarPlay), Wireless Charger, Smart Card Key, Dual-Zone Auto A/C, Rain-Sensing Wipers, 17\" Matte Black Alloys",
  "color": "#26466d",
  "img": "images/honda-civic-rs.jpg",
  "status": "Reserved",
  "featured": 1
 },
 {
  "id": 4,
  "name": "Honda City",
  "brand": "Honda",
  "cat": "Sedan",
  "year": 2026,
  "km": "New",
  "price": 6149000,
  "engine": "1.5L (1497cc) SOHC i-VTEC 16-Valve",
  "trans": "CVT Automatic",
  "fuel": "Petrol",
  "color": "#f0f0f0",
  "variant": "City 1.5L Aspire S CVT",
  "power": "118 HP @ 6,600 rpm",
  "torque": "145 Nm @ 4,600 rpm",
  "mileage": "14 \u2013 16 km/l",
  "dimensions": "4441 \u00d7 1694 \u00d7 1498 mm",
  "tank": "40 Liters",
  "boot": "510 Liters",
  "seating": "5 Persons",
  "features": "LED Headlamps, Fog Lamps & Rear Lights, Leather-Wrapped Steering, Trunk Spoiler with LED Stop Lamp, Dark-Finish Alloy Wheels, ABS + EBD, 2 Airbags",
  "img": "images/honda-city.jpg"
 },
{
   "id": 5,
   "name": "Suzuki Alto VXL AGS",
   "variant": "Alto VXL AGS Upgraded 0.66L (8th Gen)",
   "brand": "Suzuki",
   "cat": "Hatchback",
   "year": 2026,
   "km": "New",
   "price": 3326446,
   "engine": "0.66L (658cc) R06A 3-Cyl DOHC 12-Valve MPI",
   "power": "39 HP @ 6,500 rpm",
   "torque": "56 Nm @ 4,000 rpm",
   "trans": "5-Speed AGS (Auto Gear Shift)",
   "fuel": "Petrol",
   "mileage": "18 \u2013 20 km/l",
   "dimensions": "3395 \u00d7 1475 \u00d7 1490 mm (Wheelbase: 2460 mm | Clearance: 170 mm)",
   "tank": "27 Liters",
   "boot": "125 Liters (446 L seats folded)",
   "seating": "4 Persons",
   "features": "Touchscreen Infotainment, 2 Airbags, ABS + EBD, Hill Start Assist, Keyless Entry, Electric Retractable Mirrors, Power Windows & Central Locking, Immobilizer, Rear Spoiler, 145/80 R13 Tyres, Colors: Pearl Black, Silky Silver, Solid White, Mineral Grey",
   "color": "#c9ccd0",
   "img": "images/suzuki-alto-vxl.jpg"
 },
 {
  "id": 6,
  "name": "Suzuki Swift GLX CVT",
  "variant": "Swift GLX CVT Two-Tone",
  "brand": "Suzuki",
  "cat": "Hatchback",
  "year": 2026,
  "km": "New",
  "price": 4766190,
  "engine": "1.2L (1197cc) 4-Cyl DOHC 16-Valve VVT",
  "power": "82 HP @ 6,000 rpm",
  "torque": "113 Nm @ 4,200 rpm",
  "trans": "7-Speed CVT with Sports Mode",
  "fuel": "Petrol",
  "mileage": "14 \u2013 17 km/l",
  "dimensions": "3845 \u00d7 1735 \u00d7 1520 mm (Ground Clearance: 160 mm)",
  "tank": "37 Liters",
  "boot": "265 Liters",
  "seating": "5 Persons",
  "features": "6 SRS Airbags, Electronic Stability Program (ESP), Hill Hold Control, ABS + EBD, 9\" Smart Infotainment Display, Cruise Control, Automatic Climate Control, Push Start & Smart Keyless Entry, LED Projector Headlamps with DRLs, Rear Camera & Parking Sensors, 16\" Polished Alloy Wheels",
  "color": "#c0c2c4",
  "img": "images/suzuki-swift.jpg",
  "featured": 1
 },
{
   "id": 7,
   "name": "Hyundai Tucson Hybrid",
   "variant": "Tucson 1.6T Hybrid Signature AWD",
   "brand": "Hyundai",
   "cat": "SUV",
   "year": 2026,
   "km": "New",
   "price": 13300000,
   "engine": "1.6L (1590cc) Turbo GDI Hybrid with Electric Motor",
   "power": "230 HP (combined system)",
   "torque": "350 Nm (combined system)",
   "trans": "6-Speed Automatic (HTRAC AWD)",
   "fuel": "Petrol Hybrid",
   "mileage": "16 \u2013 17 km/l",
   "dimensions": "4640 \u00d7 1865 \u00d7 1665 mm (Clearance: 181 mm)",
   "tank": "52 Liters",
   "seating": "5 Persons",
   "features": "360\u00b0 Surround Camera, Fingerprint Recognition, Memory Driver Seat, Powered Smart Tailgate, 235/60 R18 Tyres, Hybrid AWD, Top Speed approx. 220 km/h",
   "color": "#1f3a5f",
   "img": "images/hyundai-tucson.jpg",
   "featured": 1
 },
{
   "id": 8,
   "name": "Hyundai Elantra Hybrid",
   "variant": "Elantra 1.6L Hybrid (7th Gen, CN7)",
   "brand": "Hyundai",
   "cat": "Sedan",
   "year": 2026,
   "km": "New",
   "price": 10761000,
   "engine": "1.6L (1580cc) Smartstream GDI Atkinson Hybrid + 32 kW Electric Motor",
   "power": "139 HP (combined @ 5,700 rpm)",
   "torque": "264 Nm (combined)",
   "trans": "6-Speed EcoShift Dual Clutch (DCT)",
   "fuel": "Petrol Hybrid",
   "mileage": "19 \u2013 23 km/l",
   "dimensions": "4710 \u00d7 1825 \u00d7 1430 mm (Wheelbase: 2720 mm | Clearance: 150 mm)",
   "tank": "42 Liters",
   "boot": "402 Liters",
   "seating": "5 Persons",
   "features": "1.32 kWh Li-ion Polymer Hybrid Battery, Reverse Camera with Dynamic Guidelines, Parking Sensors, ABS, 2 Airbags, DRLs, 205/55 R16 Tyres, 4-Year / 100,000 km Warranty",
   "color": "#c8102e",
   "img": "images/hyundai-elantra.jpg",
   "featured": 1
 },
 {
  "id": 9,
  "name": "Kia Sportage L Alpha",
  "variant": "Sportage L Alpha 2.0L FWD",
  "brand": "Kia",
  "cat": "SUV",
  "year": 2026,
  "km": "New",
  "price": 8899000,
  "engine": "2.0L (1999cc) SmartStream G2.0 DOHC MPI",
  "power": "154 HP @ 6,200 rpm",
  "torque": "192 Nm @ 4,500 rpm",
  "trans": "6-Speed Automatic (Eco, Normal, Sport, Smart)",
  "fuel": "Petrol",
  "mileage": "10 \u2013 12 km/l",
  "dimensions": "4660 \u00d7 1865 \u00d7 1665 mm (Wheelbase: 2755 mm | Clearance: 181 mm)",
  "tank": "54 Liters",
  "boot": "586 Liters (1,872 L folded)",
  "seating": "5 Persons",
  "features": "Boomerang LED DRLs & Star-Map Grille, 8\" Touchscreen (Apple CarPlay & Android Auto), Dual-Zone Auto Climate Control with Rear AC Vents, Electronic Parking Brake with Auto-Hold, Smart Key & Push Start, ABS + ESC + Hill-Start Assist, Rear View Camera, 17\" Alloy Wheels",
  "color": "#f0f0f0",
  "img": "images/kia-sportage.jpg",
  "featured": 1
 },
{
   "id": 10,
   "name": "Kia Picanto",
   "variant": "Picanto 1.0 AT",
   "brand": "Kia",
   "cat": "Hatchback",
   "year": 2026,
   "km": "New",
   "price": 4090000,
   "engine": "1.0L (998cc) 3-Cyl MPI",
   "power": "68 HP @ 6,200 rpm",
   "torque": "94 Nm @ 3,500 rpm",
   "trans": "4-Speed Automatic",
   "fuel": "Petrol",
   "mileage": "12 \u2013 15 km/l",
   "dimensions": "3595 \u00d7 1595 \u00d7 1490 mm (Clearance: 152 mm)",
   "tank": "35 Liters",
   "boot": "200 Liters",
   "seating": "5 Persons",
   "features": "Final remaining stock: Kia Pakistan ended Picanto sales in August 2026. Compact 5-seater city car with automatic transmission and 14-inch spare wheel",
   "color": "#e8b80f",
   "img": "images/kia-picanto.jpg"
 },
 {
  "id": 11,
  "name": "BMW 3 Series",
  "brand": "BMW",
  "cat": "Sedan",
  "year": 2026,
  "km": "New",
  "price": 25000000,
  "engine": "2.0L (1998cc) TwinPower Turbo 4-Cyl",
  "trans": "8-Speed Automatic",
  "fuel": "Petrol",
  "color": "#f0f0f0",
  "variant": "330i 2.0L Turbo",
  "power": "255 HP",
  "torque": "400 Nm",
  "mileage": "Approx. 13 km/l",
  "dimensions": "4713 \u00d7 1827 \u00d7 1440 mm",
  "tank": "59 Liters",
  "boot": "480 Liters",
  "seating": "5 Persons",
  "features": "Rear-Wheel Drive, 0\u2013100 km/h in about 5.8 s, Lane Departure Warning, Keyless Entry, Stability Control, 6 Airbags",
  "img": "images/bmw-3-series.jpg"
 },
 {
  "id": 12,
  "name": "Mercedes-Benz C200",
  "variant": "C200 Avantgarde / AMG Line (W206)",
  "brand": "Mercedes",
  "cat": "Sedan",
  "year": 2026,
  "km": "New",
  "price": 24800000,
  "engine": "1.5L (1496cc) 4-Cyl Turbo Mild Hybrid (EQ Boost)",
  "power": "204 HP @ 6,100 rpm (+20 HP EQ Boost)",
  "torque": "300 Nm @ 1,800\u20134,000 rpm",
  "trans": "9G-TRONIC 9-Speed Automatic with Paddle Shifters",
  "fuel": "Petrol Hybrid",
  "mileage": "14 \u2013 18 km/l",
  "dimensions": "4751 \u00d7 1820 \u00d7 1437 mm (Wheelbase: 2865 mm)",
  "tank": "66 Liters",
  "boot": "480 Liters",
  "seating": "5 Persons",
  "features": "11.9\" Portrait MBUX OLED Touchscreen & 12.3\" Digital Cluster, 9 Airbags, Active Brake Assist & Blind Spot Assist, 360\u00b0 Surround View Camera, Active Parking Assist, Wireless Apple CarPlay & Android Auto, 64-Color Ambient Lighting, Memory Power Front Seats, Keyless-Go",
  "color": "#1a1a1d",
  "img": "images/mercedes-benz-c200.jpg"
 }
];
const services = [["&#128663;","Vehicle Sales","Premium new and pre-owned vehicles."],["&#128178;","Financing Solutions","Flexible plans tailored to your budget."],["&#128295;","Service & Maintenance","Expert care and genuine parts."],["&#128737;","Extended Warranty","Drive worry-free with extra cover."],["&#129309;","Trade-In Value","Get the best value for your car."],["&#128681;","Roadside Assistance","24/7 support when you need it."]];
const IMG = window.IMG || {}, imgSrc = p => IMG[p] || p;
const $ = s => document.querySelector(s);
const fmt = p => "PKR " + (p / 1e6).toFixed(2).replace(/\.00$/, ".0") + "M";
let cmp = new Set(), brand = "";

// Location of each car. Set city on each car in script.js (e.g. city:"Lahore"); default is Islamabad.
cars.forEach(c => { if (!c.city) c.city = "Islamabad"; });
const URLP = new URLSearchParams(location.search);
const urlMin = +URLP.get("min") || 0, urlCity = URLP.get("city") || "", urlBrand = URLP.get("brand") || "";
const urlCat = URLP.get("cat") || "", urlMaxParam = +URLP.get("max") || 0;

// Saved cars (heart icon), kept in this browser only
let favs = new Set();
try { favs = new Set(JSON.parse(localStorage.getItem("mm_favs") || "[]")); } catch (e) { favs = new Set(); }
let savedOnly = false;
function saveFavs() { try { localStorage.setItem("mm_favs", JSON.stringify([...favs])); } catch (e) {} updateSavedCount(); }
function updateSavedCount() { document.querySelectorAll("#savedN").forEach(n => n.textContent = favs.size); }
function toggleFav(id) {
  favs.has(id) ? favs.delete(id) : favs.add(id);
  saveFavs();
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(b => {
    const on = favs.has(id);
    b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.title = on ? "Remove from saved" : "Save car";
    b.innerHTML = on ? "&#9829;" : "&#9825;";
  });
  if (savedOnly && $("#grid")) render();
}

function carSVG(c) {
  const body = {Sedan:"M18 98 L48 74 Q64 54 108 52 L190 52 Q228 54 246 76 L280 84 Q290 88 290 100 L290 112 L18 112Z",
    SUV:"M18 98 L40 60 Q50 44 90 44 L215 44 Q240 46 252 70 L282 82 Q290 86 290 100 L290 112 L18 112Z",
    Hatchback:"M18 100 L44 72 Q60 52 100 50 L200 50 Q236 52 250 80 L284 88 Q292 92 292 102 L292 112 L18 112Z"}[c.cat];
  return `<svg viewBox="0 0 310 140" role="img" aria-label="${c.name}"><ellipse cx="155" cy="128" rx="140" ry="7" fill="#0006"/><path d="${body}" fill="${c.color}" stroke="#ffffff73" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M70 76 L92 58 L140 58 L140 76Z M148 58 L195 58 Q214 60 224 76 L148 76Z" fill="#9aa4ad" opacity=".35"/><rect x="18" y="92" width="14" height="4" fill="#e11d1d"/>
  <g class="wh" style="transform-origin:72px 112px"><circle cx="72" cy="112" r="21" fill="#0c0c0c" stroke="#555" stroke-width="3"/><circle cx="72" cy="112" r="8" fill="#777"/><path d="M72 93V131M53 112H91M59 99L85 125M85 99L59 125" stroke="#888" stroke-width="2.2" stroke-linecap="round"/></g>
  <g class="wh" style="transform-origin:240px 112px"><circle cx="240" cy="112" r="21" fill="#0c0c0c" stroke="#555" stroke-width="3"/><circle cx="240" cy="112" r="8" fill="#777"/><path d="M240 93V131M221 112H259M227 99L253 125M253 99L227 125" stroke="#888" stroke-width="2.2" stroke-linecap="round"/></g><path class="beam" d="M290 96 L310 88 L310 112 L290 104Z" fill="#fff6c8" opacity=".0"/></svg>`;
}

const slug = c => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
const media = (c, over) => `<div class="media" ${over ? `data-det="${c.id}"` : ""}>${c.status ? `<span class="tag ${c.status == "Sold" ? "sold" : "res"}">${c.status.toUpperCase()}</span>` : ""}${carSVG(c)}<img src="${imgSrc(c.img || "images/" + slug(c) + ".jpg")}" alt="${c.name}" loading="lazy" onerror="this.remove()">${over ? `<div class="over"><span>View details &rarr;</span></div>` : ""}</div>`;
function card(c, withCmp = true) {
  const on = favs.has(c.id);
  return `<article class="card ${c.status == "Sold" ? "is-sold" : ""}">${media(c, 1)}<button class="fav ${on ? "on" : ""}" data-fav="${c.id}" aria-pressed="${on}" title="${on ? "Remove from saved" : "Save car"}" aria-label="Save car">${on ? "&#9829;" : "&#9825;"}</button><div class="cb"><div class="top"><h3>${c.name}</h3><span class="price">${fmt(c.price)}</span></div>
  ${c.variant ? `<p class="muted" style="font-size:.76rem;margin:3px 0 0">${c.variant}</p>` : ""}
  <div class="specs"><span>&#128197; ${c.year}</span><span>&#128739; ${c.km}</span><span>&#9981; ${c.fuel}</span>${c.power ? `<span>&#9889; ${c.power.split("@")[0].trim()}</span>` : ""}</div>
  ${withCmp ? `<label class="cmp"><input type="checkbox" data-cmp="${c.id}" ${cmp.has(c.id) ? "checked" : ""}> Compare</label>` : ""}</div></article>`;
}
function render() {
  const q = $("#q").value.trim().toLowerCase(), k = $("#cat").value, m = +$("#max").value, s = $("#sort").value;
  $("#maxLabel").textContent = fmt(m);
  const list = cars.filter(c => (c.name.toLowerCase().includes(q) || (c.variant && c.variant.toLowerCase().includes(q))) && (!brand || c.brand === brand) && (!k || c.cat === k) && c.price <= m && c.price >= urlMin && (!urlCity || c.city === urlCity) && (!savedOnly || favs.has(c.id)))
    .sort((x, y) => s === "low" ? x.price - y.price : s === "high" ? y.price - x.price : s === "new" ? y.year - x.year : x.brand.localeCompare(y.brand) || x.price - y.price);
  $("#grid").innerHTML = list.map(c => card(c)).join("");
  $("#count").textContent = list.length + " car(s) found";
  $("#empty").hidden = list.length > 0;
  document.querySelectorAll(".pill").forEach(p => p.classList.toggle("on", p.dataset.b === brand));
}
function openModal(h) { $("#mbody").innerHTML = h; $("#modal").hidden = false; }
function closeModal() { $("#modal").hidden = true; }
function details(id) {
  const c = cars.find(x => x.id === id);
  const extraRows = [
    c.variant ? `<tr><th>Variant / Trim</th><td>${c.variant}</td></tr>` : "",
    c.power ? `<tr><th>Max Power</th><td>${c.power}</td></tr>` : "",
    c.torque ? `<tr><th>Max Torque</th><td>${c.torque}</td></tr>` : "",
    c.mileage ? `<tr><th>Fuel Economy</th><td>${c.mileage}</td></tr>` : "",
    c.dimensions ? `<tr><th>Dimensions (L×W×H)</th><td>${c.dimensions}</td></tr>` : "",
    c.tank ? `<tr><th>Fuel Tank Capacity</th><td>${c.tank}</td></tr>` : "",
    c.boot ? `<tr><th>Boot / Cargo Space</th><td>${c.boot}</td></tr>` : "",
    c.seating ? `<tr><th>Seating Capacity</th><td>${c.seating}</td></tr>` : "",
    c.features ? `<tr><th>Key Features &amp; Safety</th><td style="line-height:1.5">${c.features}</td></tr>` : ""
  ].join("");
  openModal(`${media(c)}<h2 class="serif" style="margin-bottom:4px">${c.name}</h2><p class="price" style="margin-bottom:8px">${fmt(c.price)}</p>
  <table><tr><th>Brand</th><td>${c.brand}</td></tr>${c.variant ? `<tr><th>Variant</th><td>${c.variant}</td></tr>` : ""}<tr><th>Category</th><td>${c.cat}</td></tr><tr><th>Model Year</th><td>${c.year}</td></tr><tr><th>Mileage</th><td>${c.km}</td></tr>
  <tr><th>Engine</th><td>${c.engine}</td></tr>${c.power ? `<tr><th>Horsepower</th><td>${c.power}</td></tr>` : ""}${c.torque ? `<tr><th>Torque</th><td>${c.torque}</td></tr>` : ""}<tr><th>Transmission</th><td>${c.trans}</td></tr><tr><th>Fuel Type</th><td>${c.fuel}</td></tr>
  ${c.mileage ? `<tr><th>Fuel Average</th><td>${c.mileage}</td></tr>` : ""}${c.dimensions ? `<tr><th>Dimensions</th><td>${c.dimensions}</td></tr>` : ""}${c.tank ? `<tr><th>Fuel Tank</th><td>${c.tank}</td></tr>` : ""}${c.boot ? `<tr><th>Boot Capacity</th><td>${c.boot}</td></tr>` : ""}${c.seating ? `<tr><th>Seating</th><td>${c.seating}</td></tr>` : ""}${c.features ? `<tr><th>Key Features</th><td style="line-height:1.5">${c.features}</td></tr>` : ""}
  <tr><th>Ex-Factory Price</th><td>PKR ${c.price.toLocaleString()}</td></tr></table>
  <a href="contact.html?car=${encodeURIComponent(c.name + " (" + c.year + ")")}" class="btn">Inquire About This Car</a>`);
}
function askAbout(n) { $("#fm").value = "Hello, I am interested in the " + n + ". Please share more details."; }
function updateBar() { $("#cmpBar").hidden = !cmp.size; $("#cmpTxt").textContent = cmp.size + " selected (max 3)"; $("#cmpGo").disabled = cmp.size < 2; }
function compare() {
  const l = [...cmp].map(id => cars.find(c => c.id === id));
  const num = v => { const m = String(v || "").replace(/,/g, "").match(/\d+(\.\d+)?/); return m ? parseFloat(m[0]) : null; };
  // "Best" rules: which column wins each numeric row
  const best = {
    price:   { pick: "min", get: c => c.price, label: "Lowest price" },
    power:   { pick: "max", get: c => num(c.power), label: "Most power" },
    mileage: { pick: "max", get: c => num(c.mileage), label: "Best fuel economy" },
    boot:    { pick: "max", get: c => num(c.boot), label: "Largest boot" },
    seating: { pick: "max", get: c => num(c.seating), label: "Most seats" }
  };
  const winners = {};
  Object.keys(best).forEach(k => {
    const vals = l.map(best[k].get).filter(v => v != null);
    if (vals.length < 2) return;
    const target = best[k].pick === "min" ? Math.min(...vals) : Math.max(...vals);
    const ties = l.filter(c => best[k].get(c) === target);
    if (ties.length < l.length) winners[k] = new Set(ties.map(c => c.id));   // no highlight if all tie
  });
  const cell = (c, key, html) => `<td class="${winners[key] && winners[key].has(c.id) ? "win" : ""}">${html}</td>`;
  const rows = [
    ["Brand","brand"], ["Variant","variant"], ["Category","cat"], ["Model Year","year"], ["Mileage","km"],
    ["Engine","engine"], ["Power","power"], ["Torque","torque"], ["Transmission","trans"], ["Fuel Type","fuel"],
    ["Fuel Average","mileage"], ["Dimensions","dimensions"], ["Fuel Tank","tank"], ["Boot Space","boot"],
    ["Seating","seating"], ["Key Features","features"]
  ];
  const keyFor = { power: "power", mileage: "mileage", boot: "boot", seating: "seating" };
  const legend = Object.keys(winners).map(k => `<span class="win-tag">${best[k].label}</span>`).join("");
  openModal(`<h2 class="serif">Compare Cars</h2>${legend ? `<p class="win-legend">Highlighted: ${legend}</p>` : ""}
  <div class="scroll"><table class="cmp-table"><tr><th></th>${l.map(c => `<td><b>${c.name}</b>${c.status ? ` <span class="tag ${c.status == "Sold" ? "sold" : "res"}">${c.status.toUpperCase()}</span>` : ""}</td>`).join("")}</tr>
  <tr><th>Price</th>${l.map(c => cell(c, "price", `<span class="price">${fmt(c.price)}</span>`)).join("")}</tr>
  ${rows.map(r => `<tr><th>${r[0]}</th>${l.map(c => cell(c, keyFor[r[1]] || "", c[r[1]] || "&mdash;")).join("")}</tr>`).join("")}</table></div>
  <p style="margin-top:16px"><a href="inventory.html" class="btn dark">Back to Inventory</a> <a href="contact.html?car=${encodeURIComponent(l.map(c => c.name).join(" vs "))}" class="btn">Inquire About These Cars</a></p>`);
}

document.addEventListener("click", e => {
  const fv = e.target.closest("[data-fav]"); if (fv) { toggleFav(+fv.dataset.fav); return; }
  const d = e.target.closest("[data-det]"); if (d) details(+d.dataset.det);
  const p = e.target.closest(".pill"); if (p) { brand = p.dataset.b; render(); }
  if (e.target.id === "modal") closeModal();
});
document.addEventListener("change", e => {
  const id = e.target.dataset.cmp; if (!id) return;
  if (e.target.checked) { if (cmp.size >= 3) { e.target.checked = false; alert("You can compare up to 3 cars."); return; } cmp.add(+id); } else cmp.delete(+id);
  updateBar();
});
if ($("#modal")) $("#close").onclick = closeModal;
document.addEventListener("keydown", e => e.key === "Escape" && $("#modal") && closeModal());
// Inventory page
if ($("#grid")) {
  $("#cmpGo").onclick = compare;
  $("#cmpClear").onclick = () => { cmp.clear(); updateBar(); render(); };
  ["q", "cat", "sort", "max"].forEach(i => $("#" + i).addEventListener("input", render));
  $("#reset").onclick = () => { $("#q").value = ""; $("#cat").value = ""; $("#sort").value = "brand"; $("#max").value = $("#max").max; brand = ""; render(); };
  $("#pills").innerHTML = ["All", ...[...new Set(cars.map(c => c.brand))].sort()].map(b => `<button class="pill" data-b="${b == "All" ? "" : b}">${b}</button>`).join("");
  $("#savedOnly").addEventListener("change", e => { savedOnly = e.target.checked; render(); });
  updateSavedCount();
  // Apply links from the Browse page (?city=, ?min=, ?max=, ?brand=, ?cat=)
  if (URLP.get("q")) $("#q").value = URLP.get("q");
  if (urlBrand) brand = urlBrand;
  if (urlCat) $("#cat").value = urlCat;
  if (urlMaxParam) $("#max").value = Math.min(urlMaxParam, 30000000);
  if (urlMin || urlCity || urlBrand || urlCat || urlMaxParam) $("#filterNote").hidden = false;
  $("#filterNote").innerHTML = `Showing ${[urlCity || "all cities", urlMin || urlMaxParam ? "budget: " + fmt(urlMin) + " to " + fmt(urlMaxParam || 30000000) : "", urlBrand, urlCat].filter(Boolean).join(" &middot; ")} &middot; <a href="inventory.html">Clear filters</a>`;
  render(); updateBar();
}
$("#burger").onclick = () => $("#menu").classList.toggle("open");
$("#menu").onclick = () => $("#menu").classList.remove("open");
// Contact page
if ($("#form")) {
  $("#form").addEventListener("submit", e => {
    e.preventDefault();
    const n = $("#fn").value.trim(), em = $("#fe").value.trim(), m = $("#fm").value.trim(), o = $("#msg");
    if (!n || !m) { o.className = "err"; o.textContent = "Please enter your name and message."; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { o.className = "err"; o.textContent = "Please enter a valid email address."; return; }
    const tdDate = $("#tdDate"), tdTime = $("#tdTime");
    if (tdDate && tdTime && ((tdDate.value && !tdTime.value) || (!tdDate.value && tdTime.value))) { o.className = "err"; o.textContent = "Please select both a test-drive date and time, or leave both blank for a general inquiry."; return; }
    o.className = "ok"; o.textContent = "Thank you, " + n + (tdDate && tdDate.value ? "! Your test-drive request for " + tdDate.value + " at " + tdTime.value + " has been received." : "! Your inquiry has been received. Our team will contact you soon."); e.target.reset();
  });
  const wanted = new URLSearchParams(location.search).get("car");
  if (wanted) askAbout(wanted);
}

// Init
if ($("#svc")) $("#svc").innerHTML = services.map(s => `<div class="svc"><div class="ico">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p><a href="contact.html">Learn More &rarr;</a></div>`).join("");
if ($("#featured")) $("#featured").innerHTML = cars.filter(c => c.featured).map(c => card(c, false)).join("");
$("#yr").textContent = new Date().getFullYear();
updateSavedCount();

if ($("#slides")) {
// Home page slider: put photos in images/ as hero.jpg, hero2.jpg, hero3.jpg (a drawn car shows if a photo is missing)
const slides = [{img:"images/hero.jpg", id:11}, {img:"images/hero2.jpg", id:12}, {img:"images/hero3.jpg", id:3}];
let cur = 0, timer, heroVisible = true;
const SLIDE_MS = 6000;
function go(n) {
  cur = (n + slides.length) % slides.length;
  document.querySelectorAll(".slide").forEach((el, i) => { el.style.transform = `translateX(${(i - cur) * 100}%)`; el.classList.toggle("active", i === cur); });
  const c = cars.find(x => x.id == slides[cur].id);
  $("#cap").innerHTML = `<small>Featured</small><b>${c.name} (${c.year})</b><span>${fmt(c.price)}</span><a href="#" data-det="${c.id}" onclick="return false">View details &rarr;</a><div class="hprog"><i></i></div>`;
  document.querySelectorAll("#dots button").forEach((d, i) => { d.classList.toggle("on", i === cur); d.setAttribute("aria-current", i === cur); });
  const capEl = $("#cap"); capEl.classList.remove("swap"); void capEl.offsetWidth; capEl.classList.add("swap");
  play();
}
const heroEl = $(".hero");
function play() {
  clearInterval(timer);
  const bar = heroEl.querySelector(".hprog i");
  if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
  heroEl.classList.remove("running", "paused");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;   // no auto-play for reduced motion
  void heroEl.offsetWidth; heroEl.classList.add("running");
  if (!heroVisible || document.hidden) { heroEl.classList.add("paused"); return; }
  timer = setInterval(() => go(cur + 1), SLIDE_MS);
}
function pauseHero() { clearInterval(timer); heroEl.classList.add("paused"); }
function resumeHero() { if (heroVisible && !document.hidden) { heroEl.classList.remove("paused"); if (!timer || timer._dead) { clearInterval(timer); timer = setInterval(() => go(cur + 1), SLIDE_MS); } } }
new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; heroVisible ? resumeHero() : pauseHero(); }, { threshold: 0.2 }).observe(heroEl);
document.addEventListener("visibilitychange", () => document.hidden ? pauseHero() : resumeHero());
document.addEventListener("keydown", e => {
  if (!heroVisible || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === "ArrowRight") go(cur + 1);
  if (e.key === "ArrowLeft") go(cur - 1);
});
$("#slides").innerHTML = slides.map(s => `<div class="slide"><div class="fb">${carSVG(cars.find(x => x.id == s.id))}</div><div class="pic" hidden></div></div>`).join("");
slides.forEach((s, i) => {
  const el = document.querySelectorAll(".slide")[i], im = new Image();
  im.onload = () => { const p = el.querySelector(".pic"); p.style.backgroundImage = `url("${imgSrc(s.img)}")`; p.hidden = false; el.querySelector(".fb").hidden = true; };
  im.src = imgSrc(s.img);
});
$("#dots").innerHTML = slides.map((_, i) => `<button data-go="${i}" aria-label="Show car ${i + 1}"></button>`).join("");
$("#prev").onclick = () => go(cur - 1);
$("#next").onclick = () => go(cur + 1);
$("#dots").onclick = e => { if (e.target.dataset.go) go(+e.target.dataset.go); };
const hero = $(".hero"); let tx = 0;
hero.addEventListener("mouseenter", () => clearInterval(timer));
hero.addEventListener("mouseleave", play);
hero.addEventListener("touchstart", e => tx = e.touches[0].clientX, {passive:true});
hero.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) { go(cur + (d < 0 ? 1 : -1)); const h = document.querySelector(".swipe-hint"); if (h) h.classList.add("gone"); } });
go(0);
}

// Sell Your Car page
if ($("#sellForm")) {
  $("#sellForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = id => $("#" + id).value.trim(), o = $("#sMsg");
    if (!v("sMake") || !v("sModel") || !v("sYear") || !v("sPrice") || !v("sName") || !v("sPhone")) {
      o.className = "err"; o.textContent = "Please fill in make, model, year, price, your name and phone."; return;
    }
    if (!/^[0-9+\s-]{7,}$/.test(v("sPhone"))) { o.className = "err"; o.textContent = "Please enter a valid phone number."; return; }
    o.className = "ok";
    o.textContent = "Thank you, " + v("sName") + "! Your " + v("sMake") + " " + v("sModel") + " listing request has been received.";
    e.target.reset();
  });
}

// Price estimator page
if ($("#estForm")) {
  // Yearly depreciation: 15% in year one, then 10% a year, floored at 35% of original price.
  const estimate = (orig, age, km, cond) => {
    let v = orig;
    for (let i = 0; i < age; i++) v *= i === 0 ? 0.85 : 0.90;
    v = Math.max(v, orig * 0.35);
    const expected = Math.max(age, 1) * 15000;            // 15,000 km per year is typical
    const extra = Math.max(0, km - expected);
    v *= Math.max(0.6, 1 - (extra / 10000) * 0.02);        // 2% off per 10,000 km above average
    v *= { 1: 1.05, 0: 1, "-1": 0.85 }[cond];              // condition adjustment
    return Math.round(v / 10000) * 10000;
  };
  $("#estForm").addEventListener("submit", e => {
    e.preventDefault();
    const make = $("#eMake").value.trim(), model = $("#eModel").value.trim();
    const year = +$("#eYear").value, km = +$("#eKm").value, orig = +$("#eNew").value;
    const cond = +$("#eCond").value, fuel = $("#eFuel").value, o = $("#eMsg"), r = $("#estResult");
    if (!make || !model || !year || year < 1990 || year > 2026 || km < 0 || !orig) {
      o.className = "err"; o.textContent = "Please enter make, model, a valid year, mileage and the original price."; return;
    }
    o.className = "ok"; o.textContent = "";
    const age = Math.max(0, 2026 - year);
    const mid = estimate(orig, age, km, cond);
    const lo = Math.round(mid * 0.95 / 10000) * 10000, hi = Math.round(mid * 1.05 / 10000) * 10000;
    const pk = n => "PKR " + (n / 1e6).toFixed(2) + "M";
    r.innerHTML = `<h3>Estimated value</h3>
      <p><b>${year} ${make} ${model}</b> &middot; ${fuel} &middot; ${km.toLocaleString()} km</p>
      <p class="price" style="font-size:1.8rem;margin:14px 0 4px">${pk(lo)} &ndash; ${pk(hi)}</p>
      <p class="muted" style="font-size:.85rem">Midpoint: ${pk(mid)}</p>
      <p style="margin-top:18px"><a href="sell.html" class="btn">Sell With Us</a> <a href="contact.html?car=${encodeURIComponent(year + " " + make + " " + model + " valuation")}" class="btn dark">Ask for a Valuation</a></p>`;
  });
}

// Homepage search bar: sends the visitor to the inventory with the same filters
if ($("#homeSearch")) {
  $("#hsBrand").insertAdjacentHTML("beforeend", [...new Set(cars.map(c => c.brand))].sort().map(b => `<option>${b}</option>`).join(""));
  $("#homeSearch").addEventListener("submit", e => {
    e.preventDefault();
    const p = new URLSearchParams();
    const q = $("#hsQ").value.trim(), b = $("#hsBrand").value, k = $("#hsCat").value, bud = $("#hsBudget").value;
    if (q) p.set("q", q);
    if (b) p.set("brand", b);
    if (k) p.set("cat", k);
    if (bud) { const [mn, mx] = bud.split("-"); if (+mn) p.set("min", mn); p.set("max", mx); }
    location.href = "inventory.html" + (p.toString() ? "?" + p.toString() : "");
  });
}

// New cars page: every listed car marked as new (km "New") and not sold
if ($("#newGrid")) {
  const newCars = cars.filter(c => c.km === "New" && c.status !== "Sold");
  $("#newGrid").innerHTML = newCars.map(c => card(c, false)).join("");
  $("#newEmpty").hidden = newCars.length > 0;
}


/* =========================================================
   UI phase 2: interactive enhancements (all pages)
   ========================================================= */
document.documentElement.classList.add("js");

// 1) Reading progress bar + solid nav after scrolling + back-to-top button
const progress = document.createElement("div");
progress.className = "scroll-progress";
document.body.appendChild(progress);
const toTop = document.createElement("button");
toTop.className = "to-top";
toTop.setAttribute("aria-label", "Back to top");
toTop.innerHTML = "&#8593;";
toTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
document.body.appendChild(toTop);
const navEl = document.querySelector(".nav");
function onScroll() {
  const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  if (navEl) navEl.classList.toggle("scrolled", y > 30);
  toTop.classList.toggle("show", y > 600);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 2) Scroll reveal: sections and tiles fade up as they enter the screen
const revealSel = ".svc, .tile, .box, .faq";
const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
function observeReveal(root = document) {
  root.querySelectorAll(revealSel).forEach(el => {
    if (el.classList.contains("reveal")) return;
    el.classList.add("reveal");
    io ? io.observe(el) : el.classList.add("in");
  });
}
observeReveal();
// Cards are drawn by script, so watch for new ones too
let rT;
new MutationObserver(() => { clearTimeout(rT); rT = setTimeout(() => observeReveal(), 60); })
  .observe(document.body, { childList: true, subtree: true });

// 3) Lightbox: click a car photo in the details pop-up to see it full size
document.addEventListener("click", e => {
  const img = e.target.closest(".mbox .media img");
  if (img) {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = `<img src="${img.src}" alt="${img.alt}"><button aria-label="Close photo">&times;</button>`;
    const close = () => { box.remove(); document.removeEventListener("keydown", esc); };
    const esc = ev => { if (ev.key === "Escape") close(); };
    box.addEventListener("click", ev => { if (ev.target !== box.querySelector("img")) close(); });
    document.addEventListener("keydown", esc);
    document.body.appendChild(box);
  }
});

// 4) Compare bar: small pop when a car is added
document.addEventListener("change", e => {
  if (e.target.dataset && e.target.dataset.cmp) {
    const bar = document.getElementById("cmpBar");
    if (bar && !bar.hidden) { bar.classList.remove("bump"); void bar.offsetWidth; bar.classList.add("bump"); }
  }
});

// 5) Nav: keep the burger menu in sync when a link is chosen
document.querySelectorAll("#menu a").forEach(a => a.addEventListener("click", () => document.getElementById("menu").classList.remove("open")));


/* =========================================================
   Phase 3: light/dark theme toggle (saved in this browser)
   ========================================================= */
(function themeToggle() {
  const header = document.querySelector("header.nav");
  if (!header) return;
  const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const btn = document.createElement("button");
  btn.className = "theme-toggle";
  const apply = light => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    btn.innerHTML = light ? moon : sun;
    btn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    btn.title = btn.getAttribute("aria-label");
  };
  let light = false;
  try { light = localStorage.getItem("mm_theme") === "light"; } catch (e) {}
  apply(light);
  btn.onclick = () => {
    light = !light; apply(light);
    try { localStorage.setItem("mm_theme", light ? "light" : "dark"); } catch (e) {}
  };
  header.insertBefore(btn, document.getElementById("burger"));
})();

// Hero swipe hint for touch screens
(function swipeHint() {
  const hero = document.querySelector(".hero-text");
  if (!hero || !matchMedia("(pointer:coarse)").matches) return;
  const p = document.createElement("p");
  p.className = "swipe-hint";
  p.textContent = "Swipe the car to see more";
  hero.appendChild(p);
})();

// Stagger the reveal of tiles and services
document.querySelectorAll(".tiles, .services").forEach(g => [...g.children].forEach((el, i) => el.style.setProperty("--i", i)));


/* =========================================================
   Phase 4: extra animations
   ========================================================= */
(function motion() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer:fine)").matches;

  // 1) Page fade-in / fade-out when moving between pages
  document.documentElement.classList.add("page-in");
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    const h = a.getAttribute("href");
    if (!h || h.startsWith("#") || /^(https?:|mailto:|tel:)/.test(h)) return;
    e.preventDefault();
    document.body.classList.add("page-out");
    setTimeout(() => { location.href = a.href; }, 230);
  });
  addEventListener("pageshow", e => { if (e.persisted) document.body.classList.remove("page-out"); });

  // 2) Hero: moving road line + mouse parallax
  const hero = document.querySelector(".hero");
  if (hero && !reduce) {
    const road = document.createElement("div");
    road.className = "road"; road.innerHTML = "<i></i>";
    hero.appendChild(road);
    const slides = document.getElementById("slides");
    if (fine && slides) {
      hero.addEventListener("mousemove", e => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        slides.style.setProperty("--px", (x * -22).toFixed(1) + "px");
        slides.style.setProperty("--py", (y * -12).toFixed(1) + "px");
      });
      hero.addEventListener("mouseleave", () => { slides.style.setProperty("--px", "0px"); slides.style.setProperty("--py", "0px"); });
    }
  }

  // 3) Cards: stagger entrance, 3D tilt, glare
  function decorateCards(root = document) {
    root.querySelectorAll(".card:not([data-m])").forEach((c, i) => {
      c.dataset.m = "1";
      c.style.setProperty("--d", Math.min(i, 11) * 55 + "ms");
      if (!fine || reduce) return;
      c.addEventListener("mousemove", e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--ry", ((x - .5) * 9).toFixed(2) + "deg");
        c.style.setProperty("--rx", ((.5 - y) * 7).toFixed(2) + "deg");
        c.style.setProperty("--gx", (x * 100).toFixed(0) + "%");
        c.style.setProperty("--gy", (y * 100).toFixed(0) + "%");
      });
      c.addEventListener("mouseleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
    });
  }
  decorateCards();
  let cT; new MutationObserver(() => { clearTimeout(cT); cT = setTimeout(() => decorateCards(), 40); }).observe(document.body, { childList: true, subtree: true });

  // 4) Buttons: ripple
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn");
    if (!b || reduce) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 1.6;
    const s = document.createElement("span");
    s.className = "ripple";
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s); setTimeout(() => s.remove(), 650);
  });

  // 5) Car details pop-up: animated price + performance meters
  const num = t => { const m = String(t || "").match(/\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : 0; };
  const avgNum = t => { const n = String(t || "").match(/\d+(?:\.\d+)?/g); return n ? n.map(parseFloat).reduce((a, b) => a + b, 0) / n.length : 0; };
  const maxHp = Math.max(...cars.map(c => num(c.power))), maxNm = Math.max(...cars.map(c => num(c.torque))), maxKm = Math.max(...cars.map(c => avgNum(c.mileage)));
  const baseDetails = details;
  details = function (id) {
    baseDetails(id);
    const c = cars.find(x => x.id === id), box = document.querySelector("#mbody");
    if (!c || !box) return;
    const rows = [["Power", num(c.power) / maxHp, c.power && c.power.split("@")[0].trim()], ["Torque", num(c.torque) / maxNm, c.torque && c.torque.split("@")[0].trim()], ["Fuel economy", avgNum(c.mileage) / maxKm, c.mileage]].filter(r => r[2] && r[1] > 0);
    const tbl = box.querySelector("table");
    if (rows.length && tbl) {
      const m = document.createElement("div");
      m.className = "meters";
      m.innerHTML = rows.map(r => `<div class="meter"><span>${r[0]}</span><div class="track"><i style="--w:${Math.max(6, Math.round(r[1] * 100))}%"></i></div><b>${r[2]}</b></div>`).join("");
      tbl.before(m);
    }
    box.querySelectorAll("tr").forEach((tr, i) => tr.style.setProperty("--r", Math.min(i, 24)));
    const p = box.querySelector("p.price");
    if (p && !reduce) {
      const t0 = performance.now(), dur = 900, end = c.price;
      (function tick(t) {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        p.textContent = fmt(end * e);
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    }
  };

  // 6) Section headings: underline draws in when scrolled into view
  const hio = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("hin"); hio.unobserve(en.target); } }), { threshold: .6 }) : null;
  document.querySelectorAll("h2").forEach(h => hio ? hio.observe(h) : h.classList.add("hin"));
})();


/* Margalla Motors enhancement pack: additive features; existing functions remain intact. */
(function enhancedExperience(){
  const $e=(q,root=document)=>root.querySelector(q);
  const carById=id=>cars.find(c=>String(c.id)===String(id));
  const toast=(message)=>{let t=$e('#mmToast');if(!t){t=document.createElement('div');t.id='mmToast';t.className='mm-toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=message;t.classList.add('show');clearTimeout(window.mmToastTimer);window.mmToastTimer=setTimeout(()=>t.classList.remove('show'),2600)};
  // Branded short loader (dismisses quickly and respects reduced-motion preference).
  let showLoader=true;try{showLoader=!sessionStorage.getItem('mm_loader_seen')}catch(_){showLoader=true}if(showLoader){const loader=document.createElement('div');loader.className='mm-loader';loader.innerHTML='<div class="mm-loader-brand">MARGALLA <span>MOTORS</span></div><div class="mm-road"><i></i><b>🚘</b></div><small>PREPARING YOUR DRIVE</small>';document.body.appendChild(loader);try{sessionStorage.setItem('mm_loader_seen','1')}catch(_){}setTimeout(()=>{loader.classList.add('done');setTimeout(()=>loader.remove(),550)},1250)}
  // Shared floating WhatsApp contact.
  const wa=document.createElement('a');wa.className='mm-wa';wa.href='https://wa.me/92511234567?text='+encodeURIComponent('Hello Margalla Motors, I would like to know more about a car.');wa.target='_blank';wa.rel='noopener';wa.setAttribute('aria-label','Contact Margalla Motors on WhatsApp');wa.textContent='WhatsApp';document.body.appendChild(wa);
  // Home page: animated counters and brand marquee.
  if($e('#home')){
    const stats=document.createElement('section');stats.className='mm-stats';stats.innerHTML='<div><strong data-count="'+cars.length+'">0</strong><span>Cars in stock</span></div><div><strong data-count="7">0</strong><span>Popular brands</span></div><div><strong data-count="500">0</strong><span>Happy customers</span></div>'; $e('#home').after(stats);
    const brands=['TOYOTA','HONDA','SUZUKI','HYUNDAI','KIA','BMW','MERCEDES-BENZ'];const marquee=document.createElement('section');marquee.className='mm-marquee';marquee.innerHTML='<p>TRUSTED AUTOMOTIVE BRANDS</p><div class="mm-marquee-track">'+brands.concat(brands).map(b=>'<b>'+b+'</b>').join('')+'</div>';stats.after(marquee);
    const obs=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.querySelectorAll('[data-count]').forEach(el=>{const end=+el.dataset.count,start=performance.now();function step(now){const f=Math.min(1,(now-start)/1100);el.textContent=Math.round(end*f)+(end===500?'+':'');if(f<1)requestAnimationFrame(step)}requestAnimationFrame(step)});obs.disconnect()}}));obs.observe(stats);
    const h=$e('.hero h1');if(h){const span=h.querySelector('span');if(span){const words=['CARS,','SEDANS,','SUVs,','HYBRIDS,'];let i=0;setInterval(()=>{i=(i+1)%words.length;span.classList.add('mm-word-out');setTimeout(()=>{span.textContent=words[i];span.classList.remove('mm-word-out')},220)},2600)}}
  }
  // Heart / compare feedback and animated card reflow.
  document.addEventListener('click',e=>{const fav=e.target.closest('[data-fav]');if(fav){setTimeout(()=>toast(fav.classList.contains('on')?'Saved to favourites':'Removed from favourites'),0);const burst=document.createElement('span');burst.className='mm-heart-burst';burst.textContent='♥';fav.appendChild(burst);setTimeout(()=>burst.remove(),800)}const cmpBox=e.target.closest('[data-cmp]');if(cmpBox&&cmpBox.checked)setTimeout(()=>toast('Added to compare'),0)});
  const grid=$e('#grid');if(grid&&window.MutationObserver){new MutationObserver(()=>{grid.querySelectorAll('.card').forEach((c,i)=>{c.style.setProperty('--d',(i*55)+'ms');c.classList.remove('mm-enter');void c.offsetWidth;c.classList.add('mm-enter')})}).observe(grid,{childList:true})}
  // Recently viewed list on inventory.
  if(grid){let ids=[];try{ids=JSON.parse(localStorage.getItem('mm_recent')||'[]')}catch(_){};const recent=document.createElement('section');recent.className='mm-recent';recent.innerHTML='<h2 class="serif">Recently Viewed</h2><div class="mm-recent-row"></div>'; $e('#cars').appendChild(recent);const draw=()=>{const row=$e('.mm-recent-row',recent);row.innerHTML=ids.map(id=>carById(id)).filter(Boolean).map(c=>'<button class="mm-recent-card" data-recent="'+c.id+'"><img src="'+(c.img||'')+'" alt=""><span>'+c.name+'</span><b>'+fmt(c.price)+'</b></button>').join('')||'<p class="muted">Cars you open will appear here.</p>'};draw();recent.addEventListener('click',e=>{const b=e.target.closest('[data-recent]');if(b&&typeof details==='function')details(+b.dataset.recent)});document.addEventListener('click',e=>{const m=e.target.closest('[data-det]');if(m){const id=+m.dataset.det;ids=[id,...ids.filter(x=>x!==id)].slice(0,5);localStorage.setItem('mm_recent',JSON.stringify(ids));draw()} });
    const originalDetails=window.details; // global function declarations are available in classic scripts
    if(typeof originalDetails==='function'){window.details=function(id){ids=[id,...ids.filter(x=>x!==id)].slice(0,5);localStorage.setItem('mm_recent',JSON.stringify(ids));draw();return originalDetails(id)}}
  }
  // Enrich car details popup with finance, fuel, gallery and paint swatches.
  const enrichModal=()=>{const body=$e('#mbody');if(!body||!$e('#modal')||$e('.mm-tools',body))return;const title=$e('h2',body);if(!title)return;const c=cars.find(x=>x.name===title.textContent);if(!c)return;const wrap=document.createElement('section');wrap.className='mm-tools';wrap.innerHTML='<h3>Make an informed choice</h3><div class="mm-swatches"><span>Available display colours:</span>'+['#20242b','#e8e8e8','#b20f22','#9b9b91','#183b63'].map(color=>'<button type="button" style="--swatch:'+color+'" data-swatch="'+color+'" aria-label="Select colour"></button>').join('')+'</div><div class="mm-calc-grid"><label>Down payment (PKR)<input type="number" min="0" max="'+c.price+'" value="'+Math.round(c.price*.3)+'" data-down></label><label>Markup rate (%)<input type="number" min="0" max="40" step="0.1" value="15" data-rate></label><label>Duration<select data-years><option value="1">1 year</option><option value="3" selected>3 years</option><option value="5">5 years</option><option value="7">7 years</option></select></label></div><p class="mm-result">Estimated monthly installment: <strong data-emi>—</strong></p><p class="mm-disclaimer">Illustrative estimate only; actual bank terms and fees may differ.</p><div class="mm-calc-grid"><label>Monthly distance (km)<input type="number" min="1" value="1000" data-distance></label><label>Petrol price (PKR/litre)<input type="number" min="1" value="260" data-petrol></label></div><p class="mm-result">Estimated monthly fuel cost: <strong data-fuelcost>—</strong></p><div class="mm-gallery"><img src="'+(c.img||'')+'" alt="'+c.name+'"><span>Vehicle image gallery</span></div><a class="btn small" href="contact.html?car='+encodeURIComponent(c.name)+'">Book a test drive</a>';
    body.appendChild(wrap);const down=$e('[data-down]',wrap),rate=$e('[data-rate]',wrap),years=$e('[data-years]',wrap),distance=$e('[data-distance]',wrap),petrol=$e('[data-petrol]',wrap);const money=n=>'PKR '+Math.round(n).toLocaleString('en-PK');const update=()=>{const principal=Math.max(0,c.price-Math.min(c.price,+down.value||0)),r=(+rate.value||0)/1200,n=(+years.value||1)*12,emi=r?principal*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):principal/n;$e('[data-emi]',wrap).textContent=money(emi);const avg=+(String(c.mileage||'').match(/[\d.]+/)||[0])[0];$e('[data-fuelcost]',wrap).textContent=avg?money((+distance.value||0)/avg*(+petrol.value||0)):'Mileage not available'};[down,rate,years,distance,petrol].forEach(el=>el.addEventListener('input',update));update();wrap.addEventListener('click',e=>{const sw=e.target.closest('[data-swatch]');if(sw){wrap.querySelectorAll('[data-swatch]').forEach(x=>x.classList.remove('selected'));sw.classList.add('selected');const media=$e('.media',body);if(media){media.style.background='radial-gradient(ellipse at 50% 30%,'+sw.dataset.swatch+',#262b37 70%)';const bodyShape=media.querySelector('svg path[stroke]');if(bodyShape)bodyShape.setAttribute('fill',sw.dataset.swatch)}toast('Display colour changed')}})};
  const modal=$e('#modal');if(modal)new MutationObserver(enrichModal).observe($e('#mbody')||modal,{childList:true,subtree:true});
  // Contact page: test-drive fields, confirmation and local map embed.
  const form=$e('#form');if(form){const msg=$e('#fm');if(msg){const label=document.createElement('label');label.innerHTML='Preferred test-drive date<input id="tdDate" type="date" min="'+new Date().toISOString().slice(0,10)+'">';form.insertBefore(label,$e('#msg'));const label2=document.createElement('label');label2.innerHTML='Preferred time<select id="tdTime"><option value="">Select a time</option><option>10:00 AM</option><option>12:00 PM</option><option>2:00 PM</option><option>4:00 PM</option><option>6:00 PM</option></select>';form.insertBefore(label2,$e('#msg'));const map=document.createElement('div');map.className='mm-map';map.innerHTML='<h3>Find Our Showroom</h3><iframe title="Margalla Motors showroom location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Blue%20Area%2C%20Islamabad%2C%20Pakistan&output=embed"></iframe>'; $e('#contact').appendChild(map)} }
  if($e('#contact')){const section=document.createElement('section');section.className='mm-testimonials';section.innerHTML='<p class="eyebrow">Customer Stories</p><h2 class="serif">What Drivers Say</h2><div class="mm-quote">“A smooth and transparent experience from browsing to delivery.”<b> — Margalla Motors customer</b></div><div class="mm-quote-controls"><button type="button" aria-label="Previous testimonial">‹</button><button type="button" aria-label="Next testimonial">›</button></div>'; $e('#contact').appendChild(section);const quotes=['“A smooth and transparent experience from browsing to delivery.”','“The team helped me compare options and understand the costs.”','“Professional service and a comfortable test-drive experience.”'];let qi=0;const q=$e('.mm-quote',section);section.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{qi=(qi+(i?1:quotes.length-1))%quotes.length;q.innerHTML=quotes[qi]+'<b> — Margalla Motors customer</b>'})}
})();


/* =========================================================
   Margalla Motors AI Car Expert
   Inventory-grounded showroom assistant. Runs locally without
   an external API; answers are based on the cars in script.js.
   ========================================================= */
(function margallaAICarExpert(){
  if (typeof cars === "undefined" || document.getElementById("chatPanel")) return;
  const money = n => "PKR " + Math.round(Number(n)||0).toLocaleString("en-PK");
  const safe = s => String(s ?? "Not listed in current showroom data");
  const norm = s => String(s||"").toLowerCase().replace(/[^a-z0-9\s.-]/g," ");
  const findCars = q => {
    const s=norm(q);
    return cars.filter(c => s.includes(norm(c.name)) || s.includes(norm(c.brand)) ||
      (c.variant && s.includes(norm(c.variant))));
  };
  const carDetails = c => [
    `${c.name}${c.variant ? " — "+c.variant : ""}`,
    `Price: ${money(c.price)} | Category: ${safe(c.cat)} | Model year: ${safe(c.year)}`,
    `Engine: ${safe(c.engine)} | Power: ${safe(c.power)} | Torque: ${safe(c.torque)}`,
    `Transmission: ${safe(c.trans)} | Fuel: ${safe(c.fuel)} | Average: ${safe(c.mileage)}`,
    `Seating: ${safe(c.seating)} | Tank: ${safe(c.tank)} | Boot: ${safe(c.boot)}`,
    `Dimensions: ${safe(c.dimensions)}`,
    `Key features: ${safe(c.features)}`,
    `Showroom status: ${safe(c.status || "Available listing")}`
  ].join("\n");
  const parseBudget = s => {
    const m=s.match(/(?:under|below|upto|up to|within|budget(?: is)?|around|max(?:imum)?)\s*(?:pkr|rs\.?)?\s*([\d,.]+)\s*(crore|cr|lakh|lac|million|m)?/i);
    if(!m) return null;
    let n=Number(m[1].replace(/,/g,"")); const unit=(m[2]||"").toLowerCase();
    if(unit==="lakh"||unit==="lac") n*=100000;
    else if(unit==="crore"||unit==="cr") n*=10000000;
    else if(unit==="million"||unit==="m") n*=1000000;
    else if(n<10000) n*=100000; // Common Pakistani shorthand, e.g. "under 80".
    return n;
  };
  function answer(q){
    const s=norm(q);
    const matched=findCars(q);
    if(/^(hi|hello|hey|salam|assalam|assalamualaikum)\b/.test(s))
      return "Welcome to Margalla Motors. I’m your showroom car expert. I can explain every listed vehicle, compare models, find cars by budget, and break down specifications. Ask me about a car by name or try “compare Civic and Corolla”.";
    if(/show all|all cars|showroom|inventory|list.*cars|cars.*available/.test(s))
      return "Here are the vehicles in the current showroom inventory:\n"+cars.map(c=>`• ${c.name} — ${money(c.price)} (${c.cat})`).join("\n");
    if(/compare|comparison|versus|\bvs\b/.test(s)){
      let candidates=matched;
      if(candidates.length<2){
        const brands=cars.filter(c=>s.includes(norm(c.brand)));
        candidates=[...new Map([...candidates,...brands].map(c=>[c.id,c])).values()];
      }
      if(candidates.length<2) return "Tell me the two or more car names you want to compare, for example: “Compare Honda Civic RS and Toyota Corolla Altis”.";
      candidates=candidates.slice(0,3);
      return "Showroom comparison:\n"+candidates.map(c=>`${c.name}\n• Price: ${money(c.price)}\n• Engine: ${safe(c.engine)}\n• Power/torque: ${safe(c.power)} / ${safe(c.torque)}\n• Fuel & average: ${safe(c.fuel)} / ${safe(c.mileage)}\n• Transmission: ${safe(c.trans)}\n• Category: ${safe(c.cat)}`).join("\n\n");
    }
    if(matched.length){
      if(/price|cost|rate|kitn|how much/.test(s) && !/detail|spec|feature|engine|power|fuel|average|mileage/.test(s))
        return matched.map(c=>`${c.name}: ${money(c.price)}. This is the price currently recorded in the showroom inventory.`).join("\n");
      if(/feature|safety|airbag|adas|interior|technology/.test(s))
        return matched.map(c=>`${c.name} — Key features:\n${safe(c.features)}`).join("\n\n");
      if(/fuel|average|mileage|consumption/.test(s))
        return matched.map(c=>`${c.name}: ${safe(c.fuel)}; listed fuel average ${safe(c.mileage)}. Real-world economy varies with traffic, driving style and maintenance.`).join("\n");
      if(/engine|cc|horsepower|power|torque|transmission|gear/.test(s))
        return matched.map(c=>`${c.name}\nEngine: ${safe(c.engine)}\nPower: ${safe(c.power)}\nTorque: ${safe(c.torque)}\nTransmission: ${safe(c.trans)}`).join("\n\n");
      return matched.slice(0,3).map(carDetails).join("\n\n--------------------\n\n");
    }
    const budget=parseBudget(q);
    if(budget!==null){
      const results=cars.filter(c=>c.price<=budget).sort((a,b)=>a.price-b.price);
      return results.length ? `Cars listed within ${money(budget)}:\n${results.map(c=>`• ${c.name} — ${money(c.price)} (${c.cat})`).join("\n")}\n\nWould you like me to compare any of these?` : `I couldn't find a listed vehicle at or below ${money(budget)}. You can increase the budget or ask for the closest options.`;
    }
    if(/suv|sedan|hatchback/.test(s)){
      const type=s.includes("suv")?"SUV":s.includes("sedan")?"Sedan":"Hatchback";
      const results=cars.filter(c=>c.cat===type);
      return `${type} options in the showroom:\n${results.map(c=>`• ${c.name} — ${money(c.price)}`).join("\n")||"No matching cars are currently listed."}`;
    }
    if(/installment|emi|monthly payment|finance/.test(s))
      return "You can open any car from Inventory and use the installment calculator in its vehicle details. The calculation is an estimate only; confirm current markup, fees and eligibility with your bank.";
    if(/test.?drive|booking|book/.test(s))
      return "You can request a test drive from the Contact page. Select the vehicle and submit your preferred date and time. Our showroom team can confirm availability.";
    if(/location|address|where.*showroom/.test(s))
      return "Margalla Motors showroom: Blue Area, Islamabad. Please use the Contact page for directions and the latest contact details.";
    if(/help|what can you do/.test(s))
      return "I can: (1) give full details of every listed car, (2) explain engine, power, torque and transmission, (3) list features and safety equipment, (4) find cars by budget/body type, (5) compare models, and (6) guide you to test drives and finance estimators.";
    return "I can answer using the current Margalla Motors showroom inventory. Try asking “Tell me everything about Honda Civic RS”, “Which cars are under 80 lakh?”, “Show all SUVs”, or “Compare Corolla and Civic”. If a specification is not in the inventory, I’ll tell you rather than make it up.";
  }
  const launch=document.createElement("button");
  launch.className="mm-ai-launch"; launch.type="button"; launch.textContent="✦ Ask AI Car Expert";
  launch.setAttribute("aria-label","Open Margalla Motors AI Car Expert");
  const panel=document.createElement("section"); panel.className="mm-ai-panel"; panel.setAttribute("aria-label","Margalla Motors AI Car Expert");
  panel.innerHTML='<div class="mm-ai-head"><div class="mm-ai-brand"><span class="mm-ai-orb">✦</span><div><strong>Margalla AI Car Expert</strong><small>Showroom inventory assistant</small></div></div><button class="mm-ai-close" type="button" aria-label="Close assistant">×</button></div><div class="mm-ai-log" aria-live="polite"><div class="mm-ai-msg bot">Welcome! I can give detailed information about every car in our showroom. Ask about specifications, features, fuel average, price or comparisons.</div></div><div class="mm-ai-suggestions"><button type="button">Show all cars</button><button type="button">Cars under 80 lakh</button><button type="button">Compare Civic and Corolla</button></div><div class="mm-ai-note">Answers are based on Margalla Motors inventory data. Unlisted details are not guessed.</div><form class="mm-ai-entry"><input type="text" placeholder="Ask about any showroom car…" autocomplete="off" required><button type="submit">Send</button></form>';
  document.body.append(launch,panel);
  const log=panel.querySelector(".mm-ai-log"), form=panel.querySelector("form"), input=form.querySelector("input");
  const add=(text,who)=>{const el=document.createElement("div");el.className="mm-ai-msg "+who;el.textContent=text;log.appendChild(el);log.scrollTop=log.scrollHeight;};
  const send=q=>{if(!q.trim())return;add(q,"user");add(answer(q),"bot");};
  launch.addEventListener("click",()=>{panel.classList.toggle("open");if(panel.classList.contains("open"))input.focus();});
  panel.querySelector(".mm-ai-close").addEventListener("click",()=>panel.classList.remove("open"));
  form.addEventListener("submit",e=>{e.preventDefault();send(input.value);input.value="";input.focus();});
  panel.querySelector(".mm-ai-suggestions").addEventListener("click",e=>{const b=e.target.closest("button");if(b)send(b.textContent);});
})();

/* Footer year: populate the visible copyright line on every shared page. */
document.querySelectorAll("footer #yr").forEach(el => { el.textContent = new Date().getFullYear(); });
