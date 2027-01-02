import { ROOT } from '../config.js';
import { lastStatus, AGENT } from '../lib/indexnow.js';
import path from 'node:path';
import fs from 'node:fs';
import { Router } from 'express';
import { amazonUrl } from '../lib/amazon.js';
import {
  listCategories, getCategory, listProducts, countProducts, getProduct, getProductsBySlugs,
  addView, addClick, SORT_OPTIONS, SCORE_KEYS, SCORE_WEIGHTS,
} from '../models/catalog.js';
import { listComparisons, getComparison, listGuides, getGuide } from '../models/content.js';
import { getMedia } from '../models/settings.js';
import { markdown, slugify, absUrl, truncate, isoDate } from '../lib/helpers.js';
import { blackFriday } from '../deals/black-friday.js';
import { COMPARISON_SEO, GUIDE_SEO } from '../lib/seo-overrides.js';
import { listPosts, getPost } from '../models/blog.js';
import { getGuideExtras, getCompareExtras, parseFaq } from '../models/guide-extras.js';
import { cleanEmail, addSubscriber } from '../models/subscribers.js';

const r = Router();
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

/* ---------- redirects that keep old URLs (and SEO) working ---------- */
r.get('/', (req, res) => res.redirect(301, '/en/'));
r.get(/^\/en$/, (req, res) => res.redirect(301, '/en/'));
r.get(/^\/vi(\/.*)?$/, (req, res) => res.redirect(301, `/en${req.params[0] || '/'}`));
// Every /en page ends with a slash, like the original site.
r.use((req, res, next) => {
  if (req.method === 'GET' && req.path.startsWith('/en/') && !req.path.endsWith('/') && !req.path.includes('.')) {
    const q = req.url.slice(req.path.length);
    return res.redirect(301, `${req.path}/${q}`);
  }
  next();
});

/* ---------- home ---------- */
r.get('/en/', wrap(async (req, res) => {
  const [categories, popular, featured, latest, comparisons, guides, total] = await Promise.all([
    listCategories({ nonEmpty: true }),
    listProducts({ sort: 'popular', limit: 8 }),
    listProducts({ featured: true, sort: 'score', limit: 4 }),
    listProducts({ sort: 'updated', limit: 6 }),
    listComparisons({ withProducts: true }),
    listGuides({ withProducts: true }),
    countProducts(),
  ]);
  const posts = listPosts().slice(0, 3);
  // Buy-ready picks under the hero: direct shop buttons, one per budget step.
  const PICKS = [
    ['elegoo-centauri-2', 'Around $300'],
    ['flashforge-ad5x', 'Multicolor on a budget'],
    ['creality-k2-combo', 'Step up: multicolor combo'],
    ['snapmaker-u1', 'Four toolheads'],
  ];
  const bySlugPick = new Map((await getProductsBySlugs(PICKS.map(([s]) => s))).map((p) => [p.slug, p]));
  const picks = PICKS.map(([s, label]) => ({ p: bySlugPick.get(s), label })).filter((x) => x.p && x.p.affiliate_url);
  res.render('pages/home', {
    page: { title: 'BuildNReview: 3D printer, DIY tool and home appliance reviews', description: res.locals.settings.site_tagline, canonical: '/en/' },
    picks, categories, popular, featured, latest, comparisons: comparisons.slice(0, 4), comparisonCount: comparisons.length, guides, total, posts: await withCovers(posts),
  });
}));


/* ---------- internal links between related posts and product pages ---------- */
const STOP = new Set(['how','to','a','an','the','and','or','for','with','in','on','of','your','you','vs','is','it','its','what','best','guide','3d','fix','make','2026','do','can','which','from','at','by','that','this','are','be','printer','printers','print','prints','printing','engraver','engravers','why','when','tips','explained']);
const words = (t) => new Set(String(t).toLowerCase().replace(/[^a-z0-9 -]/g, ' ').split(/[\s-]+/).filter((w) => w.length > 2 && !STOP.has(w)));
const boxSlugsOf = (post) => [...post.body.matchAll(/\{\{product:\s*([a-z0-9-]+)\s*\}\}/g)].map((m) => m[1]);
const productSlugsOf = (post) => new Set([...post.related, ...boxSlugsOf(post)]);

