'use strict';

const L = require('./lib');
const site = L.site;
const icon = L.icon;
const wa = L.wa;
const levelCard = L.levelCard;
const featureCard = L.featureCard;
const ctaBand = L.ctaBand;

function pageHero(eyebrow, title, text) {
  return '<section class="page-hero"><div class="container page-hero__inner"><p class="eyebrow eyebrow--light">' + eyebrow + '</p><h1>' + title + '</h1><p>' + text + '</p></div></section>';
}

const about = [
  pageHero('About Arcbridge School', 'Where quality education builds a brighter future', 'A safe, modern and learner-friendly private primary school in Nyabisawa, Migori County.'),
  '<section class="section"><div class="container split"><div>',
  '  <p class="eyebrow">Our identity</p><h2>Clear values, practical learning</h2>',
  '  <p class="lead">We are Arcbridge School, also called Arcbridge Academy. Our motto is “' + site.motto + '”, and our guiding phrase is “' + site.motto2 + '”. We exist to make affordable, quality education accessible to local and middle-class families in Migori County.</p>',
  '  <p>Our school day is built around the Kenyan Competency-Based Curriculum, strong teacher attention and a campus that is clean, spacious and secure. We want children to learn confidently, ask questions and grow into capable young people.</p>',
  '</div><div class="quote-card"><p class="quote-card__mark" aria-hidden="true">“</p><blockquote>' + site.slogan + '</blockquote><p>Dream Big · Learn More · Achieve More</p></div></div></section>',
  '<section class="section section--tint"><div class="container"><div class="section-head"><div><p class="eyebrow">What we stand for</p><h2>Safety, attention and real foundations</h2></div></div><div class="cards cards--three">',
  featureCard('shield', 'A secure campus', 'A guarded gate and a clean compound give children room to learn and play with confidence.'),
  featureCard('people', 'Small classes', 'Smaller class sizes mean teachers can notice each child’s strengths and support gaps early.'),
  featureCard('book', 'Strong foundations', 'Literacy, numeracy and practical CBC learning are prioritised from the earliest years.'),
  featureCard('laptop', 'Early digital skills', 'Our ICT Hub introduces learners to computers and digital confidence early.'),
  featureCard('meal', 'Healthy learners', 'Balanced meals support concentration, health and steady participation.'),
  featureCard('sports', 'Whole-child growth', 'Sports, clubs and talent activities build creativity, teamwork and discipline.'),
  '  </div></div></section>',
  '<section class="section"><div class="container split split--reverse"><div class="info-panel"><h3>Open day, every day</h3><p>Parents do not need an appointment. Walk into the campus during school hours, see the classrooms, meet the teachers and ask questions about your child’s placement.</p><p class="detail-row">' + icon('clock') + '<span>' + site.hours + '</span></p><p class="detail-row">' + icon('pin') + '<span>' + site.road + '</span></p><a class="btn btn--primary" href="/contact.html">Contact & directions</a></div><div>',
  '  <p class="eyebrow">Leadership & staff</p><h2>Teachers who know your child</h2>',
  '  <p>Our teachers are qualified, attentive and supported by small class sizes. The Head Teacher and team welcome parent conversation — the open-door culture is part of how we keep children safe and learning.</p>',
  '  <p class="footer__note">Names and photographs of the Head Teacher and staff can be added here once the school confirms them and consents to publication.</p>',
  '</div></div></section>',
  ctaBand(),
].join('\n');

