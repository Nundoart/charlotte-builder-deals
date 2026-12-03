import fs from 'node:fs';

const offersPath = new URL('../research/offers-2026-11-23.json', import.meta.url);
const reviewsPath = new URL('../research/reviews.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(offersPath, 'utf8'));
const checked = '2026-12-02';
const byId = (id) => {
  const row = data.offers.find((offer) => offer.id === id);
  if (!row) throw new Error(`Missing offer ${id}`);
  return row;
};

data.reviewed = checked;
data.method = 'Current official builder pages and current search-indexed official builder listings only. Third-party claims are excluded; unavailable terms are not inferred. Final official-source verification completed December 2, 2026.';

// M/I's December 1 contract windows passed. Keep the corrected source records
// once each for audit history; the live comparison hides them by date.
for (const id of ['mi-home-sweet-fha', 'mi-home-sweet-arm', 'mi-holiday-of-homes-closing-dec1']) {
  const offer = byId(id);
  Object.assign(offer, {
    checked,
    end: '2026-12-01',
    close: '2026-12-31',
    deadlineType: 'Contract deadline',
    access: 'Official M/I Homes terms rechecked December 2; the December 1 contract deadline passed and no official extension or replacement was found',
    source: 'https://www.mihomes.com/new-homes/north-carolina/charlotte-metro/incentives/lower-monthly-payments-2026',
  });
}

const lennarIds = ['lennar-cyber-week-fha-arm-dec6', 'lennar-cyber-week-closing-dec6'];
data.offers = data.offers.filter((offer) => !lennarIds.includes(offer.id));
data.offers.push(
  {
    id: 'lennar-cyber-week-fha-arm-dec6',
    b: 'Lennar',
    c: 'Cyber Week · select greater Charlotte homes',
    city: 'Charlotte metro · NC & SC',
    counties: [],
    offer: '4.500% FHA 5/1 ARM · 7.571% APR',
    tags: ['rate'],
    kind: 'official',
    source: 'https://www.lennar.com/new-homes/north-carolina/charlotte/promo/gallen_cyb26',
    sourceName: 'Lennar',
    detail: "Lennar's official Cyber Week page advertises a 4.500% starting rate and 7.571% APR on an FHA 5/1 adjustable-rate mortgage for select greater Charlotte homes. The starting rate applies for the first five years and may adjust annually afterward. Buyers must sign a purchase agreement November 30–December 6, 2026, close and fund by January 25, 2027, and finance through Lennar Mortgage. The public offer excludes stacking with other Lennar promotions. The page does not publish the ARM index, margin, adjustment caps, down-payment illustration, minimum credit score or complete eligible-address list, so those terms remain unavailable.",
    checked,
    published: null,
    start: '2026-11-30',
    end: '2026-12-06',
    close: '2027-01-25',
    rate: 4.5,
    apr: 7.571,
    amount: null,
    loan: 'FHA 5/1 ARM · first five years at 4.500% · annual adjustments afterward · other ARM assumptions unavailable',
    lender: 'Lennar Mortgage required',
    flags: [],
    terms: 'Contract Nov. 30–Dec. 6 · close/fund by Jan. 25, 2027 · select homes · Lennar Mortgage · no stacking',
    access: 'Full current official Cyber Week promotion and legal terms reviewed December 2',
    extraSources: [],
    deadlineType: 'Contract deadline',
    tag: 'rate',
  },
  {
    id: 'lennar-cyber-week-closing-dec6',
    b: 'Lennar',
    c: 'Cyber Week · select greater Charlotte homes',
    city: 'Charlotte metro · NC & SC',
    counties: [],
    offer: 'Up to $7,500 toward closing costs',
    tags: ['closing'],
    kind: 'official',
    source: 'https://www.lennar.com/new-homes/north-carolina/charlotte/promo/gallen_cyb26',
    sourceName: 'Lennar',
    detail: "Lennar's official Cyber Week page advertises up to $7,500 toward closing costs on select greater Charlotte homes. Buyers must sign a purchase agreement November 30–December 6, 2026, close and fund by January 25, 2027, and finance through Lennar Mortgage. The offer cannot be combined with other Lennar promotions. The page does not publish a complete list of eligible closing costs, contribution-limit illustration, down-payment requirement, minimum credit score or complete eligible-address list, so those fields remain unavailable.",
    checked,
    published: null,
    start: '2026-11-30',
    end: '2026-12-06',
    close: '2027-01-25',
    rate: null,
    apr: null,
    amount: 7500,
    loan: 'Closing-cost credit; loan assumptions beyond Lennar Mortgage requirement unavailable',
    lender: 'Lennar Mortgage required',
    flags: [],
    terms: 'Contract Nov. 30–Dec. 6 · close/fund by Jan. 25, 2027 · up to $7,500 · select homes · no stacking',
    access: 'Full current official Cyber Week promotion and legal terms reviewed December 2',
    extraSources: [],
    deadlineType: 'Contract deadline',
    tag: 'closing',
  },
);

Object.assign(byId('lennar-charlotte-community-status-nov23'), {
  checked,
  offer: 'Community update · 153 available homes · 23 communities',
  detail: "Lennar's current official Charlotte home-finder page reports 153 available homes across 23 communities. These are live builder-directory counts and not a sales total. Community-level sold-out history is not published in this directory, so no sold-out status is inferred from absence.",
  terms: '153 available homes · 23 communities · inventory snapshot, not sales evidence',
  access: 'Current official Charlotte home-finder directory reviewed December 2',
});

Object.assign(byId('eastwood-big-red-bow-rates-dec31'), {
  checked,
  offer: '3.99% rate + move-in package · APR and loan assumptions unavailable',
  detail: "Eastwood's current official Specials page headlines a 3.99% rate plus a move-in package in its Big Red Bow event for select Charlotte-area homes purchased by December 31, 2026. The same page identifies 16 participating Charlotte-area communities. It does not publish an APR, loan type or term, lender, minimum credit score, down payment, points, closing deadline, exact eligible homes or stacking rules, so those fields remain unavailable.",
  rate: 3.99,
  apr: null,
  loan: 'Promotional 3.99% headline; APR, loan type, term, score and down payment unavailable',
  terms: 'Purchase by Dec. 31 · select homes at 16 communities · 3.99% headline · financing assumptions unavailable',
  access: 'Full current official Specials page reviewed December 2',
});

Object.assign(byId('pulte-mallard-park-arm'), {
  checked,
  offer: '4.990% Conventional 7/6 ARM · 6.012%–6.033% APR on current examples · $10,000 savings on one visible home',
  detail: "Pulte's current official Mallard Park inventory displays a 4.990% Conventional 7/6 ARM with APRs from 6.012% to 6.033% on the visible examples. One current home also shows $10,000 in price savings. The rate is fixed for seven years and then adjusts every six months. Pulte Mortgage is required for the Builder Forward Commitment rate, and the published financing illustration uses a 780 FICO score. A universal contract deadline, closing deadline, complete eligible-homesite list, adjustment caps, index, margin, owner-occupancy rule and stacking terms remain unavailable.",
  apr: 6.012,
  amount: 10000,
  terms: 'Select quick move-ins · current visible examples 6.012%–6.033% APR · 780-score illustration · Pulte Mortgage/BFC · deadlines unavailable',
  access: 'Current official Mallard Park inventory and financing disclosures reviewed December 2',
});
Object.assign(byId('pulte-mallard-park-choice-20k'), {
  checked,
  kind: 'historical',
  offer: 'Unavailable: prior up to $20,000 buyer-choice incentive',
  end: '2026-12-01',
  detail: "The prior Mallard Park panel advertising up to $20,000 as the buyer's choice is not reproduced in the current official inventory reviewed December 2. Current pages show a separate $10,000 price saving on one visible home. The prior panel is retained for audit history and hidden from the current comparison; no replacement universal buyer-choice amount is inferred.",
  terms: 'Prior panel no longer reproduced · retained only for audit history',
  access: 'Current official Mallard Park inventory reviewed December 2; prior $20,000 buyer-choice panel not reproduced',
});

const triIds = ['tripointe-fha-321-current-dec2', 'tripointe-conventional-321-current-dec2'];
data.offers = data.offers.filter((offer) => !triIds.includes(offer.id));
data.offers.push(
  {
    id: 'tripointe-fha-321-current-dec2',
    b: 'Tri Pointe Homes',
    c: 'Context at Oakhurst · Seven Oaks · Grahym at Southbridge',
    city: 'Charlotte metro · NC & SC',
    counties: [],
    offer: '4.000% first year · 7.631% APR · FHA 30-year fixed 3/2/1 buydown',
    tags: ['rate'],
    kind: 'official',
    source: 'https://www.tripointehomes.com/promotions/nc/charlotte',
    sourceName: 'Tri Pointe Homes',
    detail: "Tri Pointe's current official Charlotte promotions directory advertises a 4.000% first-year rate with a 7.631% APR on an FHA 30-year fixed loan using a 3/2/1 temporary buydown at Context at Oakhurst, Seven Oaks and Grahym at Southbridge. The directory does not expose a current contract deadline, closing deadline, note rate after the temporary buydown, lender requirement, down-payment illustration, credit-score requirement, exact eligible homes or stacking rules. Those fields remain unavailable rather than being copied from expired November community disclosures.",
    checked,
    published: null,
    start: null,
    end: null,
    close: null,
    rate: 4,
    apr: 7.631,
    amount: null,
    loan: 'FHA 30-year fixed with 3/2/1 temporary buydown · current directory omits qualification assumptions',
    lender: 'Current directory does not state a required lender',
    flags: ['move'],
    terms: 'Current community-directory rate · deadline, down payment, score, lender and stacking unavailable',
    access: 'Current official Charlotte promotions directory reviewed December 2; expired November legal assumptions not reused',
    extraSources: [],
    deadlineType: 'Offer deadline',
    tag: 'rate',
  },
  {
    id: 'tripointe-conventional-321-current-dec2',
    b: 'Tri Pointe Homes',
    c: 'Ascend · Ross Farms',
    city: 'Charlotte metro · NC & SC',
    counties: [],
    offer: '4.490% first year · 8.127%–8.134% APR · Conventional 30-year fixed 3/2/1 buydown',
    tags: ['rate'],
    kind: 'official',
    source: 'https://www.tripointehomes.com/promotions/nc/charlotte',
    sourceName: 'Tri Pointe Homes',
    detail: "Tri Pointe's current official Charlotte promotions directory advertises a 4.490% first-year rate on a Conventional 30-year fixed loan using a 3/2/1 temporary buydown. The directory publishes an 8.134% APR for Ascend and an 8.127% APR for Ross Farms. It does not expose a current contract deadline, closing deadline, note rate after the temporary buydown, lender requirement, down-payment illustration, credit-score requirement, exact eligible homes or stacking rules. Those fields remain unavailable rather than being copied from expired November community disclosures.",
    checked,
    published: null,
    start: null,
    end: null,
    close: null,
    rate: 4.49,
    apr: 8.127,
    amount: null,
    loan: 'Conventional 30-year fixed with 3/2/1 temporary buydown · current directory omits qualification assumptions',
    lender: 'Current directory does not state a required lender',
    flags: ['move'],
    terms: 'Current community-directory rate · deadline, down payment, score, lender and stacking unavailable',
    access: 'Current official Charlotte promotions directory reviewed December 2; expired November legal assumptions not reused',
    extraSources: [],
    deadlineType: 'Offer deadline',
    tag: 'rate',
  },
);

Object.assign(byId('smith-ember-current-upgrades-15k'), {
  checked,
  kind: 'official',
  offer: 'Half off upgrades up to $20,000',
  end: null,
  close: null,
  detail: "Smith Douglas' current official Charlotte directory and Ember Glen page advertise half off upgrades up to $20,000. The current headline does not publish a contract or closing deadline, eligible homes, calculation method, lender requirement, financing conditions or stacking rules. The expired November legal footer is not reused for the current headline.",
  terms: 'Half off upgrades up to $20,000 · current deadline, eligible homes and stacking unavailable',
  access: 'Current official Charlotte directory and Ember Glen page reviewed December 2; expired November legal assumptions not reused',
});
Object.assign(byId('smith-cedar-current-21k'), {
  checked,
  kind: 'official',
  offer: 'Up to $21,000 toward closing costs',
  end: null,
  close: null,
  detail: "Smith Douglas' current official Charlotte directory and Cedar Meadows page advertise up to $21,000 toward closing costs. The current headline does not publish a contract or closing deadline, exact eligible homes, required lender/title/attorney conditions, rate, APR, down payment, credit score or stacking rules. The expired November legal footer is not reused for the current headline.",
  lender: 'Current headline does not identify a required lender',
  terms: 'Up to $21,000 closing costs · current deadline, eligibility and stacking unavailable',
  access: 'Current official Charlotte directory and Cedar Meadows page reviewed December 2; expired November legal assumptions not reused',
});
for (const id of ['smith-charlotte-community-status-current', 'smith-charlotte-arm-current', 'smith-charlotte-fixed-current', 'smith-rowe-current-9k', 'smith-dawson-vip-package-current', 'smith-paw-vip-pricing-current']) {
  byId(id).checked = checked;
  byId(id).access = `${byId(id).access.replace(/December 1/g, 'December 2')}`;
}

for (const id of ['mattamy-move-fha-arm-dec20', 'mattamy-move-closing-costs-dec20', 'taylor-coves-flex-cash-nov30']) {
  byId(id).checked = checked;
  byId(id).access = byId(id).access.replace(/December 1/g, 'December 2');
}

const ids = data.offers.map((offer) => offer.id);
if (ids.length !== new Set(ids).size) throw new Error('Duplicate offer IDs');
for (const id of ['mi-home-sweet-fha', 'mi-home-sweet-arm', 'david-weekley-charlotte-city-status-nov20', ...lennarIds, ...triIds]) {
  if (ids.filter((candidate) => candidate === id).length !== 1) throw new Error(`Duplicate or missing ${id}`);
}
fs.writeFileSync(offersPath, `${JSON.stringify(data, null, 2)}\n`);

const reviews = JSON.parse(fs.readFileSync(reviewsPath, 'utf8'));
const reportId = '2026-12-02T23:58:00-05:00';
reviews.reports = reviews.reports.filter((report) => report.checked_at !== reportId);
reviews.reports.push({
  checked_at: reportId,
  title: 'December 2 final official-source refresh',
  summary: "Published the December 2 final refresh. Lennar launched Cyber Week with a 4.500% FHA 5/1 ARM (7.571% APR) and up to $7,500 closing costs for select homes contracted through December 6. M/I's December 1 windows are expired with no official extension found. Eastwood now headlines a 3.99% rate, Pulte's current Mallard Park examples show 6.012%–6.033% APR, Tri Pointe's directory displays current community 3/2/1 rates without current qualification deadlines, and Smith Douglas currently advertises Ember Glen and Cedar Meadows headline incentives without renewed legal deadlines.",
  items: [
    {id:'lennar-cyber-week-fha-arm-dec6',builder:'Lennar',community:'Select greater Charlotte homes',change:'new',offer:'4.500% FHA 5/1 ARM · 7.571% APR',details:'Contract November 30–December 6; close and fund by January 25, 2027. Lennar Mortgage required; no stacking. ARM index, margin, caps, down payment, score and exact homes remain unavailable.',source:'https://www.lennar.com/new-homes/north-carolina/charlotte/promo/gallen_cyb26',source_name:'Lennar',evidence:'Full current official Cyber Week promotion and legal terms.',checked_date:checked,deadline:'Contract through 2026-12-06; close/fund by 2027-01-25',publication_date:null},
    {id:'lennar-cyber-week-closing-dec6',builder:'Lennar',community:'Select greater Charlotte homes',change:'new',offer:'Up to $7,500 toward closing costs',details:'Same contract and closing window; Lennar Mortgage required; no stacking. Complete eligible-cost and qualification assumptions remain unavailable.',source:'https://www.lennar.com/new-homes/north-carolina/charlotte/promo/gallen_cyb26',source_name:'Lennar',evidence:'Full current official Cyber Week promotion and legal terms.',checked_date:checked,deadline:'Contract through 2026-12-06; close/fund by 2027-01-25',publication_date:null},
    {id:'mi-dec1-expired-dec2',builder:'M/I Homes',community:'Charlotte metro',change:'expired',offer:'5.25% FHA / 4.875% Conventional 7/6 ARM / up to 3% closing costs',details:'The corrected December 1 contract deadline passed. No official extension or replacement was found; the records remain once each in history and are hidden from the current comparison.',source:'https://www.mihomes.com/new-homes/north-carolina/charlotte-metro/incentives/lower-monthly-payments-2026',source_name:'M/I Homes',evidence:'Current official incentive URL and published legal terms rechecked.',checked_date:checked,deadline:'Contract deadline 2026-12-01 passed; eligible closings by 2026-12-31',publication_date:null},
    {id:'eastwood-big-red-bow-rates-dec31',builder:'Eastwood Homes',community:'16 Charlotte-area communities',change:'changed',offer:'3.99% rate plus move-in package',details:'Current headline now supplies the rate. APR, loan type, lender, score, down payment, points, exact homes and stacking remain unavailable.',source:'https://www.eastwoodhomes.com/special-offers',source_name:'Eastwood Homes',evidence:'Full current official Specials page.',checked_date:checked,deadline:'Purchase by 2026-12-31',publication_date:null},
    {id:'pulte-mallard-park-arm',builder:'Pulte Homes',community:'Mallard Park',change:'changed',offer:'4.990% Conventional 7/6 ARM · 6.012%–6.033% APR',details:'Current visible examples now show this APR range; one current home shows $10,000 savings. Pulte Mortgage/BFC and a 780-score illustration are disclosed; universal deadlines remain unavailable.',source:'https://www.pulte.com/homes/north-carolina/charlotte/charlotte/mallard-park-211379',source_name:'Pulte Homes',evidence:'Current official community inventory and financing disclosures.',checked_date:checked,deadline:null,publication_date:null},
    {id:'tripointe-current-community-rates-dec2',builder:'Tri Pointe Homes',community:'Context, Seven Oaks, Grahym, Ascend and Ross Farms',change:'changed',offer:'Current directory shows 4.000% FHA / 7.631% APR and 4.490% Conventional / 8.127%–8.134% APR first-year rates',details:'Current directory rates are published without current contract or closing deadlines and without current qualification assumptions. Expired November disclosures were not reused.',source:'https://www.tripointehomes.com/promotions/nc/charlotte',source_name:'Tri Pointe Homes',evidence:'Current official Charlotte promotions directory.',checked_date:checked,deadline:null,publication_date:null},
    {id:'smith-current-headlines-dec2',builder:'Smith Douglas Homes',community:'Ember Glen and Cedar Meadows',change:'changed',offer:'Half off upgrades up to $20,000 / up to $21,000 closing costs',details:'Current headlines remain visible, but renewed legal deadlines and detailed qualification conditions are unavailable. Expired November assumptions were not reused.',source:'https://www.smithdouglas.com/communities/charlotte-nc',source_name:'Smith Douglas Homes',evidence:'Current official Charlotte directory and community pages.',checked_date:checked,deadline:null,publication_date:null},
  ],
});
fs.writeFileSync(reviewsPath, `${JSON.stringify(reviews, null, 2)}\n`);
