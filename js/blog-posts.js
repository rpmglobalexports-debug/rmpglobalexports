/*
 * RPM BLOG POST REGISTRY
 * ======================
 * Single source of truth for all blog posts on rpmglobalexports.com.
 * Both blogs/index.html and the homepage read from this file.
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
 *   tag:      display label on the card, e.g. "Psyllium", "Sourcing", "Import Guide"
 *   tagClass: CSS class for tag colour, e.g. "tag-psyllium", "tag-import"
 *   title:    card headline (plain text — & not &amp;)
 *   url:      root-relative URL  "/blogs/psyllium/my-new-post.html"
 */

(function () {
  'use strict';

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
      url: '/blogs/trade-guides/india-canada-cepa-psyllium-exporters.html'
    },

    // ── PSYLLIUM ────────────────────────────────────────────────────────────
    {
      date: '2026-12-08',
      category: 'psyllium',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'How to Read a Pesticide Residue Report for Psyllium Husk',
      url: '/blogs/psyllium/how-to-read-psyllium-pesticide-residue-report.html'
    },
    {
      date: '2026-12-08',
      category: 'psyllium',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'What Is Inside a CIF Psyllium Husk Quote: A Landed-Cost Breakdown',
      url: '/blogs/psyllium/psyllium-husk-cif-quote-breakdown.html'
    },
    {
      date: '2026-12-03',
      category: 'psyllium',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'Why Low-Lead Psyllium Husk Powder Is Hard to Source from India',
      url: '/blogs/psyllium/why-low-lead-psyllium-husk-is-hard-to-source.html'
    },
    {
      date: '2026-11-18',
      category: 'psyllium',
      tag: 'Market & Research',
      tagClass: 'tag-psyllium',
      title: 'The Fibre Opportunity: What Peer-Reviewed Studies Say About the Next Five Years',
      url: '/blogs/psyllium/fibre-opportunity-what-studies-say.html'
    },
    {
      date: '2026-11-17',
      category: 'psyllium',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'Four Questions First-Time Psyllium Buyers Ask (and What They Reveal)',
      url: '/blogs/psyllium/four-questions-first-time-psyllium-buyers-ask.html'
    },
    {
      date: '2026-11-14',
      category: 'psyllium',
      tag: 'Procurement',
      tagClass: 'tag-psyllium',
      title: 'Writing a Psyllium Husk Specification: 5 Places the Spec and the Lot Part Ways',
      url: '/blogs/psyllium/psyllium-husk-specification-guide.html'
    },
    {
      date: '2026-10-16',
      category: 'psyllium',
      tag: 'Applications',
      tagClass: 'tag-psyllium',
      title: 'Flavoured Psyllium Husk: Why Whole Husk Doesn\'t Hold Flavour, and What Brands Use Instead',
      url: '/blogs/psyllium/flavoured-psyllium-husk-powder-vs-whole-husk.html'
    },
    {
      date: '2026-10-13',
      category: 'psyllium',
      tag: 'Applications',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Beyond Digestive Health: Pet Food, Horses, Erosion Control and Bakery',
      url: '/blogs/psyllium/psyllium-husk-uses-beyond-digestive-health.html'
    },
    {
      date: '2026-10-06',
      category: 'psyllium',
      tag: 'Quality',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Purity Grades and Mesh Sizes: 85% to 99% Explained',
      url: '/blogs/psyllium/psyllium-husk-purity-grades-mesh-sizes.html'
    },
    {
      date: '2026-09-30',
      category: 'psyllium',
      tag: 'Quality',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Sterilization: Steam vs ETO vs Gamma',
      url: '/blogs/psyllium/psyllium-husk-sterilization-steam-eto-gamma.html'
    },
    {
      date: '2026-09-30',
      category: 'psyllium',
      tag: 'Market',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Crop Calendar 2026-27: When to Buy Psyllium Husk',
      url: '/blogs/psyllium/psyllium-crop-calendar-2026-27.html'
    },
    {
      date: '2026-09-15',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'How to Start a Psyllium Husk Brand — A Practical Guide',
      url: '/blogs/psyllium/how-to-start-a-psyllium-husk-brand.html'
    },
    {
      date: '2026-09-10',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Is a Psyllium Husk Brand a Good Business Idea in 2026?',
      url: '/blogs/psyllium/psyllium-husk-business-idea-guide.html'
    },
    {
      date: '2026-09-10',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Benefits, Dosage & How to Take It Safely',
      url: '/blogs/psyllium/psyllium-husk-benefits-how-to-take.html'
    },
    {
      date: '2026-08-26',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Why Is There No Organic Psyllium Husk Available Right Now? USA & Canada Buyers Read First',
      url: '/blogs/psyllium/why-no-organic-psyllium-husk.html'
    },
    {
      date: '2026-08-26',
      category: 'psyllium',
      tag: 'Sourcing',
      tagClass: 'tag-psyllium',
      title: 'Why We Work as a Merchant Exporter — And Why That\'s Actually Better for You',
      url: '/blogs/psyllium/why-work-with-merchant-exporter.html'
    },
    {
      date: '2026-08-20',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Exporter from India: Simplifying Quality Procurement and International Shipping',
      url: '/blogs/psyllium/psyllium-husk-merchant-exporter-india.html'
    },
    {
      date: '2026-08-14',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Distributor vs Direct Indian Exporter: An Honest Comparison',
      url: '/blogs/psyllium/psyllium-husk-distributor-guide.html'
    },
    {
      date: '2026-08-14',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Private Label Psyllium Husk & Isabgol: What Buyers Need to Know',
      url: '/blogs/psyllium/private-label-isabgol-contract-manufacturing.html'
    },
    {
      date: '2026-08-14',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Isabgol Manufacturer & Exporter from India — Gujarat Sourcing Guide',
      url: '/blogs/psyllium/isabgol-manufacturer-exporter-india.html'
    },
    {
      date: '2026-08-10',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Wholesale & Bulk Buying Guide: Pricing, MOQ, Isabgol Rates',
      url: '/blogs/psyllium/psyllium-husk-wholesale-bulk-guide.html'
    },
    {
      date: '2026-07-31',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Isabgol vs Psyllium Husk — Same Product, Different Names',
      url: '/blogs/psyllium/isabgol-vs-psyllium-husk.html'
    },
    {
      date: '2026-07-31',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk HS Code 1211.90.32 — Classification Guide for Importers',
      url: '/blogs/psyllium/psyllium-husk-hs-code-guide.html'
    },
    {
      date: '2026-07-06',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk CoA Checklist: 10 Things to Verify Before Your Shipment Leaves India',
      url: '/blogs/psyllium/psyllium-husk-coa-checklist.html'
    },
    {
      date: '2026-06-28',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk: Food Grade vs Pharma Grade — What Importers Need to Know',
      url: '/blogs/psyllium/psyllium-food-grade-vs-pharma-grade.html'
    },
    {
      date: '2026-06-28',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Quality Parameters Explained: Complete Importer Guide',
      url: '/blogs/psyllium/psyllium-husk-quality-parameters.html'
    },
    {
      date: '2026-06-28',
      category: 'psyllium',
      tag: 'Psyllium',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Suppliers in India — Bulk Isabgol Export Guide',
      url: '/blogs/psyllium/psyllium-husk-suppliers-in-india.html'
    },

    // ── IMPORT GUIDES ───────────────────────────────────────────────────────
    {
      date: '2026-12-14',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to the UAE',
      url: '/blogs/import-guides/uae-import-guide.html'
    },
    {
      date: '2026-12-14',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to Vietnam',
      url: '/blogs/import-guides/vietnam-import-guide.html'
    },
    {
      date: '2026-12-14',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to Japan',
      url: '/blogs/import-guides/japan-import-guide.html'
    },
    {
      date: '2026-09-15',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'Psyllium Husk Import into Saudi Arabia — SFDA Rules & Sourcing Guide',
      url: '/blogs/import-guides/psyllium-husk-importer-saudi-arabia.html'
    },
    {
      date: '2026-08-14',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'Importing Psyllium Husk from India to Australia — DAFF Biosecurity Guide',
      url: '/blogs/import-guides/australia-import-guide.html'
    },
    {
      date: '2026-08-06',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'Psyllium Husk Importer Germany: Documentation & Supplier Guide',
      url: '/blogs/import-guides/psyllium-husk-importer-germany.html'
    },
    {
      date: '2026-06-28',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to Canada',
      url: '/blogs/import-guides/canada-import-guide.html'
    },
    {
      date: '2026-06-28',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to the EU',
      url: '/blogs/import-guides/eu-import-guide.html'
    },
    {
      date: '2026-06-28',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to New Zealand',
      url: '/blogs/import-guides/new-zealand-import-guide.html'
    },
    {
      date: '2026-06-28',
      category: 'import',
      tag: 'Import Guide',
      tagClass: 'tag-import',
      title: 'How to Import Psyllium Husk from India to USA',
      url: '/blogs/import-guides/usa-import-guide.html'
    },

    // ── TRADE GUIDES ────────────────────────────────────────────────────────
    {
      date: '2026-07-30',
      category: 'trade',
      tag: 'Trade Guide',
      tagClass: 'tag-trade',
      title: 'FOB vs CIF Explained: Complete Importer and Exporter Guide',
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

  /* ── BLOG INDEX PAGE (blogs/index.html) ───────────────────────────────── */
  // Finds every .blog-cards-grid[data-category] container, filters the post
  // list to that category, sorts newest-first, and renders the cards.

  function renderBlogIndex() {
    var grids = document.querySelectorAll('.blog-cards-grid[data-category]');
    if (!grids.length) return;

    grids.forEach(function (grid) {
      var cat   = grid.getAttribute('data-category');
      var posts = RPM_BLOG_POSTS
        .filter(function (p) { return p.category === cat; })
        .sort(byDateDesc);

      grid.innerHTML = posts.map(function (p) {
        return (
          '<article class="blog-card fade-in-up">\n' +
          '  <span class="blog-card-tag ' + esc(p.tagClass) + '">' + esc(p.tag) + '</span>\n' +
          '  <h3 class="blog-card-title">' + esc(p.title) + '</h3>\n' +
          '  <a href="' + esc(p.url) + '" class="blog-card-link">Read More →</a>\n' +
          '</article>'
        );
      }).join('\n');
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
  }

  /* ── INIT ─────────────────────────────────────────────────────────────── */
  // With `defer`, this script runs after HTML is parsed (readyState is
  // 'interactive'), so the DOMContentLoaded event has not yet fired and the
  // DOM is fully available. The readyState check handles the edge case where
  // the script is loaded without `defer`.

  function init() {
    renderBlogIndex();
    renderBlogPreview();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

}());