const academics = [
  pageHero('Academics', 'CBC learning, stage by stage', 'Playgroup to Grade 6, with strong foundations, practical delivery and early digital exposure.'),
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Our curriculum</p><h2>Kenyan Competency-Based Curriculum</h2></div></div>',
  '  <p class="lead section-lead">Arcbridge School follows the Kenyan CBC / CBE framework. Learning is practical, learner-centred and staged so children build competence step by step.</p>',
  '  <div class="cards cards--three">',
  levelCard('PG–PP2', 'Pre-School', 'Early Years', 'Playgroup, Pre-Primary 1 and Pre-Primary 2. Learning through play, foundational skills, nurturing care and routine.'),
  levelCard('1–3', 'Lower School', 'Foundation', 'Grades 1 to 3. Building strong literacy, numeracy, confidence and learning habits.'),
  levelCard('4–6', 'Middle School', 'Practical CBC', 'Grades 4 to 6. Practical CBC delivery, critical thinking, discipline and growing independence.'),
  '  </div></div></section>',
  '<section class="section section--tint"><div class="container split"><div>',
  '  <p class="eyebrow">Beyond the classroom</p><h2>ICT Hub and foreign languages</h2>',
  '  <p class="lead">Two practical additions make Arcbridge learning broader than the textbook: early computer literacy in our ICT Hub, and early exposure to foreign languages.</p>',
  '  <p>The ICT Hub gives learners hands-on time with computers and digital tools. Foreign-language exposure broadens communication skills and helps children become more confident speakers and listeners.</p>',
  '</div><div class="cards cards--stack">',
  featureCard('laptop', 'ICT Hub', 'A dedicated, well-equipped room for computer literacy and early digital skills.'),
  featureCard('language', 'Foreign Languages', 'Early exposure that widens communication and cultural awareness.'),
  featureCard('book', 'Revision & planning', 'Structured support that helps pupils stay on top of CBC learning areas.'),
  '  </div></div></section>',
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Assessment approach</p><h2>Continuous, not frightening</h2></div></div><div class="prose-grid">',
  '  <p>Learning is assessed continuously through classwork, practical tasks, teacher observation and learner participation. The goal is to see what each child understands, celebrate progress and support gaps early.</p>',
  '  <p>Placement and class recommendations are made by the school based on the child’s learning needs and the current curriculum requirements. Any national assessment information is shared only when it has been officially released.</p>',
  '</div></div></section>',
  ctaBand(),
].join('\n');

const campus = [
  pageHero('Campus Life', 'A safe place to learn, play and grow', 'Spacious classrooms, a clean compound, a guarded gate, transport, meals and co-curricular activity.'),
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Facilities</p><h2>Designed for everyday school life</h2></div></div><div class="cards cards--three">',
  featureCard('laptop', 'ICT Hub', 'A dedicated, well-equipped space where learners gain early computer literacy and digital skills.'),
  featureCard('shield', 'Safe & modern campus', 'Spacious modern classrooms, a clean compound and a secure guarded gate.'),
  featureCard('bus', 'School transport', 'Safe and reliable buses on the Migori–Muhuru Road corridor and nearby areas.'),
  featureCard('meal', 'Meal programme', 'Balanced diet meals provided on campus to support health and focus.'),
  featureCard('language', 'Foreign languages', 'Early exposure that broadens communication skills.'),
  featureCard('sports', 'Sports, clubs & talent', 'Activities that encourage creativity, teamwork and confidence.'),
  '  </div></div></section>',
  '<section class="section section--tint"><div class="container split"><div><p class="eyebrow">The daily experience</p><h2>Structure with warmth</h2>',
  '  <p class="lead">A child’s day at Arcbridge balances focused lessons, practical CBC tasks, play, meals and time with teachers who know them. Small classes and a clean campus make that possible.</p>',
  '  <p>Transport, meals and co-curricular activities are part of the school experience, not extras — they help learners arrive ready, stay focused and leave with confidence.</p>',
  '  <a class="link-arrow" href="/admissions.html">Admissions ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div><div class="info-panel"><h3>Visit the campus</h3><p>Everyday is Our School Open Day. Walk in during school hours and see the classrooms, compound and facilities for yourself.</p><p class="detail-row">' + icon('clock') + '<span>' + site.hours + '</span></p><p class="detail-row">' + icon('pin') + '<span>Nyabisawa, Migori County</span></p><a class="btn btn--primary" href="/contact.html">Plan a visit</a></div></div></section>',
  ctaBand(),
].join('\n');

