'use strict';

const site = {
  name: 'Arcbridge School',
  alias: 'Arcbridge Academy',
  motto: 'Where Knowledge Is Power',
  motto2: 'Where Quality Education Builds a Brighter Future',
  slogan: 'Dream Big, Learn More, Achieve More',
  phone1: '+254 731 733 733',
  wa1: '254731733733',
  phone2: '+254 118 949 489',
  wa2: '254118949489',
  email1: 'info@arcbridgemigoriacademy.sc.ke',
  email2: 'arcbridgeschoolk@gmail.com',
  facebook: 'https://www.facebook.com/arcbridgeschoolkenya',
  address: 'Nyabisawa, Kakrao Ward, Suna East Constituency, Migori County, Kenya',
  road: 'Along the Migori–Muhuru (Migori–Sori) Road, next to Nyabisawa Girls High School and directly opposite Nyabisawa Primary School.',
  hours: 'Monday to Friday, 7:30 AM – 5:30 PM',
  adminHours: 'Monday to Friday, 8:30 AM – 4:00 PM',
  map: 'https://www.google.com/maps?q=Nyabisawa%20Primary%20School%2C%20Migori%2C%20Kenya&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Nyabisawa%20Primary%20School%2C%20Migori%2C%20Kenya',
};

const nav = [
  ['/', 'Home'], ['/about.html', 'About'], ['/academics.html', 'Academics'],
  ['/campus-life.html', 'Campus Life'], ['/admissions.html', 'Admissions'], ['/contact.html', 'Contact'],
];

const iconPaths = {
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 5.5v15"/><path d="M9 7h7"/>',
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  bus: '<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 10h16"/><path d="M7 20v-3"/><path d="M17 20v-3"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/>',
  meal: '<path d="M5 3v7a3 3 0 0 0 6 0V3"/><path d="M8 3v18"/><path d="M17 3v18"/><path d="M17 3c2.5 1.5 3 4 3 7h-3"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  language: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3 3 15 0 18"/><path d="M12 3c-3 3-3 15 0 18"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 20c0-2.5 1-4 3-4s2 1.5 2 4"/>',
  sports: '<circle cx="12" cy="12" r="9"/><path d="M12 3c3 2.5 4.5 5.5 4.5 9S15 18.5 12 21"/><path d="M12 3c-3 2.5-4.5 5.5-4.5 9S9 18.5 12 21"/><path d="M3 12h18"/>',
  check: '<path d="M5 12l4 4L19 6"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
};

function icon(name, className) {
  const cls = className || 'icon';
  return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (iconPaths[name] || '') + '</svg>';
}

function wa(message) {
  return 'https://wa.me/' + site.wa1 + '?text=' + encodeURIComponent(message);
}

function topbar() {
  return [
    '<div class="topbar"><div class="container topbar__inner">',
    '  <a class="topbar__item" href="tel:' + site.phone1.replace(/\s/g, '') + '">' + icon('phone') + '<span>' + site.phone1 + '</span></a>',
    '  <a class="topbar__item" href="mailto:' + site.email1 + '">' + icon('mail') + '<span>' + site.email1 + '</span></a>',
    '</div></div>',
  ].join('\n');
}

function header() {
  const links = nav.map(([href, label]) => '      <a href="' + href + '">' + label + '</a>').join('\n');
  return [
    '<a class="skip-link" href="#main">Skip to content</a>',
    '<header class="site-header"><div class="container header__inner">',
    '  <a class="brand" href="/" aria-label="' + site.name + ' home">',
    '    <span class="brand__mark" aria-hidden="true">AB</span>',
    '    <span class="brand__text"><strong>' + site.name + '</strong><small>' + site.motto + '</small></span>',
    '  </a>',
    '  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span><span class="sr-only">Menu</span></button>',
    '  <nav class="site-nav" id="site-nav" aria-label="Main navigation">',
    links,
    '    <a class="nav-wa" href="' + wa('Hello Arcbridge School, I would like to enquire about admission.') + '" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>',
    '  </nav>',
    '</div></header>',
  ].join('\n');
}