// Posts that share products or title words with this post; same topic breaks ties, newer first.
function similarPosts(post, all, n) {
  const mine = productSlugsOf(post);
  const myWords = words(`${post.slug} ${post.title}`);
  return all
    .filter((p) => p.slug !== post.slug)
    .map((p) => {
      let score = 0;
      for (const s of productSlugsOf(p)) if (mine.has(s)) score += 2;
      for (const w of words(`${p.slug} ${p.title}`)) if (myWords.has(w)) score += 3;
      if (p.topic && p.topic === post.topic) score += 1;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score || String(b.p.date).localeCompare(String(a.p.date)))
    .slice(0, n)
    .map((x) => x.p);
}

// Blog posts that feature any of these products, most matches first.
function guidesForProducts(slugs, n) {
  const want = new Set(slugs);
  const ranked = listPosts()
    .map((p) => ({ p, hits: [...productSlugsOf(p)].filter((s) => want.has(s)).length }))
    .filter((x) => x.hits > 0)
    .sort((a, b) => b.hits - a.hits || String(b.p.date).localeCompare(String(a.p.date)))
    .map((x) => x.p);
  // Best matches first, then the two newest other matches so new guides get linked from busy pages.
  const top = ranked.slice(0, n);
  const newest = ranked.slice(n).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 2);
  return [...top, ...newest];
}

/* ---------- blog ---------- */
async function withCovers(posts) {
  const covers = await getProductsBySlugs([...new Set(posts.map((p) => p.cover).filter(Boolean))]);
  const bySlug = new Map(covers.map((c) => [c.slug, c]));
  return posts.map((p) => ({ ...p, coverProduct: bySlug.get(p.cover) || null }));
}

r.get('/en/blog/', wrap(async (req, res) => {
  const posts = await withCovers(listPosts());
  res.render('pages/blog', {
    page: {
      title: 'Blog: guides to 3D printers, lasers and scanners',
      description: 'Practical, honest guides on 3D printers, laser engravers and 3D scanners: how the technology works and what the spec sheets leave out.',
      canonical: '/en/blog/',
    },
    posts,
    jsonLd: [breadcrumbs([['Home', '/en/'], ['Blog', '/en/blog/']])],
  });
}));

r.get('/en/blog/:slug/', wrap(async (req, res, next) => {
  const post = getPost(req.params.slug);
  if (!post) return next();
  const all = listPosts();
  const i = all.findIndex((p) => p.slug === post.slug);
  const boxSlugs = [...post.body.matchAll(/\{\{product:\s*([a-z0-9-]+)\s*\}\}/g)].map((m) => m[1]);
  const [related, [withCover], boxProducts] = await Promise.all([getProductsBySlugs(post.related), withCovers([post]), getProductsBySlugs(boxSlugs)]);
  const { html: bodyHtml, toc } = withAnchors(withProductBoxes(markdown(post.body), boxProducts, res.locals.h));
  // Share image: front matter "image:", else the 1200x630 card from scripts/make-og.py, else the cover product photo.
  const ownCard = fs.existsSync(path.join(ROOT, 'public', 'og', `${post.slug}.jpg`)) ? `/og/${post.slug}.jpg` : null;
  const image = post.image || ownCard ? absUrl(post.image || ownCard) : withCover.coverProduct?.image_url;
  const faq = parseFaq(post.body);
  res.render('pages/blog-post', {
    page: { title: post.title, description: post.description, canonical: post.url, ogType: 'article', image },
    post, bodyHtml, toc, related,
    newer: all[i - 1] || null,
    older: all[i + 1] || null,
    more: all.filter((p) => p.slug !== post.slug).slice(0, 4),
    tutorials: similarPosts(post, all, 4),
    jsonLd: [
      breadcrumbs([['Home', '/en/'], ['Blog', '/en/blog/'], [post.title, post.url]]),
      {
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description,
        datePublished: post.date, dateModified: post.updated, mainEntityOfPage: absUrl(post.url),
        ...(image ? { image } : {}),
        author: { '@type': 'Organization', name: 'BuildNReview' },
        publisher: { '@type': 'Organization', name: 'BuildNReview' },
      },
      ...(faq.length ? [{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }] : []),
    ],
  });
}));

