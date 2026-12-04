import fs from 'node:fs';

const offersPath = new URL('../research/offers-2026-11-23.json', import.meta.url);
const reviewsPath = new URL('../research/reviews.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(offersPath, 'utf8'));
const checked = '2026-12-03';
const byId = (id) => {
  const row = data.offers.find((offer) => offer.id === id);
  if (!row) throw new Error(`Missing offer ${id}`);
  return row;
};

data.reviewed = checked;
data.method = 'Current official builder pages and current search-indexed official builder listings only. Third-party claims are excluded; unavailable terms are not inferred. Final official-source verification completed December 3, 2026.';

// Preserve the corrected December 1 M/I records once each as expired audit
// history. The current official page replaces them with a fixed FHA offer and
// a matching closing-cost record; the former 7/6 ARM did not carry forward.
for (const id of ['mi-home-sweet-fha', 'mi-home-sweet-arm', 'mi-holiday-of-homes-closing-dec1']) {
  Object.assign(byId(id), {
    checked,
    end: '2026-12-01',
    close: '2026-12-31',
    deadlineType: 'Contract deadline',
    access: 'Official M/I Homes December 1 terms retained once for audit history; the current Lower Payments page replaced this window',
  });
}
const currentMiIds = ['mi-lower-payments-fha-jan6', 'mi-lower-payments-closing-jan6'];
data.offers = data.offers.filter((offer) => !currentMiIds.includes(offer.id));
data.offers.push(
  {
    id: 'mi-lower-payments-fha-jan6', b: 'M/I Homes',
    c: 'Lower Payments · select Charlotte quick move-in homes', city: 'Charlotte metro · NC & SC', counties: [],
    offer: '5.25% FHA fixed · 6.039% APR', tags: ['rate'], kind: 'official',
    source: 'https://www.mihomes.com/new-homes/north-carolina/charlotte-metro/incentives/lower-payments', sourceName: 'M/I Homes',
    detail: "M/I Homes' current Lower Payments page advertises a 5.25% fixed rate and 6.039% APR on a 30-year FHA loan for select quick move-in homes. The illustration uses a $350,000 sales price, $337,750 base loan, $343,660 financed amount including 1.75% upfront FHA mortgage insurance, 3.5% down and a minimum 640 credit score. The home must be the buyer's primary residence, the loan application is due within 48 hours after contract, FHA county loan limits apply, and M/I Financial is required. New contracts must be written by January 6, 2027 and close by January 29, 2027. The prior Conventional 7/6 ARM is not reproduced on the current page and is not carried forward.",
    checked, published: null, start: '2026-11-09', end: '2027-01-06', close: '2027-01-29',
    rate: 5.25, apr: 6.039, amount: null,
    loan: 'FHA 30-year fixed · 3.5% down · minimum 640 score · owner occupied',
    lender: 'M/I Financial required', flags: ['move'],
    terms: 'Contract by Jan. 6 · close by Jan. 29, 2027 · select QMI · apply within 48 hours · 3.5% down / 640 score · primary residence',
    access: 'Full current official Lower Payments promotion and legal terms reviewed December 3', extraSources: [], deadlineType: 'Contract deadline', tag: 'rate',
  },
  {
    id: 'mi-lower-payments-closing-jan6', b: 'M/I Homes',
    c: 'Lower Payments · eligible Charlotte communities', city: 'Charlotte metro · NC & SC', counties: [],
    offer: 'Up to 3% of base price toward allowable closing costs', tags: ['closing'], kind: 'official',
    source: 'https://www.mihomes.com/new-homes/north-carolina/charlotte-metro/incentives/lower-payments', sourceName: 'M/I Homes',
    detail: "M/I Homes' current Lower Payments page advertises up to 3% of base price toward allowable closing costs when using M/I Financial. Eligible uses include allowable closing costs, prepaids, discount points, rate-lock extensions, a rate buydown, HOA dues and capital-contribution fees. Home-inspection, radon-inspection and other buyer-elected transaction fees are excluded, and the credit cannot be used as a price reduction. The seller contribution remains subject to lender limits of 3% to 6%; the buyer remains responsible for the down payment and any upfront mortgage insurance. Contracts must be written by January 6, 2027 and close by January 29, 2027.",
    checked, published: null, start: null, end: '2027-01-06', close: '2027-01-29',
    rate: null, apr: null, amount: null,
    loan: 'Closing-cost contribution; amount varies by home and community', lender: 'M/I Financial required', flags: [],
    terms: 'Contract by Jan. 6 · close by Jan. 29, 2027 · up to 3% of base price · lender and agency contribution limits apply',
    access: 'Full current official Lower Payments promotion and legal terms reviewed December 3', extraSources: [], deadlineType: 'Contract deadline', tag: 'closing',
  },
);

// Eastwood's current Specials page says only “below-market interest rates.”
// Its older exact 3.99% page required a December 1 closing and is historical.
Object.assign(byId('eastwood-big-red-bow-rates-dec31'), {
  checked,
  offer: 'Below-market interest rates · exact rate and APR unavailable',
  detail: "Eastwood's current official Specials page advertises below-market interest rates for select Charlotte-area homes purchased by December 31, 2026, but it does not publish an exact rate, APR, loan type, term, lender, minimum credit score, down payment, points, closing deadline, exact eligible homes or stacking rules. The older 3.99% page required closing by December 1 and is retained only as historical evidence.",
  rate: null, apr: null,
  loan: 'Below-market-rate headline; exact rate, APR and qualification assumptions unavailable',
  terms: 'Purchase by Dec. 31 · select Charlotte-area homes · exact rate, APR and financing assumptions unavailable',
  access: 'Full current official Specials page reviewed December 3; expired exact-rate page not reused',
});
for (const id of ['eastwood-charlotte-move-in-package', 'eastwood-big-red-bow-design-dec31', 'eastwood-big-red-bow-package-dec31']) {
  byId(id).checked = checked;
  byId(id).access = 'Full current official Specials page reviewed December 3';
}
Object.assign(byId('eastwood-charlotte-appliance-package-11-current'), {
  checked,
  kind: 'historical',
  offer: 'Unavailable: prior Fairways at Springlake appliance package',
  end: '2026-12-02',
  detail: "The current Eastwood Specials page no longer reproduces the prior Fairways at Springlake refrigerator, washer and dryer panel. It is retained once for audit history and hidden from the current comparison. Current package panels remain separately listed for the seven named Charlotte-area communities and Founders Landing.",
  terms: 'Prior panel not reproduced on the current official Specials page',
  access: 'Current official Specials page reviewed December 3; prior Fairways panel not reproduced',
});

for (const id of ['lennar-cyber-week-fha-arm-dec6', 'lennar-cyber-week-closing-dec6']) {
  byId(id).checked = checked;
  byId(id).access = 'Full current official Cyber Week promotion and legal terms reviewed December 3';
}
Object.assign(byId('lennar-cyber-week-fha-arm-dec6'), {
  detail: "Lennar's official Cyber Week page advertises a 4.500% starting rate and 7.571% APR on an FHA 5/1 adjustable-rate mortgage for select greater Charlotte homes. The illustration uses a $320,000 purchase price, minimum 3.5% down, minimum 680 credit score, owner occupancy and applicable FHA loan limits. The starting rate applies for the first five years and may adjust annually afterward. Buyers must sign November 30–December 6, 2026, close and fund by January 25, 2027, and use Lennar Mortgage for the incentive. The locked pool is limited and the offer cannot be stacked. The public page does not publish the ARM index, margin or adjustment caps.",
  loan: 'FHA 5/1 ARM · 3.5% down · minimum 680 score · owner occupied · annual adjustments after year five',
  terms: 'Contract Nov. 30–Dec. 6 · close/fund by Jan. 25, 2027 · select homes · Lennar Mortgage · limited funds · no stacking',
});
Object.assign(byId('lennar-cyber-week-closing-dec6'), {
  detail: "Lennar's official Cyber Week page advertises up to $7,500 toward closing costs, excluding prepaids, on select greater Charlotte homes. Buyers must sign November 30–December 6, 2026, close and fund by January 25, 2027, and use Lennar Mortgage for the incentive. North Carolina affiliated-lender credits are limited to 3% of the purchase price, which may reduce the usable credit. The locked pool is limited and the offer cannot be stacked. The public page does not publish a complete eligible-address list.",
  loan: 'Closing-cost credit excludes prepaids · North Carolina affiliated-lender limit may reduce usable amount',
  terms: 'Contract Nov. 30–Dec. 6 · close/fund by Jan. 25, 2027 · up to $7,500 excluding prepaids · Lennar Mortgage · 3% NC affiliated-lender cap · no stacking',
});

Object.assign(byId('pulte-mallard-park-arm'), {
  checked,
  offer: '4.990% Conventional 7/6 ARM · 6.033% APR · $10,000 headline savings',
  detail: "Pulte's current official Mallard Park page displays a 4.990% Conventional 7/6 ARM with a 6.033% APR and a $10,000 savings headline. The rate is fixed for seven years and then adjusts every six months. Pulte Mortgage is required for the Builder Forward Commitment rate, and the published financing illustration uses a 780 FICO score and 20% down for conventional financing. The page separately displays home-specific price changes that can differ from the headline. A universal buyer contract deadline, closing deadline, complete eligible-home list, adjustment caps, index, margin, owner-occupancy rule and stacking terms remain unavailable.",
  apr: 6.033, amount: 10000,
  terms: 'Select quick move-ins · 6.033% APR · 780-score / 20%-down conventional illustration · Pulte Mortgage/BFC · buyer deadlines unavailable',
  access: 'Current official Mallard Park page and financing disclosures reviewed December 3',
});

Object.assign(byId('tripointe-fha-321-current-dec2'), {
  checked,
  c: 'Camryn at Southbridge · Context at Oakhurst · Seven Oaks',
  source: 'https://www.tripointehomes.com/promotion/sc/charlotte',
  detail: "Tri Pointe's current official Charlotte promotions directory advertises a 4.000% first-year rate with a 7.631% APR on an FHA 30-year fixed loan using a 3/2/1 temporary buydown at Camryn at Southbridge, Context at Oakhurst and Seven Oaks. The current directory does not publish a contract deadline, closing deadline, permanent note rate, lender requirement, down-payment illustration, credit-score requirement, exact eligible homes or stacking rules; those fields remain unavailable.",
  access: 'Current official Charlotte promotions directory reviewed December 3; expired November legal assumptions not reused',
});
Object.assign(byId('tripointe-conventional-321-current-dec2'), {
  checked,
  source: 'https://www.tripointehomes.com/promotion/sc/charlotte',
  access: 'Current official Charlotte promotions directory reviewed December 3; expired November legal assumptions not reused',
});

// Keep the specific Weekley 7%-up-to-$40k card and retire the duplicate generic
// directory card. The current city page now shows one Final Opportunities entry.
byId('david-weekley-anniversary-40k-november').checked = checked;
byId('david-weekley-preferred-lender-5k').checked = checked;
for (const id of ['david-weekley-hardy-pond-design-20k', 'david-weekley-whitley-design-20k']) byId(id).checked = checked;
Object.assign(byId('david-weekley-charlotte-40k-current'), {
  checked,
  kind: 'historical',
  end: '2026-12-02',
  offer: 'Duplicate directory headline archived · see specific 7% / $40,000 offer',
  detail: 'The Charlotte directory headline points to the same current 50th-anniversary savings program already represented by the specific 7%-of-price, maximum-$40,000 record. This generic duplicate is retained once in history and hidden from the live comparison.',
  terms: 'Duplicate current headline; specific sourced offer retained',
  access: 'Current official Charlotte directory and specific promotion reviewed December 3',
});
Object.assign(byId('david-weekley-charlotte-city-status-nov20'), {
  checked,
  offer: 'Community update · 3 Now Selling · 3 Coming Soon · 1 Final Opportunities · no current Sold Out label',
  detail: "David Weekley's current Charlotte city page lists Central Living at Craig, River District Excursion and Westwood Reserve as Now Selling; Brightside Townes, McAlpine Place and The Retreat at Steele Creek as Coming Soon; and River District Pioneer as Final Opportunities. No current Charlotte entry is labeled Sold Out.",
  terms: '3 Now Selling · 3 Coming Soon · 1 Final Opportunities · no current Sold Out label',
  access: 'Current official Charlotte city directory reviewed December 3',
});

Object.assign(byId('drhorton-charlotte-community-status'), {
  checked,
  offer: 'Community update · 30 inventory communities · 254 inventory homes · regional directory 350 homes · Falls Cove Sold Out',
  detail: "D.R. Horton's current official inventory page reports 30 communities and 254 available homes while its broader Charlotte regional directory separately reports 350 homes. The official pages therefore remain in conflict and both figures are preserved. The regional directory labels Sonoma Hills and Reedy Creek Preserve Final Opportunities and Ashenwood Commons Coming Soon; the current Falls Cove page and Mooresville directory label Falls Cove Sold Out.",
  terms: '30 communities · 254 inventory homes / 350 on broader regional directory · 2 Final Opportunities · Ashenwood Coming Soon · Falls Cove Sold Out',
  access: 'Current official inventory, regional directory and Falls Cove status pages reviewed December 3',
});

Object.assign(byId('drb-charlotte-community-status-current'), {
  checked,
  detail: "DRB's current official Charlotte directory lists 14 communities. River Point and Withrow Heights remain active listings and Leigh Park remains labeled Final Opportunity. No listed Charlotte community is labeled Sold Out in the current directory, so none is inferred.",
  access: 'Current official Charlotte community directory reviewed December 3',
});
Object.assign(byId('drb-charlotte-fha-arm-current'), {
  checked,
  kind: 'historical', end: '2026-12-02',
  offer: 'Unavailable: prior 4.99% FHA 5/1 ARM · 6.679% APR',
  detail: "DRB's current official Charlotte directory does not reproduce the prior 4.99% FHA 5/1 ARM / 6.679% APR terms. The prior record is retained once for audit history and hidden from the current comparison; no replacement exact rate is inferred.",
  terms: 'Prior exact-rate panel not reproduced in the current official directory',
  access: 'Current official Charlotte directory reviewed December 3; prior exact-rate terms not reproduced',
});

Object.assign(byId('smith-charlotte-community-status-current'), {
  checked,
  detail: "Smith Douglas' current official Charlotte directory lists 14 communities: eight selling or Grand Opening, four Coming Soon, and two Sold Out (Country Club Village and Hickory Glen). Current availability remains 36 homes. No sold-out status is inferred beyond the builder's labels.",
  access: 'Current official Charlotte directory reviewed December 3',
});
for (const id of ['smith-charlotte-arm-current', 'smith-ember-current-upgrades-15k', 'smith-cedar-current-21k', 'smith-rowe-current-9k', 'smith-dawson-vip-package-current']) {
  byId(id).checked = checked;
  byId(id).access = byId(id).access.replace(/December 2/g, 'December 3');
}

for (const id of ['mattamy-move-fha-arm-dec20', 'mattamy-move-closing-costs-dec20']) {
  byId(id).checked = checked;
  byId(id).access = byId(id).access.replace(/December 2/g, 'December 3');
}
Object.assign(byId('taylor-charlotte-community-status'), {
  checked,
  access: 'Current official Charlotte community directory reviewed December 3',
});
Object.assign(byId('true-charlotte-community-status-current'), {
  checked,
  access: 'Current official Charlotte community pages reviewed December 3',
});

const ids = data.offers.map((offer) => offer.id);
if (ids.length !== new Set(ids).size) throw new Error('Duplicate offer IDs');
for (const id of [
  'mi-home-sweet-fha', 'mi-home-sweet-arm', ...currentMiIds,
  'david-weekley-anniversary-40k-november', 'david-weekley-charlotte-city-status-nov20',
  'lennar-cyber-week-fha-arm-dec6', 'lennar-cyber-week-closing-dec6',
  'tripointe-fha-321-current-dec2', 'tripointe-conventional-321-current-dec2',
]) {
  if (ids.filter((candidate) => candidate === id).length !== 1) throw new Error(`Duplicate or missing ${id}`);
}
fs.writeFileSync(offersPath, `${JSON.stringify(data, null, 2)}\n`);

const reviews = JSON.parse(fs.readFileSync(reviewsPath, 'utf8'));
const reportId = '2026-12-03T23:57:00-05:00';
reviews.reports = reviews.reports.filter((report) => report.checked_at !== reportId);
reviews.reports.push({
  checked_at: reportId,
  title: 'December 3 final official-source refresh',
  summary: "Published the December 3 refresh. M/I replaced its expired December 1 window with a 5.25% FHA fixed offer and up to 3% closing costs through January 6; the prior ARM remains expired. Eastwood's current page now says only below-market rates, so the unsupported active 3.99% headline was removed. Lennar's full 3.5%-down, 680-score and credit-limit assumptions are now published. Pulte, Tri Pointe, Weekley, Smith Douglas, D.R. Horton, DRB, Mattamy, Taylor Morrison and True Homes records were aligned to current official pages.",
  items: [
    {id:'mi-lower-payments-fha-jan6',builder:'M/I Homes',community:'Select Charlotte quick move-in homes',change:'new',offer:'5.25% FHA fixed · 6.039% APR',details:'Contract by January 6 and close by January 29, 2027. 3.5% down, minimum 640 score, owner occupancy, 48-hour loan application and M/I Financial required. The prior Conventional ARM did not carry forward.',source:'https://www.mihomes.com/new-homes/north-carolina/charlotte-metro/incentives/lower-payments',source_name:'M/I Homes',evidence:'Full current official promotion and legal terms.',checked_date:checked,deadline:'Contract by 2027-01-06; close by 2027-01-29',publication_date:null},
    {id:'mi-lower-payments-closing-jan6',builder:'M/I Homes',community:'Eligible Charlotte communities',change:'new',offer:'Up to 3% of base price toward allowable closing costs',details:'M/I Financial required; eligible and excluded uses, lender contribution limits and buyer-paid items are preserved.',source:'https://www.mihomes.com/new-homes/north-carolina/charlotte-metro/incentives/lower-payments',source_name:'M/I Homes',evidence:'Full current official promotion and legal terms.',checked_date:checked,deadline:'Contract by 2027-01-06; close by 2027-01-29',publication_date:null},
    {id:'eastwood-big-red-bow-rates-dec31',builder:'Eastwood Homes',community:'Charlotte-area select homes',change:'changed',offer:'Below-market interest rates · exact rate and APR unavailable',details:'The current Specials page does not publish 3.99%. The older exact-rate page required a December 1 closing and remains historical only.',source:'https://www.eastwoodhomes.com/special-offers',source_name:'Eastwood Homes',evidence:'Current official Specials page plus expired exact-rate page.',checked_date:checked,deadline:'Purchase by 2026-12-31',publication_date:null},
    {id:'lennar-cyber-week-terms-dec3',builder:'Lennar',community:'Select greater Charlotte homes',change:'changed',offer:'4.500% FHA 5/1 ARM · 7.571% APR + up to $7,500 closing costs',details:'Full official assumptions now include 3.5% down, minimum 680 score, owner occupancy, limited funds, no stacking, credit excluding prepaids and the North Carolina 3% affiliated-lender cap.',source:'https://www.lennar.com/new-homes/north-carolina/charlotte/promo/gallen_cyb26',source_name:'Lennar',evidence:'Full current official Cyber Week legal terms.',checked_date:checked,deadline:'Contract through 2026-12-06; close/fund by 2027-01-25',publication_date:null},
    {id:'pulte-mallard-park-arm',builder:'Pulte Homes',community:'Mallard Park',change:'changed',offer:'4.990% Conventional 7/6 ARM · 6.033% APR · $10,000 headline savings',details:'Current page supports 6.033% APR; the earlier range was removed. Pulte Mortgage/BFC, 780-score and 20%-down conventional assumptions are shown; buyer deadlines remain unavailable.',source:'https://www.pulte.com/homes/north-carolina/charlotte/charlotte/mallard-park-211379',source_name:'Pulte Homes',evidence:'Current official community and financing disclosures.',checked_date:checked,deadline:null,publication_date:null},
    {id:'community-status-dec3',builder:'Multiple tracked builders',community:'Charlotte metro',change:'changed',offer:'Current builder-directory statuses refreshed',details:'Weekley now shows three Now Selling, three Coming Soon and one Final Opportunities entry. D.R. Horton shows 254 inventory homes while its broader directory shows 350; Falls Cove remains Sold Out. Smith Douglas remains 14 communities with two Sold Out.',source:'https://www.davidweekleyhomes.com/new-homes/nc/charlotte/charlotte',source_name:'David Weekley Homes',evidence:'Current official builder directories.',checked_date:checked,deadline:null,publication_date:null},
  ],
});
fs.writeFileSync(reviewsPath, `${JSON.stringify(reviews, null, 2)}\n`);
