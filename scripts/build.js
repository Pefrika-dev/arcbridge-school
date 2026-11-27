'use strict';

const fs = require('node:fs');
const path = require('node:path');
const L = require('./lib');

const ROOT = path.join(__dirname, '..');
const site = L.site;
const icon = L.icon;
const wa = L.wa;
const levelCard = L.levelCard;
const featureCard = L.featureCard;
const ctaBand = L.ctaBand;

const home = [
  '<section class="hero"><div class="container hero__inner"><div class="hero__content">',
  '  <p class="eyebrow eyebrow--light">Admissions open · 2027 academic year</p>',
  '  <h1>' + site.motto + '</h1>',
  '  <p class="hero__lead">A safe, modern, learner-friendly private primary school in Nyabisawa, Migori County, offering affordable quality education for local and middle-class families.</p>',
  '  <p class="hero__sub">' + site.motto2 + '</p>',
  '  <div class="hero__actions">',
  '    <a class="btn btn--gold" href="' + wa('Hello Arcbridge School, I would like to enquire about 2027 admission.') + '" target="_blank" rel="noopener noreferrer">Enrol via WhatsApp ' + icon('arrow', 'icon icon--inline') + '</a>',
  '    <a class="btn btn--ghost-light" href="/contact.html">Plan a visit</a>',
  '  </div></div>',
  '  <aside class="hero-card" aria-label="Quick school facts">',
  '    <p class="hero-card__eyebrow"><span class="dot" aria-hidden="true"></span>Current intake</p>',
  '    <p class="hero-card__big">2027</p>',
  '    <p class="hero-card__label">Academic year · limited slots per class</p><div class="hero-card__rule"></div>',
  '    <p class="hero-card__row">' + icon('pin') + ' Nyabisawa, Migori County</p>',
  '    <p class="hero-card__row">' + icon('clock') + ' ' + site.hours + '</p>',
  '    <p class="hero-card__row">' + icon('check') + ' Free interview · no hidden charges</p>',
  '    <a class="hero-card__link" href="/admissions.html">Admissions ' + icon('arrow', 'icon icon--inline') + '</a>',
  '  </aside></div></section>',
  '<section class="strip" aria-label="School highlights"><div class="container strip__grid">',
  '  <div>' + icon('book') + '<span>CBC / CBE curriculum</span></div>',
  '  <div>' + icon('laptop') + '<span>Dedicated ICT Hub</span></div>',
  '  <div>' + icon('bus') + '<span>School transport</span></div>',
  '  <div>' + icon('meal') + '<span>Balanced meals</span></div>',
  '</div></section>',
  '<section class="section"><div class="container split"><div>',
  '  <p class="eyebrow">Welcome to Arcbridge</p><h2>A school built for curious children and confident parents</h2>',
  '  <p class="lead">Arcbridge School — also called Arcbridge Academy — is a modern private primary institution in Nyabisawa, Migori County. We combine the Kenyan Competency-Based Curriculum with small classes, caring teachers and practical facilities so every child is seen, supported and challenged.</p>',
  '  <p>Our purpose is simple: ' + site.slogan.toLowerCase() + '. Families choose us for affordable quality education, a safe campus and a learning environment where children can build strong foundations in literacy, numeracy, confidence and character.</p>',
  '  <a class="link-arrow" href="/about.html">More about us ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div><div class="statement-card">',
  '  <p class="statement-card__quote">“' + site.motto + '”</p>',
  '  <p class="statement-card__sub">' + site.motto2 + '</p><div class="statement-card__rule"></div>',
  '  <p>Everyday is Our School Open Day. Parents are welcome to walk in, tour the classrooms and meet the teachers — no appointment needed.</p>',
  '  <a class="btn btn--outline" href="/contact.html">Plan your visit</a>',
  '</div></div></section>',
  '<section class="section section--tint"><div class="container"><div class="section-head"><div><p class="eyebrow">Learning pathways</p><h2>From playgroup to Grade 6</h2></div><a class="link-arrow" href="/academics.html">Full academics ' + icon('arrow', 'icon icon--inline') + '</a></div>',
  '  <div class="cards cards--three">',
  levelCard('01', 'Pre-School', 'Playgroup to Pre-Primary 2', 'Play, foundational learning and nurturing care in the earliest years.'),
  levelCard('02', 'Lower School', 'Grades 1 to 3', 'Strong foundations in literacy, numeracy, routine and confidence.'),
  levelCard('03', 'Middle School', 'Grades 4 to 6', 'Practical CBC delivery, critical thinking, discipline and independence.'),
  '  </div></div></section>',
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Why Arcbridge</p><h2>Practical things that matter every day</h2></div></div><div class="cards cards--three">',
  featureCard('laptop', 'ICT Hub', 'A dedicated, well-equipped space where learners gain early computer literacy and digital skills.'),
  featureCard('language', 'Foreign Languages', 'Early exposure to other languages to broaden communication and confidence.'),
  featureCard('people', 'Caring Teachers, Small Classes', 'Qualified, attentive teachers with smaller classes so each child gets individual attention.'),
  featureCard('shield', 'Safe, Modern Campus', 'Spacious classrooms, a clean compound for learning and play, and a secure guarded gate.'),
  featureCard('bus', 'School Transport', 'Safe, reliable buses along the Migori–Muhuru Road corridor and surrounding areas.'),
  featureCard('meal', 'Nutrition & Meals', 'Balanced meals on campus to support health, attention and steady learning.'),
  featureCard('sports', 'Sports, Clubs & Talent', 'Co-curricular activities that encourage creativity, teamwork and confidence.'),
  '  </div></div></section>',
  ctaBand(),
  '<section class="section section--tint"><div class="container split split--reverse"><div class="map-panel"><iframe title="Map showing Arcbridge School area in Nyabisawa, Migori" src="' + site.map + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div><div>',
  '  <p class="eyebrow">Find us</p><h2>Walk in — everyday is our open day</h2><p>' + site.road + '</p>',
  '  <p class="detail-row">' + icon('pin') + '<span>' + site.address + '</span></p>',
  '  <p class="detail-row">' + icon('clock') + '<span>' + site.hours + '<br><small>Administration: ' + site.adminHours + '</small></span></p>',
  '  <p class="detail-row">' + icon('phone') + '<span><a href="tel:' + site.phone1.replace(/\s/g, '') + '">' + site.phone1 + '</a><br><a href="tel:' + site.phone2.replace(/\s/g, '') + '">' + site.phone2 + '</a></span></p>',
  '  <a class="btn btn--primary" href="' + site.mapLink + '" target="_blank" rel="noopener noreferrer">Open directions ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div></div></section>',
].join('\n');

const inner = require('./build-inner');

const pages = [
  ['index.html', 'Private primary school in Nyabisawa, Migori County', 'Arcbridge School — CBC / CBE, ICT Hub, transport, meals and 2027 admissions. Where Knowledge Is Power.', home],
  ['about.html', 'About', 'Learn about Arcbridge School in Nyabisawa, Migori County — our identity, values and open-door culture.', inner.about],
  ['academics.html', 'Academics', 'Pre-School, Lower School and Middle School at Arcbridge School, following the Kenyan CBC / CBE curriculum.', inner.academics],
  ['campus-life.html', 'Campus Life', 'ICT Hub, safe campus, school transport, meals and co-curricular activities at Arcbridge School, Migori.', inner.campus],
  ['admissions.html', 'Admissions', '2027 admissions are open at Arcbridge School. Free interview, no hidden charges and limited slots per class.', inner.admissions],
  ['contact.html', 'Contact & Visit', 'Contact Arcbridge School in Nyabisawa, Migori County. Every day is our school open day.', inner.contact],
];

for (const [file, title, description, body] of pages) {
  fs.writeFileSync(path.join(ROOT, file), L.page(title, description, body) + '\n');
  console.log('wrote ' + file);
}