/* ---------- Black Friday deals ---------- */
r.get('/en/black-friday/', wrap(async (req, res) => {
  const bf = blackFriday;
  const [products, categories] = await Promise.all([getProductsBySlugs(bf.deals.map((d) => d.slug)), listCategories({ nonEmpty: true })]);
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const deals = bf.deals.filter((d) => bySlug.has(d.slug)).map((d) => ({
    ...d,
    product: bySlug.get(d.slug),
    save: Math.round(d.list - d.price),
    pct: Math.round((1 - d.price / d.list) * 100),
    drop: d.prev ? Math.round(d.prev - d.price) : 0,
  }));
  const groups = categories
    .map((c) => ({ id: c.id, name: c.name, count: deals.filter((d) => d.product.category_id === c.id).length }))
    .filter((g) => g.count);
  const faq = dealFaq(bf);
  res.render('pages/black-friday', {
    page: {
      title: `Black Friday ${bf.year} deals on 3D printers, lasers and scanners`,
      description: `${deals.length} Black Friday deals on products we have reviewed, with real store prices, our scores and honest notes on which discounts are worth it.`,
      canonical: '/en/black-friday/',
      image: deals[0]?.product.image_url || undefined,
    },
    bf, deals, groups, faq,
    picks: deals.filter((d) => d.pick),
    drops: deals.filter((d) => d.drop > 0).length,
    jsonLd: [
      {
        '@context': 'https://schema.org', '@type': 'ItemList', name: `Black Friday ${bf.year} deals`,
        itemListElement: deals.map((d, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl(d.product.url), name: d.product.name })),
      },
      {
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  });
}));

/* ---------- category ---------- */
r.get('/en/category/:slug/', wrap(async (req, res, next) => {
  const category = await getCategory('slug', req.params.slug);
  if (!category) return next();
  const sort = SORT_OPTIONS.includes(req.query.sort) ? req.query.sort : 'score';
  const [products, guides, comparisons] = await Promise.all([
    listProducts({ categoryId: category.id, sort }),
    listGuides({ withProducts: false }),
    listComparisons({ withProducts: true }),
  ]);
  const catComparisons = comparisons.filter((c) => c.products.some((p) => p.category_id === category.id));
  res.render('pages/category', {
    page: {
      title: `Best ${category.name} reviews and ratings`,
      description: truncate(category.blurb || `${category.name} reviews, scores and comparisons.`),
      canonical: category.url,
    },
    category, products, sort,
    guides: guides.filter((g) => g.category_id === category.id),
    comparisons: catComparisons,
    jsonLd: [breadcrumbs([['Home', '/en/'], [category.name, category.url]]), itemList(products)],
  });
}));

/* ---------- review ---------- */
r.get('/en/review/:slug/', wrap(async (req, res, next) => {
  const product = await getProduct('slug', req.params.slug);
  if (!product) return next();
  (req.get('user-agent') === AGENT ? null : addView(product.id)).catch(() => {});

  const [related, comparisons, sponsor] = await Promise.all([
    listProducts({ categoryId: product.category_id, excludeId: product.id, sort: 'score', limit: 4 }),
    listComparisons({ withProducts: true }),
    pickSponsor(product),
  ]);
  const { html: bodyHtml, toc } = withAnchors(markdown(product.body));
  const cat = product.category;
  res.render('pages/review', {
    page: {
      title: product.title || `${product.name} review`,
      description: truncate(product.summary || product.verdict),
      canonical: product.url,
      ogType: 'article',
      image: product.image_url,
    },
    product, related, sponsor, bodyHtml, toc,
    guides: guidesForProducts([product.slug], 4),
    comparisons: comparisons.filter((c) => c.product_slugs.includes(product.slug)),
    scoreKeys: SCORE_KEYS,
    jsonLd: [
      productLd(product),
      breadcrumbs([['Home', '/en/'], ...(cat ? [[cat.name, cat.url]] : []), [product.name, product.url]]),
    ],
  });
}));

/* ---------- compare ---------- */
r.get('/en/compare/', wrap(async (req, res) => {
  // ?items=a,b (compare tray links) or ?slot=a&slot=b (the builder form)
  const raw = req.query.items || [].concat(req.query.slot || []).join(',');
  const slugs = String(raw).split(',').map((s) => s.trim()).filter(Boolean).slice(0, 4);
  const [comparisons, all, categories] = await Promise.all([
    listComparisons({ withProducts: true }),
    listProducts({ sort: 'name' }),
    listCategories({ nonEmpty: true }),
  ]);
  const picked = slugs.length ? await getProductsBySlugs([...new Set(slugs)]) : [];
  res.render('pages/compare-index', {
    page: {
      title: picked.length >= 2 ? `${picked.map((p) => p.name).join(' vs ')}: side-by-side` : 'Compare products side by side',
      description: 'Put up to four 3D printers, tools or appliances side by side: scores, specs, pros, cons and prices.',
      canonical: '/en/compare/',
      noindex: slugs.length > 0,
    },
    comparisons, all, categories, picked, scoreKeys: SCORE_KEYS,
  });
}));

r.get('/en/compare/:slug/', wrap(async (req, res, next) => {
  const comparison = await getComparison('slug', req.params.slug);
  if (!comparison || comparison.products.length < 2) return next();
  const others = (await listComparisons({ withProducts: true })).filter((c) => c.id !== comparison.id).slice(0, 3);
  const extras = getCompareExtras(comparison.slug);
  res.render('pages/compare', {
    extrasHtml: extras ? markdown(extras.body) : '',
    page: { title: comparison.title, description: truncate(comparison.intro), canonical: comparison.url, ogType: 'article', ...COMPARISON_SEO[comparison.slug] },
    comparison, others, scoreKeys: SCORE_KEYS,
    guides: guidesForProducts(comparison.products.map((p) => p.slug), 4),
    jsonLd: [
      breadcrumbs([['Home', '/en/'], ['Compare', '/en/compare/'], [comparison.title, comparison.url]]),
      ...(extras && extras.faq.length ? [{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: extras.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }] : []),
    ],
  });
}));

/* ---------- best-of guides ---------- */
r.get('/en/best/', wrap(async (req, res) => {
  const guides = await listGuides({ withProducts: true });
  res.render('pages/guides', {
    page: { title: 'Best-of buying guides', description: 'Our top picks in every category, ranked by test score and value.', canonical: '/en/best/' },
    guides,
  });
}));

// Custom share images for best-of guides (file in public/social/).
const GUIDE_SHARE_IMAGES = { 'best-multicolor-3d-printers': '/social/best-multicolor-3d-printers-social.jpg' };

r.get('/en/best/:slug/', wrap(async (req, res, next) => {
  const guide = await getGuide('slug', req.params.slug);
  if (!guide) return next();
  const category = guide.category_id ? await getCategory('id', guide.category_id) : null;
  // Optional buying-guide text, FAQ and sidebar from content/guides/<slug>.md.
  const extras = getGuideExtras(guide.slug);
  let extrasHtml = '';
  let toc = [];
  let more = [];
  if (extras) {
    ({ html: extrasHtml, toc } = withAnchors(markdown(extras.body)));
    const all = listPosts();
    more = extras.posts.map((s) => all.find((p) => p.slug === s)).filter(Boolean);
    if (!more.length) more = all.slice(0, 4);
    if (extras.updated) guide.updated_at = extras.updated;
  }
  res.render('pages/guide', {
    extras, extrasHtml, toc, more,
    page: { title: guide.title, description: truncate(guide.intro), canonical: guide.url, ogType: 'article', image: GUIDE_SHARE_IMAGES[guide.slug] ? absUrl(GUIDE_SHARE_IMAGES[guide.slug]) : guide.entries[0]?.product.image_url, ...GUIDE_SEO[guide.slug] },
    guide, category,
    jsonLd: [
      breadcrumbs([['Home', '/en/'], ['Best of', '/en/best/'], [guide.title, guide.url]]),
      itemList(guide.entries.map((e) => e.product)),
      ...(extras && extras.faq.length ? [{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: extras.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }] : []),
    ],
  });
}));

/* ---------- search ---------- */
r.get('/en/search/', wrap(async (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 80);
  const results = await listProducts(q ? { q, sort: 'score', limit: 48 } : { sort: 'score' });
  const categories = await listCategories({ nonEmpty: true });
  res.render('pages/search', {
    page: { title: q ? `Search results for “${q}”` : 'Search reviews', description: 'Search all BuildNReview reviews.', canonical: '/en/search/', noindex: true },
    q, results, categories,
  });
}));