function footer() {
  const links = nav.map(([href, label]) => '      <a href="' + href + '">' + label + '</a>').join('\n');
  return [
    '<footer class="site-footer"><div class="container footer__grid">',
    '  <div><a class="footer-brand" href="/">' + site.name + '</a><p>' + site.motto2 + '</p><p class="footer__note">Private primary education in Nyabisawa, Migori County, for families who value strong foundations and a safe campus.</p></div>',
    '  <div><h2 class="footer__title">Explore</h2>' + links + '</div>',
    '  <div><h2 class="footer__title">Visit</h2><p>' + site.address + '</p><p>' + site.hours + '</p><a href="' + site.mapLink + '" target="_blank" rel="noopener noreferrer">Open in Google Maps ' + icon('arrow', 'icon icon--inline') + '</a></div>',
    '  <div><h2 class="footer__title">Contact</h2><a href="tel:' + site.phone1.replace(/\s/g, '') + '">' + site.phone1 + '</a><a href="tel:' + site.phone2.replace(/\s/g, '') + '">' + site.phone2 + '</a><a href="mailto:' + site.email2 + '">' + site.email2 + '</a><a href="' + site.facebook + '" target="_blank" rel="noopener noreferrer">Facebook ' + icon('arrow', 'icon icon--inline') + '</a><a href="/admissions.html">Admission details ' + icon('arrow', 'icon icon--inline') + '</a></div>',
    '</div><div class="container footer__bottom">',
    '  <p>&copy; <span data-year>2026</span> ' + site.name + '. All rights reserved.</p>',
    '  <p class="footer__credit">Designed and developed by <a href="https://www.thomashondochacha.co.ke" target="_blank" rel="noopener noreferrer">Thomas Hondo Chacha</a></p>',
    '</div></footer>',
    '<a class="whatsapp-float" href="' + wa('Hello Arcbridge School, I would like to enquire about admission for 2027.') + '" target="_blank" rel="noopener noreferrer" aria-label="Chat with Arcbridge School on WhatsApp">' + icon('phone') + '<span>Chat on WhatsApp</span></a>',
  ].join('\n');
}

function page(title, description, body) {
  return [
    '<!doctype html><html lang="en"><head>',
    '  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <title>' + title + ' | ' + site.name + '</title>',
    '  <meta name="description" content="' + description + '">',
    '  <meta name="theme-color" content="#10243b">',
    '  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 64 64\'%3E%3Crect width=\'64\' height=\'64\' rx=\'14\' fill=\'%2310243b\'/%3E%3Cpath d=\'M18 46 32 16l14 30M24 36h16\' stroke=\'%23d8b46a\' stroke-width=\'4\' fill=\'none\' stroke-linecap=\'round\'/%3E%3C/svg%3E">',
    '  <link rel="stylesheet" href="/assets/css/site.css">',
    '  <script src="/assets/js/site.js" defer></script>',
    '</head><body>',
    topbar(),
    header(),
    '<main id="main">' + body + '</main>',
    footer(),
    '</body></html>',
  ].join('\n');
}

function levelCard(badge, title, level, text) {
  return '<article class="level-card"><span class="level-card__badge">' + badge + '</span><h3>' + title + '</h3><p class="level-card__level">' + level + '</p><p>' + text + '</p></article>';
}

function featureCard(name, title, text) {
  return '<article class="feature-card">' + icon(name) + '<h3>' + title + '</h3><p>' + text + '</p></article>';
}

function ctaBand() {
  return [
    '<section class="cta-band"><div class="container cta-band__inner"><div>',
    '  <p class="eyebrow eyebrow--light">Admissions open · 2027 academic year</p>',
    '  <h2>' + site.slogan + '</h2>',
    '  <p>Limited slots per class. Free interview and admission, with no hidden charges.</p>',
    '</div><div class="cta-band__actions">',
    '  <a class="btn btn--gold" href="' + wa('Hello Arcbridge School, I would like to enquire about 2027 admission.') + '" target="_blank" rel="noopener noreferrer">Enrol via WhatsApp ' + icon('arrow', 'icon icon--inline') + '</a>',
    '  <a class="btn btn--ghost-light" href="/admissions.html">See admissions</a>',
    '</div></div></section>',
  ].join('\n');
}

module.exports = { site, nav, icon, wa, page, levelCard, featureCard, ctaBand };
