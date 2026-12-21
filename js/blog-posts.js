/*
 * RPM BLOG POST REGISTRY
 * ======================
 * Single source of truth for all blog posts on rpmglobalexports.com.
 * Both blogs/index.html and the homepage read from this file.
 *
 * CACHING: GitHub Pages serves this file with a 10-minute browser cache
 * (max-age=600). Adding a post doesn't need a cache-bust - anyone loading
 * the page fresh gets the new file anyway. But a LOGIC change (editing a
 * render/search function below) can silently sit in visitors' browser
 * caches for up to 10 minutes after deploy. If you change the code, not
 * just the data, bump the ?v= number on the <script src="/js/blog-posts.js?v=2">
 * tag in both index.html and blogs/index.html so it deploys immediately
 * instead of waiting out the cache.
 *
 * TO ADD A NEW POST:
 *   1. Add one object to RPM_BLOG_POSTS below (array order doesn't matter —
 *      everything is sorted by date at render time).
 *   2. Commit and push. Done.
 *      - The post appears automatically in its category grid on blogs/index.html,
 *        sorted newest-first.
 *      - If it is one of the 3 most recent posts site-wide, it replaces the
 *        oldest card in the "Latest from the Blog" section on the homepage.
 *      - No HTML edits needed on either page.
 *
 * FIELDS:
 *   date:     ISO date string   "2026-09-15"   ← drives sort order; must be accurate
 *   category: "psyllium" | "import" | "trade"
 *   cluster:  (psyllium only) key into PSYLLIUM_CLUSTERS below — groups the
 *             category into headed sub-sections on blogs/index.html, the way
 *             a topic-cluster blog organizes pillar + supporting posts.
 *   tag:      display label on the card, e.g. "Psyllium", "Sourcing", "Import Guide"
 *   tagClass: CSS class for tag colour, e.g. "tag-psyllium", "tag-import"
 *   title:    card headline (plain text — & not &amp;)
 *   url:      root-relative URL  "/blogs/psyllium/my-new-post.html"
 *   excerpt:  the post's own <meta name="description"> text — not shown on the
 *             card, only used by the search box so a question like "what is
 *             a purity grade" can match a post whose title doesn't contain
 *             those words. Copy it straight from the post's <head>.
 *
 * Only "psyllium" is split into sub-clusters right now — "import" and
 * "trade" are still small enough to read fine as one flat grid. If either
 * grows past ~15-20 posts, give it the same PSYLLIUM_CLUSTERS treatment.
 */

