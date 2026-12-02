import fs from 'node:fs';

const offersPath = new URL('../research/offers-2026-11-23.json', import.meta.url);
const reviewsPath = new URL('../research/reviews.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(offersPath, 'utf8'));
const checked = '2026-12-01';
const byId = (id) => {
  const row = data.offers.find((offer) => offer.id === id);
  if (!row) throw new Error(`Missing offer ${id}`);
  return row;
};

data.reviewed = checked;
data.method = 'Current official builder pages and current search-indexed official builder listings only. Third-party claims are excluded; unavailable terms are not inferred. Late official-source verification completed December 1, 2026.';

// M/I's published legal dates remain December 1 for contract and December 31
// for closing. Keep the shared static/client records exact and unique.
for (const id of ['mi-home-sweet-fha', 'mi-home-sweet-arm', 'mi-holiday-of-homes-closing-dec1']) {
  Object.assign(byId(id), {
    checked,
    end: '2026-12-01',
    close: '2026-12-31',
    deadlineType: 'Contract deadline',
    access: 'Full current official M/I Homes Charlotte incentive and legal terms reverified late December 1',
    source: 'https://www.mihomes.com/new-homes/north-carolina/charlotte-metro/incentives/lower-monthly-payments-2026',
  });
}

// Mattamy published a new MOVE window on December 1. Keep the financing and
// closing-cost promises separate so the amount/cap gap is not hidden.
const mattamyIds = ['mattamy-move-fha-arm-dec20', 'mattamy-move-closing-costs-dec20'];
data.offers = data.offers.filter((offer) => !mattamyIds.includes(offer.id));
data.offers.push(
  {
    id: 'mattamy-move-fha-arm-dec20',
    b: 'Mattamy Homes',
    c: 'MOVE Savings Event · select quick move-in homes',
    city: 'Charlotte metro · NC & SC',
    counties: [],
    offer: '4.875% FHA 5/1 ARM · 6.619% APR',
    tags: ['financing'],
    kind: 'official',
    source: 'https://mattamyhomes.com/north-carolina/charlotte/promos/move',
    sourceName: 'Mattamy Homes',
    detail: "Mattamy's current MOVE Savings Event advertises a 4.875% starting rate and 6.619% APR on a 30-year FHA 5/1 ARM for select Charlotte quick move-in homes. The illustration uses a $472,000 purchase price, $463,450 loan, 3.5% down, a 680 median credit score, owner occupancy and upfront FHA mortgage insurance. The initial rate applies for 60 months, then may adjust annually using the 30-Day Average Treasury Rate index plus a 2.00% margin, with a 1% first-adjustment cap, 1% annual caps and a 5% lifetime cap to a 9.875% maximum. Contracts must be entered December 1–20, 2026 and eligible homes must close by January 31, 2027. Buyers must pre-apply before submitting an offer, finance through Mattamy Home Funding and use Mattamy Homes Title Insurance Agency. The rate uses a limited locked pool of funds; rewrites, transfers, prior canceled contracts and general stacking are excluded.",
    checked,
    published: null,
    start: '2026-12-01',
    end: '2026-12-20',
    close: '2027-01-31',
    rate: 4.875,
    apr: 6.619,
    amount: null,
    loan: 'FHA 30-year 5/1 ARM · 3.5% down illustration · 680 median score · owner occupied',
    lender: 'Mattamy Home Funding required for the promotion',
    flags: [],
    terms: 'Contract Dec. 1–20 · close by Jan. 31, 2027 · select QMI · 3.5% down / 680-score illustration · pre-apply · limited funds · no general stacking',
    access: 'Full current official MOVE promotion and legal terms reviewed late December 1',
    extraSources: [],
    deadlineType: 'Contract deadline',
    tag: 'financing',
  },
  {
    id: 'mattamy-move-closing-costs-dec20',
    b: 'Mattamy Homes',
    c: 'MOVE Savings Event · select quick move-in homes',
    city: 'Charlotte metro · NC & SC',
    counties: [],
    offer: 'All eligible closing costs covered · public dollar cap unavailable',
    tags: ['closing'],
    kind: 'official',
    source: 'https://mattamyhomes.com/north-carolina/charlotte/promos/move',
    sourceName: 'Mattamy Homes',
    detail: "Mattamy's MOVE headline says all closing costs are covered, including lender, title, government, appraisal and credit-report fees. The legal terms exclude attorneys' fees other than the designated closing agent, HOA fees and assessments, and any cost prohibited by the lender or law. Up to 1% of the incentive may be applied to discount points; unused credit is forfeited. The page does not publish a dollar amount or universal contribution cap, so neither is inferred. Contracts must be entered December 1–20, 2026 and eligible homes must close by January 31, 2027. Buyers must pre-apply before submitting an offer, finance through Mattamy Home Funding and use Mattamy Homes Title Insurance Agency. Maximum seller-contribution rules apply; rewrites, transfers, prior canceled contracts and general stacking are excluded.",
    checked,
    published: null,
    start: '2026-12-01',
    end: '2026-12-20',
    close: '2027-01-31',
    rate: 4.875,
    apr: 6.619,
    amount: null,
    loan: 'Promotion paired with the FHA 5/1 ARM; public closing-cost amount unavailable',
    lender: 'Mattamy Home Funding and Mattamy Homes Title Insurance Agency required',
    flags: ['amount unavailable'],
    terms: 'Contract Dec. 1–20 · close by Jan. 31, 2027 · eligible closing costs only · public dollar cap unavailable · no HOA/assessments · unused credit forfeited',
    access: 'Full current official MOVE promotion and legal terms reviewed late December 1',
    extraSources: [],
    deadlineType: 'Contract deadline',
    tag: 'closing',
  },
);

Object.assign(byId('mattamy-charlotte-community-status-dec1'), {
  checked,
  offer: 'Community update · 13 communities · 94 quick move-in homes · Townes at Wade Ardrey Final Opportunities',
  detail: "Mattamy's current official Charlotte market page reports 94 quick move-in homes across 13 communities. Townes at Wade Ardrey is labeled Final Opportunities; the other published community entries are labeled Now Selling. No community is labeled Sold Out on the current market page, so a sold-out status is not inferred from absence.",
  terms: '13 communities · 94 quick move-ins · one Final Opportunities community · no current Sold Out label',
  access: 'Current official Charlotte market directory reviewed late December 1',
});

Object.assign(byId('lennar-charlotte-community-status-nov23'), {
  checked,
  offer: 'Community update · 103 move-in-ready and quick-move-in homes',
  detail: "Lennar's current official Charlotte market page reports 103 move-in-ready and quick-move-in homes. Current total available-home and community counts are not consistently rendered in the public page text, so they remain unavailable rather than inferred. This is a builder-directory inventory snapshot, not a sales total.",
  terms: '103 move-in-ready and quick-move-in homes · current total community count unavailable',
  access: 'Current official Charlotte market page reviewed late December 1',
});

// Taylor Morrison's principal headline and controlling legal window now show
// December 31 / June 30, 2027. Preserve the stale September fragment as a
// conflict instead of treating the entire offer as expired.
Object.assign(byId('taylor-coves-flex-cash-nov30'), {
  checked,
  offer: 'Up to $10,500 golf-cart voucher, Flex Cash OR financing incentive',
  end: '2026-12-31',
  close: '2027-06-30',
  amount: 10500,
  detail: "Taylor Morrison's current Coves on Lake Wylie headline and principal legal terms offer up to $10,500 as one alternative use: a golf-cart voucher, Flex Cash for eligible to-be-built options, quick-move-in price reduction or lot premium, or a financing/closing-cost incentive. The voucher and non-financing Flex Cash do not require Taylor Morrison Home Funding and are available with eligible conventional financing or cash; financing uses require pre-application, the affiliated lender and seller-selected closing agent. Principal legal terms state agreements through December 31, 2026 and closing by June 30, 2027. An embedded financing paragraph still contains a stale September 30 fragment, so that conflict is flagged and no rate, APR, loan type, score or down-payment assumption is inferred. One maximum allocation applies; uses are not additive and general stacking is excluded.",
  terms: 'Principal legal: contract through Dec. 31 · close by June 30, 2027 · choose one use up to $10,500 · stale September fragment remains in financing text',
  access: 'Full current official community promotion and legal terms reviewed late December 1; date conflict flagged',
  flags: ['conflicting date fragment'],
  deadlineType: 'Contract deadline',
});

const ids = data.offers.map((offer) => offer.id);
if (ids.length !== new Set(ids).size) throw new Error('Duplicate offer IDs');
for (const id of ['mi-home-sweet-fha', 'mi-home-sweet-arm', 'mattamy-move-fha-arm-dec20', 'mattamy-move-closing-costs-dec20', 'david-weekley-charlotte-city-status-nov20']) {
  if (ids.filter((candidate) => candidate === id).length !== 1) throw new Error(`Duplicate or missing ${id}`);
}
fs.writeFileSync(offersPath, `${JSON.stringify(data, null, 2)}\n`);

const reviews = JSON.parse(fs.readFileSync(reviewsPath, 'utf8'));
const reportId = '2026-12-01T23:56:10-05:00';
reviews.reports = reviews.reports.filter((report) => report.checked_at !== reportId);
reviews.reports.push({
  checked_at: reportId,
  title: 'December 1 late official-source refresh',
  summary: "Published a late December 1 refresh. Mattamy launched a new 4.875% FHA 5/1 ARM (6.619% APR) with eligible closing costs covered for select quick move-ins contracted December 1–20 and closed by January 31, 2027. Taylor Morrison's Coves offer is active through December 31 under the principal legal terms, with a stale September fragment still flagged. Current inventory snapshots changed to 94 Mattamy quick move-ins and 103 Lennar quick move-ins. M/I's corrected December 1 contract deadline remains the final advertised day; eligible homes close by December 31.",
  items: [
    {id:'mattamy-move-fha-arm-dec20',builder:'Mattamy Homes',community:'Select Charlotte quick move-in homes',change:'new',offer:'4.875% FHA 5/1 ARM · 6.619% APR',details:'New December 1–20 contract window; close by January 31, 2027. 3.5% down and 680-score illustration; owner occupied; pre-apply; Mattamy Home Funding and title agency required; limited pool and no general stacking.',source:'https://mattamyhomes.com/north-carolina/charlotte/promos/move',source_name:'Mattamy Homes',evidence:'Full current official promotion and legal terms.',checked_date:checked,deadline:'Contract 2026-12-01–2026-12-20; close 2027-01-31',publication_date:null,compared_to:'No active Mattamy Charlotte financing card'},
    {id:'mattamy-move-closing-costs-dec20',builder:'Mattamy Homes',community:'Select Charlotte quick move-in homes',change:'new',offer:'All eligible closing costs covered · public dollar cap unavailable',details:'Eligible lender, title, government, appraisal and credit-report fees; listed exclusions preserved. Up to 1% may go to discount points; unused credit is forfeited.',source:'https://mattamyhomes.com/north-carolina/charlotte/promos/move',source_name:'Mattamy Homes',evidence:'Full current official promotion and legal terms.',checked_date:checked,deadline:'Contract 2026-12-01–2026-12-20; close 2027-01-31',publication_date:null,compared_to:'No active Mattamy Charlotte closing-cost card'},
    {id:'taylor-coves-flex-cash-nov30',builder:'Taylor Morrison',community:'The Coves on Lake Wylie',change:'changed',offer:'Up to $10,500 voucher, Flex Cash OR financing incentive',details:'Principal headline/legal terms now show agreements through December 31 and close by June 30, 2027. A stale September fragment remains in the financing paragraph and is flagged.',source:'https://www.taylormorrison.com/nc/charlotte/charlotte/the-coves-on-lake-wylie',source_name:'Taylor Morrison',evidence:'Full current official community promotion and legal terms.',checked_date:checked,deadline:'Principal legal: contract through 2026-12-31; close 2027-06-30',publication_date:null,compared_to:'Incorrectly expired comparison card'},
    {id:'mattamy-charlotte-community-status-dec1',builder:'Mattamy Homes',community:'Charlotte market',change:'changed',offer:'13 communities · 94 quick move-in homes',details:'Current official directory decreased from the earlier 97-home snapshot. Townes at Wade Ardrey remains Final Opportunities; no current Sold Out label.',source:'https://mattamyhomes.com/north-carolina/charlotte',source_name:'Mattamy Homes',evidence:'Current official market directory.',checked_date:checked,deadline:null,publication_date:null,compared_to:'97 quick move-ins'},
    {id:'lennar-charlotte-community-status-nov23',builder:'Lennar',community:'Charlotte market',change:'changed',offer:'103 move-in-ready and quick-move-in homes',details:'Current official market page now publishes 103 quick move-ins. Total home and community counts remain unavailable in the rendered page text.',source:'https://www.lennar.com/new-homes/north-carolina/charlotte',source_name:'Lennar',evidence:'Current official market page.',checked_date:checked,deadline:null,publication_date:null,compared_to:'104 quick move-ins'},
    {id:'mi-final-day-dec1-late',builder:'M/I Homes',community:'Charlotte metro',change:'unchanged',offer:'5.25% FHA fixed / 4.875% Conventional 7/6 ARM / up to 3% closing costs',details:'The corrected December 1 contract deadline remains the final advertised day; eligible homes must close by December 31. Static and client records stay aligned and unique.',source:'https://www.mihomes.com/new-homes/north-carolina/charlotte-metro/incentives/lower-monthly-payments-2026',source_name:'M/I Homes',evidence:'Full current official promotion and legal terms.',checked_date:checked,deadline:'Contract 2026-12-01; close 2026-12-31',publication_date:null,compared_to:'December 1 morning refresh'},
  ],
});
fs.writeFileSync(reviewsPath, `${JSON.stringify(reviews, null, 2)}\n`);