r.get('/api/search', wrap(async (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 80);
  if (q.length < 2) return res.json({ results: [] });
  const items = await listProducts({ q, sort: 'score', limit: 8 });
  res.set('Cache-Control', 'public, max-age=60');
  res.json({
    results: items.map((p) => ({ name: p.name, brand: p.brand, url: p.url, score: p.overall, category: p.category?.name || '' })),
  });
}));

/* ---------- static pages ---------- */
const staticPages = {
  'how-we-test': { title: 'How we review and score', description: 'Our review process, the four scoring criteria and how the overall score is weighted.' },
  disclosure: { title: 'Affiliate disclosure', description: 'How BuildNReview earns money and why it never changes our verdicts.' },
  about: { title: 'About BuildNReview', description: 'Who we are and why we review 3D printers, DIY tools and home appliances.' },
  privacy: { title: 'Privacy policy', description: 'What data BuildNReview collects and how it is used.' },
};
for (const [slug, meta] of Object.entries(staticPages)) {
  r.get(`/en/${slug}/`, (req, res) => {
    res.render(`pages/${slug}`, { page: { ...meta, canonical: `/en/${slug}/` }, scoreKeys: SCORE_KEYS, weights: SCORE_WEIGHTS });
  });
}

/* ---------- email signup (3D printer guide) ---------- */
const signups = new Map(); // ip -> { n, reset }
function tooMany(ip) {
  const t = Date.now();
  if (signups.size > 5000) signups.clear();
  const s = signups.get(ip);
  if (!s || s.reset < t) { signups.set(ip, { n: 1, reset: t + 10 * 60 * 1000 }); return false; }
  s.n += 1;
  return s.n > 5;
}

