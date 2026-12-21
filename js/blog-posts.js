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
 *   cluster:  (psyllium only) key into PSYLLIUM_CLUSTERS below — groups the
 *             category into headed sub-sections on blogs/index.html, the way
 *             a topic-cluster blog organizes pillar + supporting posts.
 *   tag:      display label on the card, e.g. "Psyllium", "Sourcing", "Import Guide"
 *   tagClass: CSS class for tag colour, e.g. "tag-psyllium", "tag-import"
 *   title:    card headline (plain text — & not &amp;)
 *   url:      root-relative URL  "/blogs/psyllium/my-new-post.html"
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
      url: '/blogs/trade-guides/india-canada-cepa-psyllium-exporters.html'
    },

    // ── PSYLLIUM ────────────────────────────────────────────────────────────
    {
      date: '2026-12-08',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'How to Read a Pesticide Residue Report for Psyllium Husk',
      url: '/blogs/psyllium/how-to-read-psyllium-pesticide-residue-report.html'
    },
    {
      date: '2026-12-08',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'What Is Inside a CIF Psyllium Husk Quote: A Landed-Cost Breakdown',
      url: '/blogs/psyllium/psyllium-husk-cif-quote-breakdown.html'
    },
    {
      date: '2026-12-03',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'Why Low-Lead Psyllium Husk Powder Is Hard to Source from India',
      url: '/blogs/psyllium/why-low-lead-psyllium-husk-is-hard-to-source.html'
    },
    {
      date: '2026-11-18',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Market & Research',
      tagClass: 'tag-psyllium',
      title: 'The Fibre Opportunity: What Peer-Reviewed Studies Say About the Next Five Years',
      url: '/blogs/psyllium/fibre-opportunity-what-studies-say.html'
    },
    {
      date: '2026-11-17',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'Four Questions First-Time Psyllium Buyers Ask (and What They Reveal)',
      url: '/blogs/psyllium/four-questions-first-time-psyllium-buyers-ask.html'
    },
    {
      date: '2026-11-14',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'Procurement',
      tagClass: 'tag-psyllium',
      title: 'Writing a Psyllium Husk Specification: 5 Places the Spec and the Lot Part Ways',
      url: '/blogs/psyllium/psyllium-husk-specification-guide.html'
    },
    {
      date: '2026-10-16',
      category: 'psyllium',
      cluster: 'applications',
      tag: 'Applications',
      tagClass: 'tag-psyllium',
      title: 'Flavoured Psyllium Husk: Why Whole Husk Doesn\'t Hold Flavour, and What Brands Use Instead',
      url: '/blogs/psyllium/flavoured-psyllium-husk-powder-vs-whole-husk.html'
    },
    {
      date: '2026-10-13',
      category: 'psyllium',
      cluster: 'applications',
      tag: 'Applications',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Beyond Digestive Health: Pet Food, Horses, Erosion Control and Bakery',
      url: '/blogs/psyllium/psyllium-husk-uses-beyond-digestive-health.html'
    },
    {
      date: '2026-10-06',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Purity Grades and Mesh Sizes: 85% to 99% Explained',
      url: '/blogs/psyllium/psyllium-husk-purity-grades-mesh-sizes.html'
    },
    {
      date: '2026-09-30',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Sterilization: Steam vs ETO vs Gamma',
      url: '/blogs/psyllium/psyllium-husk-sterilization-steam-eto-gamma.html'
    },
    {
      date: '2026-09-30',
      category: 'psyllium',
      cluster: 'sourcing-supply',
      tag: 'Market',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Crop Calendar 2026-27: When to Buy Psyllium Husk',
      url: '/blogs/psyllium/psyllium-crop-calendar-2026-27.html'
    },
    {
      date: '2026-09-15',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Business & Brand',
      tagClass: 'tag-psyllium',
      title: 'How to Start a Psyllium Husk Brand — A Practical Guide',
      url: '/blogs/psyllium/how-to-start-a-psyllium-husk-brand.html'
    },
    {
      date: '2026-09-10',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Business & Brand',
      tagClass: 'tag-psyllium',
      title: 'Is a Psyllium Husk Brand a Good Business Idea in 2026?',
      url: '/blogs/psyllium/psyllium-husk-business-idea-guide.html'
    },
    {
      date: '2026-09-10',
      category: 'psyllium',
      cluster: 'applications',
      tag: 'Applications',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Benefits, Dosage & How to Take It Safely',
      url: '/blogs/psyllium/psyllium-husk-benefits-how-to-take.html'
    },
    {
      date: '2026-08-26',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Market & Research',
      tagClass: 'tag-psyllium',
      title: 'Why Is There No Organic Psyllium Husk Available Right Now? USA & Canada Buyers Read First',
      url: '/blogs/psyllium/why-no-organic-psyllium-husk.html'
    },
    {
      date: '2026-08-26',
      category: 'psyllium',
      cluster: 'sourcing-supply',
      tag: 'Sourcing',
      tagClass: 'tag-psyllium',
      title: 'Why We Work as a Merchant Exporter — And Why That\'s Actually Better for You',
      url: '/blogs/psyllium/why-work-with-merchant-exporter.html'
    },
    {
      date: '2026-08-20',
      category: 'psyllium',
      cluster: 'sourcing-supply',
      tag: 'Sourcing',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Exporter from India: Simplifying Quality Procurement and International Shipping',
      url: '/blogs/psyllium/psyllium-husk-merchant-exporter-india.html'
    },
    {
      date: '2026-08-14',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Distributor vs Direct Indian Exporter: An Honest Comparison',
      url: '/blogs/psyllium/psyllium-husk-distributor-guide.html'
    },
    {
      date: '2026-08-14',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'Procurement',
      tagClass: 'tag-psyllium',
      title: 'Private Label Psyllium Husk & Isabgol: What Buyers Need to Know',
      url: '/blogs/psyllium/private-label-isabgol-contract-manufacturing.html'
    },
    {
      date: '2026-08-14',
      category: 'psyllium',
      cluster: 'sourcing-supply',
      tag: 'Sourcing',
      tagClass: 'tag-psyllium',
      title: 'Isabgol Manufacturer & Exporter from India — Gujarat Sourcing Guide',
      url: '/blogs/psyllium/isabgol-manufacturer-exporter-india.html'
    },
    {
      date: '2026-08-10',
      category: 'psyllium',
      cluster: 'buyer-procurement',
      tag: 'For Buyers',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Wholesale & Bulk Buying Guide: Pricing, MOQ, Isabgol Rates',
      url: '/blogs/psyllium/psyllium-husk-wholesale-bulk-guide.html'
    },
    {
      date: '2026-07-31',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Trade & Classification',
      tagClass: 'tag-psyllium',
      title: 'Isabgol vs Psyllium Husk — Same Product, Different Names',
      url: '/blogs/psyllium/isabgol-vs-psyllium-husk.html'
    },
    {
      date: '2026-07-31',
      category: 'psyllium',
      cluster: 'market-trade-business',
      tag: 'Trade & Classification',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk HS Code 1211.90.32 — Classification Guide for Importers',
      url: '/blogs/psyllium/psyllium-husk-hs-code-guide.html'
    },
    {
      date: '2026-07-06',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk CoA Checklist: 10 Things to Verify Before Your Shipment Leaves India',
      url: '/blogs/psyllium/psyllium-husk-coa-checklist.html'
    },
    {
      date: '2026-06-28',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk: Food Grade vs Pharma Grade — What Importers Need to Know',
      url: '/blogs/psyllium/psyllium-food-grade-vs-pharma-grade.html'
    },
    {
      date: '2026-06-28',
      category: 'psyllium',
      cluster: 'quality-spec',
      tag: 'Quality & Compliance',
      tagClass: 'tag-psyllium',
      title: 'Psyllium Husk Quality Parameters Explained: Complete Importer Guide',
      url: '/blogs/psyllium/psyllium-husk-quality-parameters.html'
    },
    {
      date: '2026-06-28',
      category: 'psyllium',
      cluster: 'sourcing-supply',
      tag: 'Sourcing',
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
        var haystack = (p.title + ' ' + p.tag + ' ' + p.category).toLowerCase();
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