(function () {
  'use strict';

  /* ── PSYLLIUM SUB-CLUSTERS ────────────────────────────────────────────────
     Order here is the display order on blogs/index.html. Each key must match
     a `cluster` value used below in RPM_BLOG_POSTS.
  ── */

  var PSYLLIUM_CLUSTERS = {
    'buyer-procurement': {
      title: 'Buyer & Procurement Guides',
      blurb: 'For buyers comparing quotes, writing specs, and deciding between a merchant exporter and a distributor before placing a trial order.'
    },
    'quality-spec': {
      title: 'Quality & Specification Guides',
      blurb: 'Lab reports, purity grades, sterilization methods, and CoA checklists — how to verify what\u2019s actually in a lot before it ships.'
    },
    'sourcing-supply': {
      title: 'Sourcing & Supply Guides',
      blurb: 'How RPM sources psyllium husk \u2014 exporter and supplier relationships, Gujarat\u2019s processing base, and when to place an order against the crop calendar.'
    },
    'market-trade-business': {
      title: 'Market, Trade & Business Guides',
      blurb: 'Classification, naming, and the bigger picture \u2014 HS codes, the organic supply gap, demand research, and starting a psyllium brand.'
    },
    'applications': {
      title: 'Applications & Uses',
      blurb: 'Beyond the digestive-health label \u2014 flavouring, dosage, and where psyllium husk shows up outside supplements.'
    }
  };

  /* ── DATA ─────────────────────────────────────────────────────────────────
     Sorted newest-first within each category for readability, but the
     render functions sort the array themselves so order here doesn't matter.
  ── */

  var RPM_BLOG_POSTS = [

    // ── TRADE ───────────────────────────────────────────────────────────────
    {
      date: '2026-12-14',
      category: 'trade',
      tag: 'Trade Policy',
      tagClass: 'tag-trade',
      title: 'India-Canada CEPA: What It Means for Psyllium Husk Buyers',
      excerpt: 'India and Canada concluded CEPA negotiations on December 12, 2026. Here is what the deal actually changes for Canadian buyers of psyllium husk, and what it does not.',
      url: '/blogs/trade-guides/india-canada-cepa-psyllium-exporters.html'
    },

    // ── PSYLLIUM ────────────────────────────────────────────────────────────
    {
      date: '2026-12-21',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'What Is Psyllium Husk? Where It Comes From, How It\u2019s Graded, and Why It Matters to Buyers',
      excerpt: 'What psyllium husk actually is, where it comes from, how whole husk differs from powder, and how purity grades and mesh sizes work \u2014 a plain-English starting point for first-time importers and buyers.',
      url: '/blogs/psyllium/what-is-psyllium-husk.html'
    },
    {
      date: '2026-12-08',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'How to Read a Pesticide Residue Report for Psyllium Husk',
      excerpt: 'What a psyllium husk pesticide report should show: multi-residue screens, LOQ vs MRL, BLQ results, the tests a standard screen misses, and the red flags that make a report worthless.',
      url: '/blogs/psyllium/how-to-read-psyllium-pesticide-residue-report.html'
    },
    {
      date: '2026-12-08',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'What Is Inside a CIF Psyllium Husk Quote: A Landed-Cost Breakdown',
      excerpt: 'Line by line: what a CIF psyllium husk quote from India includes, from product and sterilisation to origin charges, LCL freight and insurance, and what stays on the importer&#x27;s side.',
      url: '/blogs/psyllium/psyllium-husk-cif-quote-breakdown.html'
    },
    {
      date: '2026-12-03',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'Why Low-Lead Psyllium Husk Powder Is Hard to Source from India',
      excerpt: 'Why Indian psyllium husk powder rarely tests below 0.5 mg/kg lead, why whole husk tests lower, what EU, ANZ and Prop 65 rules actually require, and how to set a lead spec you can buy against.',
      url: '/blogs/psyllium/why-low-lead-psyllium-husk-is-hard-to-source.html'
    },
    {
      date: '2026-11-18',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Market & Research',
      tagClass: 'tag-psyllium',
      title: 'The Fibre Opportunity: What Peer-Reviewed Studies Say About the Next Five Years',
      excerpt: 'A research-backed look at the dietary fibre gap, the GLP-1 wave that is driving new fibre demand, the peer-reviewed cardiovascular evidence behind psyllium, and what the data says about launching a fibre brand now.',
      url: '/blogs/psyllium/fibre-opportunity-what-studies-say.html'
    },
    {
      date: '2026-11-17',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'Four Questions First-Time Psyllium Buyers Ask (and What They Reveal)',
      excerpt: 'Four questions we hear most from new psyllium buyers — on lead limits, steam sterilisation batch minimums, FSSC scope, and sample integrity — and what each one tells us about the spec.',
      url: '/blogs/psyllium/four-questions-first-time-psyllium-buyers-ask.html'
    },
    {
      date: '2026-11-14',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'Procurement',
      tagClass: 'tag-psyllium',
      title: 'Writing a Psyllium Husk Specification: 5 Places the Spec and the Lot Part Ways',
      excerpt: 'What a psyllium husk spec can realistically hold: lead limits, steam sterilisation batch minimums, organic transaction certificates, swell volume by mesh, and certificate checks.',
      url: '/blogs/psyllium/psyllium-husk-specification-guide.html'
    },
    {
      date: '2026-10-16',
      category: 'psyllium',
      cluster: 'applications',
      tag: 'Applications',
      tagClass: 'tag-psyllium',
      title: 'Flavoured Psyllium Husk: Why Whole Husk Doesn\'t Hold Flavour, and What Brands Use Instead',
      excerpt: 'Planning an orange or lemon psyllium fibre drink? Why whole husk and flavour don\'t mix, why brands use fine psyllium powder, and what to specify to your supplier.',
      url: '/blogs/psyllium/flavoured-psyllium-husk-powder-vs-whole-husk.html'
    },
    {
      date: '2026-10-13',
      category: 'psyllium',
      cluster: 'applications',
      tag: 'Applications',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Beyond Digestive Health: Pet Food, Horses, Erosion Control and Bakery',
      excerpt: 'Psyllium husk uses beyond fibre supplements: dog and cat food, horse sand-clearance pellets, hydroseeding tackifiers for erosion control, gluten-free baking, and the khakha by-product used in animal feed.',
      url: '/blogs/psyllium/psyllium-husk-uses-beyond-digestive-health.html'
    },
    {
      date: '2026-10-06',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Purity Grades and Mesh Sizes: 85% to 99% Explained',
      excerpt: 'Psyllium husk purity grades (85%, 95%, 98%, 99%) and mesh sizes (40 to 100) explained for importers: what each means, which use needs which, and how to specify them.',
      url: '/blogs/psyllium/psyllium-husk-purity-grades-mesh-sizes.html'
    },
    {
      date: '2026-09-30',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Sterilization: Steam vs ETO vs Gamma',
      excerpt: 'How psyllium husk is sterilized for export: steam, ethylene oxide and gamma compared on residues, regulations, minimum batch size and sampling.',
      url: '/blogs/psyllium/psyllium-husk-sterilization-steam-eto-gamma.html'
    },
    {
      date: '2026-09-30',
      category: 'psyllium',
      cluster: 'sourcing-supply',
      tag: 'Market',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Crop Calendar 2026-27: When to Buy Psyllium Husk',
      excerpt: 'Psyllium (isabgol) crop calendar for importers: sowing, harvest and new-crop arrivals at Unjha, what moves prices, and when to lock volumes for 2026-27.',
      url: '/blogs/psyllium/psyllium-crop-calendar-2026-27.html'
    },
    {
      date: '2026-09-15',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Business & Brand',
      tagClass: 'tag-psyllium',
      title: 'How to Start a Psyllium Husk Brand — A Practical Guide',
      excerpt: 'Thinking about launching a psyllium husk fiber supplement brand? Here\'s what actually goes into it — sourcing, private label vs. contract manufacturing, MOQs, and testing.',
      url: '/blogs/psyllium/how-to-start-a-psyllium-husk-brand.html'
    },
    {
      date: '2026-09-10',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Business & Brand',
      tagClass: 'tag-psyllium',
      title: 'Is a Psyllium Husk Brand a Good Business Idea in 2026?',
      excerpt: 'A grounded look at starting a psyllium husk supplement brand — the real opportunity, the sourcing and certification barriers founders underestimate, and how to get in right.',
      url: '/blogs/psyllium/psyllium-husk-business-idea-guide.html'
    },
    {
      date: '2026-09-10',
      category: 'psyllium',
      cluster: 'applications',
      tag: 'Applications',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Benefits, Dosage & How to Take It Safely',
      excerpt: 'What psyllium husk actually does for digestion, cholesterol, and blood sugar — plus how to take it, when to take it, and when to avoid it.',
      url: '/blogs/psyllium/psyllium-husk-benefits-how-to-take.html'
    },
    {
      date: '2026-08-26',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Market & Research',
      tagClass: 'tag-psyllium',
      title: 'Why Is There No Organic Psyllium Husk Available Right Now? USA & Canada Buyers Read First',
      excerpt: 'Why there\'s no organic psyllium husk for US/Canada: Transaction Certificates not being issued. EU supply appears unaffected. What to know first.',
      url: '/blogs/psyllium/why-no-organic-psyllium-husk.html'
    },
    {
      date: '2026-08-26',
      category: 'psyllium',
      cluster: 'sourcing-supply',
      tag: 'Sourcing',
      tagClass: 'tag-psyllium',
      title: 'Why We Work as a Merchant Exporter — And Why That\'s Actually Better for You',
      excerpt: 'A manufacturer makes the product. A merchant exporter manages your order. How that distinction affects sourcing psyllium husk and other agri commodities from India.',
      url: '/blogs/psyllium/why-work-with-merchant-exporter.html'
    },
    {
      date: '2026-08-20',
      category: 'psyllium',
      cluster: 'sourcing-supply',
      tag: 'Sourcing',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Exporter from India: Simplifying Quality Procurement and International Shipping',
      excerpt: 'How a merchant exporter from India coordinates psyllium husk sourcing, quality testing, and export documentation — one contact from spec to shipment.',
      url: '/blogs/psyllium/psyllium-husk-merchant-exporter-india.html'
    },
    {
      date: '2026-08-14',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Distributor vs Direct Indian Exporter: An Honest Comparison',
      excerpt: 'Should you buy psyllium husk from a local distributor or direct from an Indian exporter? This guide explains the real trade-offs — pricing, MOQ, lead time, documentation — so you can choose the right supply route for your business.',
      url: '/blogs/psyllium/psyllium-husk-distributor-guide.html'
    },
    {
      date: '2026-08-14',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'Procurement',
      tagClass: 'tag-psyllium',
      title: 'Private Label Psyllium Husk & Isabgol: What Buyers Need to Know',
      excerpt: 'Private label psyllium husk (isabgol) from India — custom packaging and branding for your product line. Understand how private label works, how it differs from contract manufacturing, MOQ considerations, and what to specify.',
      url: '/blogs/psyllium/private-label-isabgol-contract-manufacturing.html'
    },
    {
      date: '2026-08-14',
      category: 'psyllium',
      cluster: 'sourcing-supply',
      tag: 'Sourcing',
      tagClass: 'tag-psyllium',
      title: 'Isabgol Manufacturer & Exporter from India — Gujarat Sourcing Guide',
      excerpt: 'Isabgol is the Indian trade name for psyllium husk. Learn what to look for in an isabgol manufacturer and exporter from India — certifications, processing standards, APEDA registration, Unjha sourcing, and export documentation.',
      url: '/blogs/psyllium/isabgol-manufacturer-exporter-india.html'
    },
    {
      date: '2026-08-10',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Wholesale & Bulk Buying Guide: Pricing, MOQ, Isabgol Rates',
      excerpt: 'How psyllium husk wholesale and isabgol wholesale market pricing actually works — purity grades, MOQ, packaging, and what moves the rate before you commit to a bulk order.',
      url: '/blogs/psyllium/psyllium-husk-wholesale-bulk-guide.html'
    },
    {
      date: '2026-07-31',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Trade & Classification',
      tagClass: 'tag-psyllium',
      title: 'Isabgol vs Psyllium Husk — Same Product, Different Names',
      excerpt: 'Isabgol and psyllium husk are the same Indian crop. This guide explains both trade names, the grade terminology (kha-kha, husk, powder) that appears in export listings, and what to specify on a purchase order.',
      url: '/blogs/psyllium/isabgol-vs-psyllium-husk.html'
    },
    {
      date: '2026-07-31',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Trade & Classification',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk HS Code 1211.90.32 — Classification Guide for Importers',
      excerpt: 'Psyllium (isabgol) husk is HS 1211.90 worldwide and 12119032 in India&#39;s tariff. Which code goes on your invoice, and the 1211.90.90 mistake to avoid.',
      url: '/blogs/psyllium/psyllium-husk-hs-code-guide.html'
    },
    {
      date: '2026-07-06',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk CoA Checklist: 10 Things to Verify Before Your Shipment Leaves India',
      excerpt: 'A practical CoA checklist for psyllium husk importers: moisture, swelling index, Salmonella, aflatoxin, batch traceability, and lab credentials — before you approve dispatch.',
      url: '/blogs/psyllium/psyllium-husk-coa-checklist.html'
    },
    {
      date: '2026-06-28',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk: Food Grade vs Pharma Grade — What Importers Need to Know',
      excerpt: 'Which psyllium husk grade do you need? Food grade (≥95%) suits supplements and food; pharma grade (≥98–99%) is for OTC medicines. How to choose.',
      url: '/blogs/psyllium/psyllium-food-grade-vs-pharma-grade.html'
    },
    {
      date: '2026-06-28',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Quality Parameters Explained: Complete Importer Guide',
      excerpt: 'Learn key psyllium husk quality parameters including purity, moisture, swelling index, microbiology, heavy metals, packaging and documentation.',
      url: '/blogs/psyllium/psyllium-husk-quality-parameters.html'
    },
    {
      date: '2026-06-28',
      category: 'psyllium',
      cluster: 'sourcing-supply',
      tag: 'Sourcing',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Suppliers in India — Bulk Isabgol Export Guide',
      excerpt: 'Looking for a bulk psyllium husk supplier in India? Covers quality parameters, packaging, export documentation, and how to vet an Indian exporter.',
      url: '/blogs/psyllium/psyllium-husk-suppliers-in-india.html'
    },

    // ── IMPORT GUIDES ───────────────────────────────────────────────────────
    {
      date: '2026-12-14',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to the UAE',
      excerpt: 'Importing psyllium husk from India into the UAE: ZAD registration, Dubai Municipality\'s FIRS system, label assessment, documentation and what to check before placing an order.',
      url: '/blogs/import-guides/uae-import-guide.html'
    },
    {
      date: '2026-12-14',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to Vietnam',
      excerpt: 'Importing psyllium husk from India into Vietnam: self-declaration vs. product-declaration registration, the VFA, 2026 regulatory changes, and documentation to request from your supplier.',
      url: '/blogs/import-guides/vietnam-import-guide.html'
    },
    {
      date: '2026-12-14',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to Japan',
      excerpt: 'Importing psyllium husk from India into Japan: Food Sanitation Act import notification, MHLW quarantine stations, the Pre-Import Confirmation System, and documentation to request from your supplier.',
      url: '/blogs/import-guides/japan-import-guide.html'
    },
    {
      date: '2026-09-15',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'Psyllium Husk Import into Saudi Arabia — SFDA Rules & Sourcing Guide',
      excerpt: 'Importing psyllium husk into Saudi Arabia? SFDA registration, FIRS enrollment, labeling rules, and what to check before sourcing from an Indian exporter.',
      url: '/blogs/import-guides/psyllium-husk-importer-saudi-arabia.html'
    },
    {
      date: '2026-08-14',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'Importing Psyllium Husk from India to Australia — DAFF Biosecurity Guide',
      excerpt: 'Importing psyllium husk from India to Australia: DAFF biosecurity conditions, khapra beetle other-risk classification, BICON database, phytosanitary certificate requirements, and required documents from your Indian supplier.',
      url: '/blogs/import-guides/australia-import-guide.html'
    },
    {
      date: '2026-08-06',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'Psyllium Husk Importer Germany: Documentation & Supplier Guide',
      excerpt: 'Importing psyllium husk from India into Germany: ATLAS customs declaration, BVL food import rules, the EU\'s new MOAH/MOSH mineral oil limits, TARIC classification, and the documents your Indian supplier needs to have ready.',
      url: '/blogs/import-guides/psyllium-husk-importer-germany.html'
    },
    {
      date: '2026-06-28',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to Canada',
      excerpt: 'Import psyllium husk from India to Canada: CFIA plant import requirements, Health Canada NHP rules if selling as a supplement, applicable duties, and supplier documentation checklist. Trial from 500 kg.',
      url: '/blogs/import-guides/canada-import-guide.html'
    },
    {
      date: '2026-06-28',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to the EU',
      excerpt: 'Importing psyllium husk from India into the EU: CN/TARIC code, MRL requirements, TRACES NT notification, phytosanitary certificate checklist, and EU Novel Foods status. Documentation guide for EU food manufacturers and supplement importers.',
      url: '/blogs/import-guides/eu-import-guide.html'
    },
    {
      date: '2026-06-28',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to New Zealand',
      excerpt: 'Complete guide for New Zealand importers sourcing psyllium husk from India. Learn MPI requirements, documentation, biosecurity, shipping terms, quality checks and supplier selection.',
      url: '/blogs/import-guides/new-zealand-import-guide.html'
    },
    {
      date: '2026-06-28',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to USA',
      excerpt: 'Importing psyllium husk from India to the USA: FDA Prior Notice requirements, HTS code, port of entry inspection checklist, and what supplier documents to request. FSSAI-certified, APEDA-registered source in Gujarat.',
      url: '/blogs/import-guides/usa-import-guide.html'
    },

    // ── TRADE GUIDES ────────────────────────────────────────────────────────
    {
      date: '2026-07-30',
      category: 'trade',
      tag: 'Trade Guide',
      tagClass: 'tag-trade',
      title: 'FOB vs CIF Explained: Complete Importer and Exporter Guide',
      excerpt: 'FOB vs CIF explained for importers and exporters, including freight costs, insurance, responsibilities, risk transfer and Incoterm selection.',
      url: '/blogs/trade-guides/fob-vs-cif-explained.html'
    }

  ];

  /* ── HELPERS ──────────────────────────────────────────────────────────── */

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function byDateDesc(a, b) {
    if (a.date > b.date) return -1;
    if (a.date < b.date) return  1;
    return 0;
  }

  // script.js's scroll-reveal IntersectionObserver only looks at .fade-in-up
  // elements that already exist at the moment IT runs (once, on page load).
  // Every card here is injected afterwards - by this deferred script on first
  // render, and later still by search - so without this, .fade-in-up's
  // opacity:0 default never gets lifted and the cards stay invisible forever.
  // Call this right after setting innerHTML on anything containing cards.
  function revealImmediately(root) {
    var els = root.querySelectorAll('.fade-in-up');
    for (var i = 0; i < els.length; i++) els[i].classList.add('animated');
  }

  /* ── BLOG INDEX PAGE (blogs/index.html) ───────────────────────────────── */
  // Finds every [data-category] container (flat grid or clustered wrapper),
  // filters the post list to that category, sorts newest-first, and renders.

  function cardHtml(p) {
    return (
      '<article class="blog-card fade-in-up">\n' +
      '  <span class="blog-card-tag ' + esc(p.tagClass) + '">' + esc(p.tag) + '</span>\n' +
      '  <h3 class="blog-card-title">' + esc(p.title) + '</h3>\n' +
      '  <a href="' + esc(p.url) + '" class="blog-card-link">Read More →</a>\n' +
      '</article>'
    );
  }

  function renderFlat(container, posts) {
    container.innerHTML = posts.sort(byDateDesc).map(cardHtml).join('\n');
    revealImmediately(container);
  }

  function renderClustered(container, posts) {
    var html = Object.keys(PSYLLIUM_CLUSTERS).map(function (key) {
      var meta = PSYLLIUM_CLUSTERS[key];
      var inCluster = posts
        .filter(function (p) { return p.cluster === key; })
        .sort(byDateDesc);
      if (!inCluster.length) return '';

      return (
        '<div class="blog-subcluster">\n' +
        '  <h3 class="blog-subcluster-title">' + esc(meta.title) + '</h3>\n' +
        '  <p class="blog-subcluster-blurb">' + esc(meta.blurb) + '</p>\n' +
        '  <div class="blog-cards-grid">\n' +
             inCluster.map(cardHtml).join('\n') + '\n' +
        '  </div>\n' +
        '</div>'
      );
    }).join('\n');

    // Any post missing a cluster key (e.g. a new post added without one)
    // still needs to show up somewhere rather than silently vanishing.
    var uncategorized = posts.filter(function (p) {
      return !p.cluster || !PSYLLIUM_CLUSTERS[p.cluster];
    });
    if (uncategorized.length) {
      html += '\n<div class="blog-subcluster">\n' +
        '  <div class="blog-cards-grid">\n' +
        uncategorized.sort(byDateDesc).map(cardHtml).join('\n') + '\n' +
        '  </div>\n</div>';
    }

    container.innerHTML = html;
    revealImmediately(container);
  }

  function renderBlogIndex() {
    var containers = document.querySelectorAll('[data-category]');
    if (!containers.length) return;

    containers.forEach(function (container) {
      var cat   = container.getAttribute('data-category');
      var posts = RPM_BLOG_POSTS.filter(function (p) { return p.category === cat; });

      if (container.getAttribute('data-clustered') === 'true') {
        renderClustered(container, posts);
      } else {
        renderFlat(container, posts);
      }
    });
  }

  /* ── BLOG SEARCH (blogs/index.html) ───────────────────────────────────── */
  // Client-side search across every post, regardless of category. Matches
  // require every non-stopword in the query to appear somewhere in the
  // post's title, tag, or category — so "psyllium brand" finds both brand
  // posts, and "canada import" finds the Canada import guide. Quick-search
  // chips just populate the box with a tuned query and run the same search.

  var SEARCH_STOPWORDS = ['a', 'an', 'the', 'to', 'in', 'for', 'of', 'and', '&', 'is', 'are', 'how', 'what', 'from', 'vs'];

  function setupBlogSearch() {
    var input       = document.getElementById('blog-search-input');
    var resultsWrap = document.getElementById('blog-search-results');
    var resultsGrid = document.getElementById('blog-search-grid');
    var emptyMsg    = document.getElementById('blog-search-empty');
    var defaultWrap = document.getElementById('blog-default-categories');
    var chips       = document.querySelectorAll('.blog-search-chip');
    if (!input || !resultsWrap || !resultsGrid || !defaultWrap) return;

    function runSearch(query) {
      query = (query || '').trim().toLowerCase();

      if (!query) {
        resultsWrap.hidden = true;
        defaultWrap.hidden = false;
        return;
      }

      var words = query.split(/\s+/).filter(function (w) {
        return w && SEARCH_STOPWORDS.indexOf(w) === -1;
      });
      if (!words.length) words = [query];

      var matches = RPM_BLOG_POSTS.filter(function (p) {
        var haystack = (p.title + ' ' + p.tag + ' ' + p.category + ' ' + (p.excerpt || '')).toLowerCase();
        return words.every(function (w) { return haystack.indexOf(w) !== -1; });
      }).sort(byDateDesc);

      defaultWrap.hidden = true;
      resultsWrap.hidden = false;

      if (!matches.length) {
        resultsGrid.innerHTML = '';
        if (emptyMsg) emptyMsg.style.display = 'block';
        return;
      }
      if (emptyMsg) emptyMsg.style.display = 'none';
      resultsGrid.innerHTML = matches.map(cardHtml).join('\n');
      revealImmediately(resultsGrid);
    }

    input.addEventListener('input', function () { runSearch(input.value); });

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        input.value = chip.textContent;
        runSearch(chip.getAttribute('data-query') || chip.textContent);
        input.focus();
      });
    });
  }

  /* ── HOMEPAGE PREVIEW (index.html) ───────────────────────────────────── */
  // Sorts all posts newest-first, takes the top 3, renders blog-preview-card
  // markup into #blog-preview-grid.

  function renderBlogPreview() {
    var grid = document.getElementById('blog-preview-grid');
    if (!grid) return;

    var posts = RPM_BLOG_POSTS.slice().sort(byDateDesc).slice(0, 3);

    grid.innerHTML = posts.map(function (p) {
      return (
        '<article class="blog-preview-card fade-in-up">\n' +
        '  <span class="blog-card-tag ' + esc(p.tagClass) + '">' + esc(p.tag) + '</span>\n' +
        '  <h3 class="blog-preview-title">' + esc(p.title) + '</h3>\n' +
        '  <a href="' + esc(p.url) + '" class="product-card-link">Read Guide →</a>\n' +
        '</article>'
      );
    }).join('\n');
    revealImmediately(grid);
  }

  /* ── INIT ─────────────────────────────────────────────────────────────── */
  // With `defer`, this script runs after HTML is parsed (readyState is
  // 'interactive'), so the DOMContentLoaded event has not yet fired and the
  // DOM is fully available. The readyState check handles the edge case where
  // the script is loaded without `defer`.

  function init() {
    renderBlogIndex();
    renderBlogPreview();
    setupBlogSearch();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

}());
