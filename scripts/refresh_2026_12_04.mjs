import fs from 'node:fs';

const offersPath = new URL('../research/offers-2026-11-23.json', import.meta.url);
const reviewsPath = new URL('../research/reviews.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(offersPath, 'utf8'));
const checked = '2026-12-04';
const byId = (id) => {
  const row = data.offers.find((offer) => offer.id === id);
  if (!row) throw new Error(`Missing offer ${id}`);
  return row;
};

data.reviewed = checked;
data.method = 'Current official builder pages and current search-indexed official builder listings only. Third-party claims are excluded; unavailable terms are not inferred. Final official-source verification completed December 4, 2026.';

// M/I's current page still supports only the FHA fixed-rate and matching
// closing-cost records. Keep the prior December 1 FHA/ARM window historical.
for (const id of ['mi-lower-payments-fha-jan6', 'mi-lower-payments-closing-jan6']) {
  byId(id).checked = checked;
  byId(id).access = 'Full current official Lower Payments promotion and legal terms reviewed December 4';
}
for (const id of ['mi-home-sweet-fha', 'mi-home-sweet-arm', 'mi-holiday-of-homes-closing-dec1']) {
  byId(id).access = 'Official M/I Homes December 1 terms retained once for audit history; current Lower Payments page rechecked December 4 and did not carry the prior ARM forward';
}

for (const id of ['lennar-cyber-week-fha-arm-dec6', 'lennar-cyber-week-closing-dec6']) {
  byId(id).checked = checked;
  byId(id).access = 'Full current official Cyber Week promotion and legal terms reviewed December 4';
}
for (const id of ['mattamy-move-fha-arm-dec20', 'mattamy-move-closing-costs-dec20']) {
  byId(id).checked = checked;
  byId(id).access = 'Full current official MOVE promotion and legal terms reviewed December 4';
}
for (const offer of data.offers.filter((row) => row.source === 'https://www.eastwoodhomes.com/special-offers' && row.kind !== 'historical')) {
  offer.checked = checked;
  offer.access = 'Full current official Specials page reviewed December 4';
}
for (const offer of data.offers.filter((row) => row.source === 'https://www.tripointehomes.com/promotion/sc/charlotte' && row.kind !== 'historical')) {
  offer.checked = checked;
  offer.access = 'Current official Charlotte promotions directory reviewed December 4';
}

Object.assign(byId('pulte-mallard-park-arm'), {
  checked,
  offer: '4.990% Conventional 7/6 ARM · 5.997%–6.033% APR · savings up to $20,000',
  detail: "Pulte's current official Mallard Park page displays a 4.990% Conventional 7/6 ARM across select quick move-in homes, with published APRs ranging from 5.997% to 6.033% and home-specific savings headlines up to $20,000. The rate is fixed for seven years and then adjusts every six months. Pulte Mortgage is required for the Builder Forward Commitment rate, and the published financing illustration uses a 780 FICO score and 20% down for conventional financing. A universal buyer contract deadline, closing deadline, complete eligible-home list, adjustment caps, index, margin, owner-occupancy rule and stacking terms remain unavailable.",
  apr: 5.997,
  amount: 20000,
  terms: 'Select quick move-ins · APR varies 5.997%–6.033% · savings up to $20,000 · 780-score / 20%-down illustration · Pulte Mortgage/BFC · buyer deadlines unavailable',
  access: 'Current official Mallard Park page and home-specific financing disclosures reviewed December 4',
});

for (const id of [
  'david-weekley-anniversary-40k-november',
  'david-weekley-preferred-lender-5k',
  'david-weekley-hardy-pond-design-20k',
  'david-weekley-whitley-design-20k',
]) byId(id).checked = checked;
Object.assign(byId('david-weekley-charlotte-city-status-nov20'), {
  checked,
  offer: 'Community update · 5 Now Selling · 2 Coming Soon · no current Final Opportunities or Sold Out label',
  detail: "David Weekley's current Charlotte city page lists Central Living at Craig, McAlpine Place, Retreat at Steele Creek, River District Excursion and Westwood Reserve as Now Selling; and Brightside Townes and River District Pioneer as Coming Soon. No current Charlotte entry is labeled Final Opportunities or Sold Out.",
  terms: '5 Now Selling · 2 Coming Soon · no current Final Opportunities or Sold Out label',
  access: 'Current official Charlotte city directory reviewed December 4',
});

Object.assign(byId('drhorton-charlotte-community-status'), {
  checked,
  offer: 'Community update · 30 inventory communities · 252 inventory homes · regional directory 350 homes · Falls Cove Sold Out',
  detail: "D.R. Horton's current official inventory page reports 30 communities and 252 available homes while its broader Charlotte regional directory separately reports 350 homes. The official pages therefore remain in conflict and both figures are preserved. The regional directory labels Sonoma Hills and Reedy Creek Preserve Final Opportunities and Ashenwood Commons Coming Soon; the current Falls Cove page and Mooresville directory label Falls Cove Sold Out.",
  terms: '30 communities · 252 inventory homes / 350 on broader regional directory · 2 Final Opportunities · Ashenwood Coming Soon · Falls Cove Sold Out',
  access: 'Current official inventory, regional directory and Falls Cove status pages reviewed December 4',
});

for (const id of [
  'taylor-charlotte-qmi-arm-dec15',
  'taylor-charlotte-fixed-dec15',
  'taylor-charlotte-qmi-price-dec31',
  'taylor-charlotte-qmi-3875-arm-dec15',
]) {
  byId(id).checked = checked;
  byId(id).access = 'Full current official Charlotte Make Moves promotion and legal terms reviewed December 4';
}
Object.assign(byId('taylor-charlotte-community-status'), {
  checked,
  offer: 'Community update · 8 selling · 3 final opportunities · 6 coming soon · 1 builder-labeled sold-out page · 76 available homes',
  detail: "Taylor Morrison's current official Charlotte directory lists eight selling communities, three Final Opportunities communities, six Coming Soon communities and one Sold Out community page (Estates at Sugar Creek), plus 76 available homes. Rental communities are excluded. No additional sold-out status is inferred beyond the builder's label.",
  terms: '8 selling · 3 Final Opportunities · 6 Coming Soon · 1 Sold Out · 76 available homes · rentals excluded',
  access: 'Current official Charlotte community directory reviewed December 4',
});

Object.assign(byId('drb-charlotte-community-status-current'), {
  checked,
  access: 'Current official Charlotte community directory reviewed December 4',
});
Object.assign(byId('smith-charlotte-community-status-current'), {
  checked,
  access: 'Current official Charlotte directory reviewed December 4',
});
for (const id of ['smith-charlotte-arm-current', 'smith-ember-current-upgrades-15k', 'smith-cedar-current-21k', 'smith-rowe-current-9k', 'smith-dawson-vip-package-current']) {
  byId(id).checked = checked;
  byId(id).access = byId(id).access.replace(/December 3/g, 'December 4').replace(/December 2/g, 'December 4');
}
Object.assign(byId('true-charlotte-community-status-current'), {
  checked,
  access: 'Current official Charlotte community pages reviewed December 4',
});

const ids = data.offers.map((offer) => offer.id);
if (ids.length !== new Set(ids).size) throw new Error('Duplicate offer IDs');
for (const id of [
  'mi-home-sweet-fha', 'mi-home-sweet-arm', 'mi-lower-payments-fha-jan6', 'mi-lower-payments-closing-jan6',
  'david-weekley-anniversary-40k-november', 'david-weekley-charlotte-city-status-nov20',
]) {
  if (ids.filter((candidate) => candidate === id).length !== 1) throw new Error(`Duplicate or missing ${id}`);
}
fs.writeFileSync(offersPath, `${JSON.stringify(data, null, 2)}\n`);

const reviews = JSON.parse(fs.readFileSync(reviewsPath, 'utf8'));
const reportId = '2026-12-04T23:56:00-05:00';
reviews.reports = reviews.reports.filter((report) => report.checked_at !== reportId);
reviews.reports.push({
  checked_at: reportId,
  title: 'December 4 final official-source refresh',
  summary: "Published the December 4 refresh. David Weekley's Charlotte directory now shows five Now Selling and two Coming Soon communities. Pulte's Mallard Park page now supports a 5.997%–6.033% APR range and savings up to $20,000. D.R. Horton's inventory page now reports 252 available homes, while its broader directory remains at 350. Taylor Morrison now shows one builder-labeled Sold Out community and 76 available homes. M/I's 5.25% FHA / 6.039% APR and up-to-3% closing-cost offers remain current through January 6, and the expired ARM remains hidden.",
  items: [
    {id:'david-weekley-charlotte-city-status-nov20',builder:'David Weekley Homes',community:'Charlotte',change:'changed',offer:'5 Now Selling · 2 Coming Soon · no current Final Opportunities or Sold Out label',details:'The current Charlotte directory changed its community-stage labels and is reflected once in both the static and client-rendered cards.',source:'https://www.davidweekleyhomes.com/new-homes/nc/charlotte/charlotte',source_name:'David Weekley Homes',evidence:'Current official Charlotte directory.',checked_date:checked,deadline:null,publication_date:null},
    {id:'pulte-mallard-park-arm',builder:'Pulte Homes',community:'Mallard Park',change:'changed',offer:'4.990% Conventional 7/6 ARM · 5.997%–6.033% APR · savings up to $20,000',details:'Home-specific financing disclosures now publish a wider APR and savings range; deadlines remain unavailable.',source:'https://www.pulte.com/homes/north-carolina/charlotte/charlotte/mallard-park-211379',source_name:'Pulte Homes',evidence:'Current official community and home-specific financing disclosures.',checked_date:checked,deadline:null,publication_date:null},
    {id:'drhorton-charlotte-community-status',builder:'D.R. Horton',community:'Charlotte',change:'changed',offer:'30 inventory communities · 252 inventory homes · broader directory 350 homes',details:'The two official directories still conflict, so both current figures are preserved.',source:'https://www.drhorton.com/north-carolina/charlotte/inventory',source_name:'D.R. Horton',evidence:'Current official inventory and regional directories.',checked_date:checked,deadline:null,publication_date:null},
    {id:'taylor-charlotte-community-status',builder:'Taylor Morrison',community:'Charlotte',change:'changed',offer:'8 selling · 3 final · 6 coming soon · 1 sold out · 76 available homes',details:'The current directory now shows one builder-labeled Sold Out community; rentals remain excluded.',source:'https://www.taylormorrison.com/nc/charlotte',source_name:'Taylor Morrison',evidence:'Current official Charlotte directory.',checked_date:checked,deadline:null,publication_date:null},
    {id:'mi-lower-payments-fha-jan6',builder:'M/I Homes',community:'Select Charlotte quick move-in homes',change:'unchanged',offer:'5.25% FHA fixed · 6.039% APR',details:'Current through January 6 with up to 3% closing costs; prior ARM remains expired and hidden.',source:'https://www.mihomes.com/new-homes/north-carolina/charlotte-metro/incentives/lower-payments',source_name:'M/I Homes',evidence:'Full current official promotion and legal terms.',checked_date:checked,deadline:'Contract by 2027-01-06; close by 2027-01-29',publication_date:null},
  ],
});
fs.writeFileSync(reviewsPath, `${JSON.stringify(reviews, null, 2)}\n`);