const admissions = [
  pageHero('Admissions', '2027 intake is open', 'Limited slots per class. Free interview and admission, with no hidden charges.'),
  '<section class="section"><div class="container"><div class="cards cards--three">',
  '<article class="step-card"><span>1</span><h3>Enquire</h3><p>Send a WhatsApp message or call the school. Tell us your child’s name and proposed class for 2027.</p></article>',
  '<article class="step-card"><span>2</span><h3>Visit & interview</h3><p>Come any school day. Tour the campus, meet teachers and complete the free interview — no appointment needed.</p></article>',
  '<article class="step-card"><span>3</span><h3>Admission</h3><p>Receive the placement guidance and official requirements. No hidden charges are added to the process.</p></article>',
  '  </div></div></section>',
  '<section class="section section--tint"><div class="container split"><div>',
  '  <p class="eyebrow">Intake details</p><h2>What parents need to know</h2>',
  '  <p class="lead">Admissions are actively open for the 2027 Academic Year with limited slots per class. Arcbridge serves learners from Playgroup through Grade 6 under the CBC / CBE curriculum.</p>',
  '  <p class="detail-row">' + icon('check') + '<span>Free interview and free admission process</span></p>',
  '  <p class="detail-row">' + icon('check') + '<span>No hidden charges</span></p>',
  '  <p class="detail-row">' + icon('check') + '<span>Open-day visits every school day</span></p>',
  '  <p class="detail-row">' + icon('clock') + '<span>' + site.hours + '</span></p>',
  '  <p class="footer__note">Fee structure and admission forms will be linked here only after the school provides the official versions. To request them, use the WhatsApp button below.</p>',
  '</div><div class="form-card">',
  '  <h3>Admission enquiry</h3><p>We will open WhatsApp with your message ready to send.</p>',
  '  <form data-wa-form data-wa-number="' + site.wa1 + '">',
  '    <label>Parent / guardian name<input name="Parent" required autocomplete="name"></label>',
  '    <label>Phone number<input name="Phone" type="tel" required autocomplete="tel"></label>',
  '    <label>Child’s name<input name="Child" required></label>',
  '    <label>Proposed class<select name="Class" required><option value="">Select one</option><option>Playgroup</option><option>PP1</option><option>PP2</option><option>Grade 1</option><option>Grade 2</option><option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option></select></label>',
  '    <label>Message (optional)<textarea name="Message" rows="3"></textarea></label>',
  '    <button class="btn btn--primary" type="submit">Send enquiry on WhatsApp ' + icon('arrow', 'icon icon--inline') + '</button>',
  '    <p class="form-status" role="status" aria-live="polite"></p>',
  '  </form>',
  '  <a class="btn btn--outline btn--wide" href="' + wa('Hello Arcbridge School, please send me the official 2027 fee structure and admission form.') + '" target="_blank" rel="noopener noreferrer">Request fee structure & form</a>',
  '</div></div></section>',
  ctaBand(),
].join('\n');

const contact = [
  pageHero('Contact & Visit', 'Everyday is Our School Open Day', 'Walk in, tour the classrooms and meet the teachers — no appointment needed.'),
  '<section class="section"><div class="container split split--reverse"><div class="map-panel"><iframe title="Map showing Arcbridge School area in Nyabisawa, Migori" src="' + site.map + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div><div>',
  '  <p class="eyebrow">Reach us</p><h2>We are easy to find</h2><p>' + site.road + '</p>',
  '  <p class="detail-row">' + icon('pin') + '<span>' + site.address + '</span></p>',
  '  <p class="detail-row">' + icon('phone') + '<span><a href="tel:' + site.phone1.replace(/\s/g, '') + '">' + site.phone1 + '</a><br><a href="tel:' + site.phone2.replace(/\s/g, '') + '">' + site.phone2 + '</a></span></p>',
  '  <p class="detail-row">' + icon('mail') + '<span><a href="mailto:' + site.email2 + '">' + site.email2 + '</a><br><span class="muted">' + site.email1 + ' (activates once the domain is configured)</span></span></p>',
  '  <p class="detail-row">' + icon('clock') + '<span>' + site.hours + '<br><small>Administration: ' + site.adminHours + '</small></span></p>',
  '  <a class="btn btn--primary" href="' + site.mapLink + '" target="_blank" rel="noopener noreferrer">Open directions ' + icon('arrow', 'icon icon--inline') + '</a>',
  '  <a class="btn btn--outline" href="' + site.facebook + '" target="_blank" rel="noopener noreferrer">Facebook page ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div></div></section>',
  '<section class="section section--tint"><div class="container split"><div><p class="eyebrow">Quick message</p><h2>Send a WhatsApp enquiry</h2><p class="lead">Parents usually get the fastest answer on WhatsApp. Fill the short form and we will open WhatsApp with your message ready.</p><p class="footer__note">This form does not store your details. It only prepares a message in WhatsApp.</p></div><div class="form-card">',
  '  <form data-wa-form data-wa-number="' + site.wa2 + '">',
  '    <label>Your name<input name="Name" required autocomplete="name"></label>',
  '    <label>Phone number<input name="Phone" type="tel" required autocomplete="tel"></label>',
  '    <label>What would you like to know?<textarea name="Message" rows="4" required placeholder="e.g. 2027 admission, fee structure, transport, visiting"></textarea></label>',
  '    <button class="btn btn--primary" type="submit">Open WhatsApp ' + icon('arrow', 'icon icon--inline') + '</button>',
  '    <p class="form-status" role="status" aria-live="polite"></p>',
  '  </form>',
  '</div></div></section>',
  ctaBand(),
].join('\n');

module.exports = { about, academics, campus, admissions, contact };