// Each signup form names its list; unknown or missing values use the printer guide.
const SIGNUP_LISTS = {
  '3d-printer-guide': '/en/3d-printer-guide/',
  '3d-design': '/en/3d-design-software-for-3d-printing/',
  '3d-design-ads': '/en/3d-design-tools/',
  'site-footer': '/en/3d-printer-guide/',
};

r.post('/subscribe', wrap(async (req, res) => {
  const list = Object.hasOwn(SIGNUP_LISTS, req.body?.list) ? req.body.list : '3d-printer-guide';
  const page = SIGNUP_LISTS[list];
  const done = `${page}checklist/`;
  if (req.body?.website) return res.redirect(303, done); // honeypot: bots fill every field
  if (tooMany(req.ip)) return res.redirect(303, `${page}?signup=slow#checklist`);
  const email = cleanEmail(req.body?.email);
  if (!email) return res.redirect(303, `${page}?signup=invalid#checklist`);
  await addSubscriber(email, list);
  res.redirect(303, done);
}));

/* ---------- affiliate redirect ---------- */
r.get(['/go', '/go/', '/go/:slug'], wrap(async (req, res) => {
  res.set('X-Robots-Tag', 'noindex, nofollow');
  const fallback = res.locals.settings.affiliate_default_url;
  if (!req.params.slug) return res.redirect(302, withSourceCode(fallback, req.query.c));
  const product = await getProduct('slug', req.params.slug);
  if (!product) return res.redirect(302, withSourceCode(fallback, req.query.c));
  addClick(product.id).catch(() => {});
  res.redirect(302, withSourceCode(product.affiliate_url || fallback, req.query.c));
}));

/** Adds the source code from site.js as Awin clickref or Impact subId1. Other links are left alone. */
function withSourceCode(target, raw) {
  const code = String(raw || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 40);
  if (!code) return target;
  try {
    const url = new URL(target);
    let param = '';
    if (url.hostname === 'www.awin1.com') param = 'clickref';
    else if (/\.(sjv\.io|pxf\.io)$/.test(url.hostname)) param = 'subId1';
    if (!param || url.searchParams.has(param)) return target;
    url.searchParams.set(param, code);
    return url.href;
  } catch {
    return target;
  }
}

/* ---------- uploaded images ---------- */
r.get('/media/:id', wrap(async (req, res, next) => {
  const m = await getMedia(req.params.id);
  if (!m) return next();
  res.set('Content-Type', m.mime);
  res.set('Cache-Control', 'public, max-age=31536000, immutable');
  res.send(Buffer.from(m.data));
}));

/* ---------- SEO files ---------- */
r.get('/indexnow-status.json', wrap(async (req, res) => res.json(await lastStatus())));

r.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nDisallow: /admin\nDisallow: /go/\nDisallow: /api/\nDisallow: /en/search/\n\nSitemap: ${absUrl('/sitemap.xml')}\n`);
});

// The old Astro site published /sitemap-index.xml; keep it working for Search Console.
r.get(['/sitemap-index.xml', '/sitemap-0.xml'], (req, res) => res.redirect(301, '/sitemap.xml'));

r.get('/sitemap.xml', wrap(async (req, res) => {
  const [cats, products, comps, guides] = await Promise.all([listCategories({ nonEmpty: true }), listProducts({}), listComparisons(), listGuides()]);
  const urls = [
    { loc: '/en/', pri: '1.0' },
    ...cats.map((c) => ({ loc: c.url, pri: '0.8' })),
    ...products.map((p) => ({ loc: p.url, lastmod: isoDate(p.updated_at), pri: '0.9' })),
    { loc: '/en/black-friday/', lastmod: blackFriday.checkedAt, pri: '0.9' },
    { loc: '/en/blog/', pri: '0.7' },
    ...listPosts().map((p) => ({ loc: p.url, lastmod: p.updated, pri: '0.7' })),
    { loc: '/en/compare/', pri: '0.6' },
    ...comps.map((c) => ({ loc: c.url, lastmod: isoDate(c.updated_at), pri: '0.7' })),
    { loc: '/en/best/', pri: '0.6' },
    ...guides.map((g) => ({ loc: g.url, lastmod: isoDate(g.updated_at), pri: '0.8' })),
    ...Object.keys(staticPages).map((s) => ({ loc: `/en/${s}/`, pri: '0.3' })),
  ];
  const body = urls.map((u) =>
    `  <url><loc>${absUrl(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}<priority>${u.pri}</priority></url>`).join('\n');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
}));

export default r;

/* ================= helpers ================= */

function dealFaq(bf) {
  return [
    { q: `When is Black Friday ${bf.year}?`, a: `Black Friday is Friday, November 27, ${bf.year}, and Cyber Monday is November 30. Several stores started early, so many prices on this page are already live.` },
    { q: 'How do you choose these deals?', a: 'We only list products we have reviewed, and we read each price from the brand’s own US store on the date shown. A commission never changes which products appear or how they score.' },
    { q: 'Is the crossed-out price the real old price?', a: 'It is the list price the store shows, and products often sell below it for months. That is why we mark real price drops separately: those products are cheaper now than when we last recorded the price.' },
    { q: 'Should I buy now or wait until November 27?', a: 'If a product shows a price drop and you need it soon, buying now is reasonable. Otherwise check the store’s price-protection policy, because some brands cut prices again closer to Black Friday.' },
    { q: 'Why does the price differ from the store?', a: 'Sale prices change often and vary by region, warehouse and bundle. The store’s checkout price is the one that counts, so always confirm it before you buy.' },
  ];
}

/**
 * The "Maker pick" box shown on every review. It promotes the category's sponsor product
 * (set in Admin > Categories), or the best-scoring product that has an affiliate link.
 */
async function pickSponsor(product) {
  const cat = product.category;
  if (cat?.sponsor_product_id && cat.sponsor_product_id !== product.id) {
    const p = await getProduct('id', cat.sponsor_product_id);
    if (p) return p;
  }
  // Fall back to the best-scored affiliate product, preferring the same category.
  const candidates = await listProducts({ sort: 'score', excludeId: product.id });
  const withLink = candidates.filter((p) => p.affiliate_url);
  return withLink.find((p) => p.category_id === product.category_id) || withLink[0] || null;
}

/**
 * Replaces a {{product: slug}} paragraph in a blog post with an inline price box, the way news sites show a product
 * widget mid-article. Unknown or unpublished slugs are dropped.
 */
function withProductBoxes(html, products, h) {
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  return html.replace(/<p>\{\{product:\s*([a-z0-9-]+)\s*\}\}<\/p>/g, (m, slug) => {
    const p = bySlug.get(slug);
    if (!p) return '';
    const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const store = esc((p.affiliate_label || '').replace(/^Check price at /, '') || p.brand);
    return `<aside class="inline-product">
  <a class="inline-product-media" href="${p.url}" tabindex="-1" aria-hidden="true">${p.image_url ? `<img src="${esc(h.img(p.image_url, 320))}" alt="" loading="lazy" decoding="async" width="160" height="160">` : ''}</a>
  <div class="inline-product-body">
    <p class="inline-product-name"><a href="${p.url}">${esc(p.name)}</a></p>
    <p class="inline-product-meta">Our score <strong>${p.overall.toFixed(1)}/10</strong> · ${esc(p.best_for || '')}</p>
  </div>
  <div class="inline-product-actions">
    ${p.affiliate_url ? `<a class="btn btn-dark btn-sm" href="${h.goUrl(p)}" rel="sponsored nofollow noopener" target="_blank">${p.price_usd ? `${h.fmtPrice(p.price_usd)} at ${store}` : `Check price at ${store}`}</a>` : ''}
    ${amazonUrl(p) ? `<a class="btn btn-outline btn-sm" href="${esc(amazonUrl(p))}" rel="sponsored nofollow noopener" target="_blank">View on Amazon</a>` : ''}
    <a class="read-link" href="${p.url}">Read our review</a>
  </div>
</aside>`;
  });
}

/** Turns HTML entities back into characters (the TOC text is escaped again by the template). */
function decodeEntities(str) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…' };
  return str
    .replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/gi, (m, n) => (n.toLowerCase() in named ? named[n.toLowerCase()] : m));
}

/** Adds id anchors to <h2> headings and returns a table of contents. */
function withAnchors(html) {
  const toc = [];
  const used = new Set();
  const out = html.replace(/<h2>(.*?)<\/h2>/g, (m, inner) => {
    const raw = inner.replace(/<[^>]+>/g, '');
    const text = decodeEntities(raw);
    let id = slugify(raw) || 'section'; // ids unchanged so existing #anchors keep working
    while (used.has(id)) id += '-2';
    used.add(id);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

function breadcrumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absUrl(path) })),
  };
}

function itemList(products) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl(p.url), name: p.name })),
  };
}

function productLd(p) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    brand: { '@type': 'Brand', name: p.brand },
    model: p.model,
    description: p.summary,
    review: {
      '@type': 'Review',
      name: p.title,
      author: { '@type': 'Organization', name: 'BuildNReview' },
      publisher: { '@type': 'Organization', name: 'BuildNReview' },
      datePublished: isoDate(p.published_at),
      dateModified: isoDate(p.updated_at),
      reviewBody: p.verdict,
      reviewRating: { '@type': 'Rating', ratingValue: p.overall, bestRating: 10, worstRating: 0 },
      positiveNotes: { '@type': 'ItemList', itemListElement: p.pros.map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })) },
      negativeNotes: { '@type': 'ItemList', itemListElement: p.cons.map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })) },
    },
  };
  if (p.image_url) ld.image = p.image_url.startsWith('http') ? p.image_url : absUrl(p.image_url);
  if (p.price_usd) ld.offers = { '@type': 'Offer', priceCurrency: 'USD', price: p.price_usd, url: absUrl(p.url), availability: 'https://schema.org/InStock' };
  return ld;
}
