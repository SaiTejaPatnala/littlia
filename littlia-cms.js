/* Littlia — shared demo data (website + admin).
   DEMO ONLY: everything is saved in this browser (localStorage). Use Google Chrome for the demo. */
(function () {
  var DEFAULTS = {"hero.pill": "Playgroup · Nursery · LKG · UKG", "hero.title": "The right beginning for every little one.", "hero.line": "Little beginnings. Strong foundations. Beautiful futures.", "hero.sub": "A joyful place to learn, grow and blossom. At Littlia Preschool in Bommuru, Rajahmundry, we nurture curious minds, confident little voices and kind hearts through meaningful experiences, caring guidance and strong early-learning foundations.", "hero.trust0": "Early reading through phonics", "hero.trust1": "Strong early numeracy", "hero.trust2": "Air-conditioned classrooms", "hero.trust3": "24/7 CCTV & first aid", "hero.trust4": "Equipped with fire safety", "prog0.age": "2 – 3 YEARS", "prog0.title": "Lively Stars", "prog1.age": "3 – 4 YEARS", "prog1.title": "Little Stars", "prog2.age": "4 – 5 YEARS", "prog2.title": "Learning Stars", "prog3.age": "5 – 6 YEARS", "prog3.title": "Leading Stars", "prog4.age": "OUR LEARNING FRAMEWORK", "prog4.title": "Learning, thoughtfully guided", "care0.title": "Every child is unique.", "care0.text": "We respect individual abilities, interests and learning journeys.", "care1.title": "Every little effort matters.", "care1.text": "We celebrate progress, not just performance.", "care2.title": "Every experience is an opportunity.", "care2.text": "We turn everyday moments into meaningful learning.", "care3.title": "Every value shapes character.", "care3.text": "We nurture kindness, integrity, respect and responsibility.", "care4.title": "Every childhood deserves time.", "care4.text": "We let children grow, discover and develop without unnecessary pressure.", "day0.time": "We begin together", "day0.title": "Circle time", "day0.text": "We begin together with greetings, sharing, singing and conversation. Children build a sense of belonging and practise listening and expressing themselves.", "day1.time": "Sounds, letters & words", "day1.title": "Literacy & phonics", "day1.text": "Sounds, letters and words come alive through songs, stories and play, building an enjoyable start in reading.", "day2.time": "Count, sort & play", "day2.title": "Numeracy", "day2.text": "Counting, shapes, patterns and number play with real objects help children understand numbers rather than simply memorise them.", "day3.time": "Sing along", "day3.title": "Rhymes & recitation", "day3.text": "Action rhymes and songs support language, memory, rhythm and confidence.", "day4.time": "Choose & imagine", "day4.title": "Free play", "day4.text": "Children choose, imagine, build and make friends. Play is an important way young children learn.", "day5.time": "Touch, try & discover", "day5.title": "Hands-on activities", "day5.text": "Art, craft, movement and exploration give children opportunities to touch, try and discover.", "space0.title": "Bright, cheerful and air-conditioned classrooms", "space0.text": "Our colourful, air-conditioned spaces offer a welcoming and comfortable atmosphere where children can learn, create, interact and enjoy their day.", "space1.title": "Room to run, play and explore", "space1.text": "Our indoor and outdoor play areas give children opportunities to move, climb, jump, explore and enjoy active play. These experiences support strength, balance, coordination and confidence.", "space2.title": "Playful learning, meaningful growth", "space2.text": "Our classrooms feature age-appropriate educational toys and play equipment. Fine-motor activities help strengthen little fingers and hand-eye coordination, while gross-motor play supports physical strength, balance and agility.", "space3.title": "Safety you can trust", "space3.text": "Your child’s safety and well-being are at the heart of everything we do. Our campus has 24/7 CCTV surveillance, fire-safety measures, first-aid facilities and attentive adult supervision.", "teacher0.role": "Ms Hema Bindu", "teacher0.name": "NURSERY TEACHER", "teacher0.promise": "At Littlia, we are a mother away from home. We listen, we observe, and we care in every way.", "teacher0.by": "A thought that guides us", "teacher1.role": "Ms Asha", "teacher1.name": "LKG TEACHER", "teacher1.promise": "Children learn as much from what they see as from what they are told, so we strive to be the role models they can learn from.", "teacher1.by": "A thought that guides us", "teacher2.role": "More of our team", "teacher2.name": "COMING SOON", "teacher2.promise": "Our teachers are more than educators. They are guides, listeners and companions in each child’s early learning journey.", "teacher2.by": "Littlia teachers", "moment0.caption": "Pencil window", "moment1.caption": "Jungle wall", "moment2.caption": "Rainbow classroom", "moment3.caption": "Our reception tree", "moment4.caption": "Learning wall", "moment5.caption": "Activity corner", "moment6.caption": "Nursery · Little Stars", "moment7.caption": "Flower wall", "moment8.caption": "Bright classroom", "moment9.caption": "Panda corner", "moment10.caption": "Under-the-sea wall", "moment11.caption": "LKG · Learning Stars", "moment12.caption": "Children’s Day celebrations", "moment13.caption": "Dance and movement", "moment14.caption": "Action songs in the play area", "moment15.caption": "Snack time together", "moment16.caption": "Fine-motor fun", "moment17.caption": "Colouring time", "moment18.caption": "Learning together", "moment19.caption": "Little artists at work", "faq0.q": "At what age can my child start at Littlia?", "faq0.a": "Littlia offers four age-based levels: Playgroup (2–3 years), Nursery (3–4 years), LKG (4–5 years) and UKG (5–6 years). Age eligibility is assessed according to the school’s admission policy, using the child’s age as of 31 March of the admission year. Please contact us and we will help you identify the appropriate class.", "faq1.q": "How do I know if my child is ready for preschool?", "faq1.a": "Readiness is about more than age. Curiosity, an interest in exploring and a growing willingness to interact can all be signs. Your child does not need to have mastered every independent skill before starting. We are happy to discuss your child’s needs and help you understand the next step.", "faq2.q": "What if my child cries on the first day?", "faq2.a": "First-day tears are a natural response to a new place and unfamiliar faces. Our teachers offer patience, reassurance and a warm welcome, helping each child gradually feel safe and comfortable.", "faq3.q": "How long does it take for a child to settle in?", "faq3.a": "Every child is different. Some settle within a few days, while others need more time. We build familiarity and trust gently, without rushing the child’s adjustment.", "faq4.q": "Can parents visit the school before admission?", "faq4.a": "Certainly. We encourage parents to visit Littlia, explore the learning spaces and meet our team. We would be happy to welcome you and your little one.", "faq5.q": "Is preschool only about play, or will my child learn academics too?", "faq5.a": "At Littlia, play and learning go hand in hand. Through stories, music, art, exploration and hands-on activities, children develop early language, literacy, numeracy, creativity and problem-solving skills. We introduce academic concepts in ways that are meaningful and suitable for each age group.", "faq6.q": "How does Littlia build early reading, writing and English-speaking skills?", "faq6.a": "We place special emphasis on phonics and early literacy. Our goal is that, by around age five, children build the confidence to read simple 2–4 letter words, write simple sentences and express themselves in English with growing confidence. We support each child’s progress at an age-appropriate pace.", "faq7.q": "How do you build a foundation in numeracy?", "faq7.a": "Children explore counting, number recognition, shapes, patterns and simple mathematical ideas through objects, games and practical activities. This helps develop number sense, logical thinking and early problem-solving as a foundation for Grade 1.", "faq8.q": "How do you encourage creativity and imagination?", "faq8.a": "Through pretend play, painting, storytelling, building activities, music and open-ended exploration, children have opportunities to express ideas and create in their own ways.", "faq9.q": "Will my child receive individual attention?", "faq9.a": "Every child has different strengths, interests and learning needs. Our teachers observe, listen and support children as individuals so that each little one feels seen, heard and valued.", "faq10.q": "How do you help children develop social skills and good values?", "faq10.a": "Through group activities, shared play and everyday interactions, children practise taking turns, communicating and understanding others. We also encourage kindness, respect, honesty, patience, sharing and responsibility.", "faq11.q": "What safety measures are in place at Littlia?", "faq11.a": "Our campus has 24/7 CCTV surveillance, fire-safety measures and first-aid facilities. Our team provides attentive supervision in a child-friendly environment. Parents are welcome to speak with us about any specific safety questions.", "faq12.q": "What happens if my child feels unwell during school hours?", "faq12.a": "If a child becomes unwell, the school will follow its health and emergency communication procedures and contact the parents as appropriate. Please keep us informed about any existing health concerns or relevant medical information.", "faq13.q": "What if my child has food allergies or dietary requirements?", "faq13.a": "Please share any known food allergies, dietary restrictions or special requirements with us during admission. This helps our team understand your child’s needs and discuss suitable arrangements with you.", "faq14.q": "Do children get time for outdoor play and physical activity?", "faq14.a": "Yes. Movement and active play are important parts of early childhood. Our indoor and outdoor play spaces give children opportunities to move, explore and develop coordination and confidence.", "faq15.q": "How will I know about my child’s day and progress?", "faq15.a": "We believe parents and teachers are partners in a child’s growth. We value open communication and share updates and feedback about children’s experiences, learning and development. Parents can also connect with the team whenever they would like to discuss their child.", "faq16.q": "Can parents take part in school activities and celebrations?", "faq16.a": "We value opportunities for parents to be part of the school community. Details of celebrations, activities and participation opportunities will be shared with parents.", "faq17.q": "How can I support my child’s learning at home?", "faq17.a": "Simple everyday moments make a difference. Read a story together, talk about the day, sing songs, explore nature and allow time for independent play. Your encouragement and time are valuable parts of your child’s learning journey."};
  var KEY_CMS = 'littlia-cms', KEY_VISITS = 'littlia-visits';

  /* ===== ENQUIRY EMAIL =====
     Every enquiry form on the website is sent to this email address (free service: formsubmit.co).
     To change it, replace only the address between the quotes. */
  var ENQUIRY_EMAIL = 'hr@littlia.in';
  var SEND_ENQUIRIES = true;   // false = demo only (saved in this browser, not emailed)

  var PROGRAMS = ['Playgroup – Lively Stars', 'Nursery – Little Stars', 'LKG – Learning Stars', 'UKG – Leading Stars'];

  function read(k, fb) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  /* ---------- sample visits (dates are always around today) ---------- */
  function seed() {
    var now = new Date(); now.setSeconds(0, 0);
    var day = function (d, h, m) { var x = new Date(now); x.setDate(x.getDate() + d); x.setHours(h, m || 0, 0, 0); return x.toISOString(); };
    var P = [
      ['Priya Sharma', 'Aarav', '3 – 4 years', 'Nursery – Little Stars', '98480 12345', 'priya.sharma@gmail.com', 'Website'],
      ['Rahul Verma', 'Anaya', '2 – 3 years', 'Playgroup – Lively Stars', '99890 22314', '', 'Phone'],
      ['Sneha Reddy', 'Vihaan', '4 – 5 years', 'LKG – Learning Stars', '90000 45678', 'sneha.r@outlook.com', 'Website'],
      ['Arjun Kapoor', 'Myra', '5 – 6 years', 'UKG – Leading Stars', '98660 77821', '', 'Referral'],
      ['Divya Menon', 'Kabir', '4 – 5 years', 'LKG – Learning Stars', '91770 30902', 'divya.menon@gmail.com', 'Website'],
      ['Karthik Iyer', 'Diya', '3 – 4 years', 'Nursery – Little Stars', '96030 11223', '', 'Walk-in'],
      ['Fatima Khan', 'Zoya', '5 – 6 years', 'UKG – Leading Stars', '98490 66554', 'fatima.k@yahoo.com', 'Website'],
      ['Vikram Rao', 'Ishaan', '2 – 3 years', 'Playgroup – Lively Stars', '99080 44110', '', 'Phone'],
      ['Ananya Gupta', 'Advik', '5 – 6 years', 'UKG – Leading Stars', '93910 55667', 'ananya.g@gmail.com', 'Website'],
      ['Suresh Nair', 'Saanvi', '4 – 5 years', 'LKG – Learning Stars', '97010 88990', '', 'Referral'],
      ['Meghana Joshi', 'Reyansh', '3 – 4 years', 'Nursery – Little Stars', '98850 23456', 'meghana.j@gmail.com', 'Website'],
      ['Imran Shaikh', 'Ayaan', '5 – 6 years', 'UKG – Leading Stars', '90590 34567', '', 'Walk-in'],
      ['Lavanya Prasad', 'Kiara', '3 – 4 years', 'Nursery – Little Stars', '99630 45678', 'lavanya.p@gmail.com', 'Website'],
      ['Rohit Bansal', 'Arjun', '4 – 5 years', 'LKG – Learning Stars', '98110 56789', '', 'Phone'],
      ['Pooja Desai', 'Navya', '2 – 3 years', 'Playgroup – Lively Stars', '97040 67890', 'pooja.desai@gmail.com', 'Website'],
      ['Harish Kumar', 'Dhruv', '5 – 6 years', 'UKG – Leading Stars', '96760 78901', '', 'Referral'],
      ['Nikita Agarwal', 'Aadhya', '4 – 5 years', 'LKG – Learning Stars', '95500 89012', 'nikita.a@gmail.com', 'Website'],
      ['Sanjay Pillai', 'Ira', '3 – 4 years', 'Nursery – Little Stars', '94400 90123', '', 'Phone'],
      ['Ritu Malhotra', 'Vivaan', '5 – 6 years', 'UKG – Leading Stars', '93330 01234', 'ritu.m@gmail.com', 'Website'],
      ['Aditya Chauhan', 'Pari', '2 – 3 years', 'Playgroup – Lively Stars', '92220 12340', '', 'Walk-in']
    ];
    // [status, visit day offset, hour, minute, created offset, follow-up offset or null, note]
    var plan = [
      ['booked', 0, 10, 0, -3, null, 'Wants to see the Nursery classroom and meet the teachers.'],
      ['booked', 0, 11, 30, -2, null, 'First child, a little nervous about settling in.'],
      ['booked', 0, 16, 0, -4, null, 'Asked about the transport facility.'],
      ['new', null, 0, 0, 0, null, 'Booked online this morning.'],
      ['new', null, 0, 0, -1, null, 'Booked online yesterday evening.'],
      ['called', null, 0, 0, -2, 0, 'Will confirm a visit day after talking to spouse.'],
      ['visited', -2, 10, 30, -6, 0, 'Loved the play area. Asked for the fee structure.'],
      ['visited', -5, 11, 0, -9, -1, 'Comparing with one more school nearby.'],
      ['booked', 1, 10, 0, -3, null, 'Grandmother will also come along.'],
      ['booked', 2, 9, 30, -2, null, ''],
      ['booked', 3, 15, 30, -5, null, 'Child has a peanut allergy — discuss snacks from home.'],
      ['booked', 5, 11, 0, -1, null, ''],
      ['visited', -1, 15, 0, -4, 2, 'Very interested. Send the admission form.'],
      ['joined', -8, 10, 0, -14, null, 'Joined LKG – Learning Stars. Starts next Monday.'],
      ['joined', -12, 11, 0, -18, null, 'Joined Playgroup – Lively Stars.'],
      ['lost', -10, 16, 0, -15, null, 'Chose a school closer to home.'],
      ['visited', -3, 12, 0, -7, 1, 'Wants a second visit with the child.'],
      ['called', null, 0, 0, -3, -1, 'Did not pick up. Try again.'],
      ['joined', -20, 10, 30, -25, null, 'Joined UKG – Leading Stars.'],
      ['booked', 0, 12, 30, -1, null, 'Walk-in enquiry, booked a tour for today.']
    ];
    var label = { new: 'Booked a visit on the website', called: 'Called the parent', booked: 'Visit scheduled', visited: 'Visited Littlia', joined: 'Joined Littlia 🎉', lost: 'Marked as not interested' };
    return P.map(function (p, i) {
      var q = plan[i], created = day(q[4], 9 + (i % 8), (i * 7) % 60);
      var tl = [{ at: created, text: p[6] === 'Website' ? 'Booked a visit on the website' : 'Enquiry added (' + p[6].toLowerCase() + ')' }];
      if (q[0] !== 'new') tl.push({ at: day(q[4] + 1 > 0 ? 0 : q[4] + 1, 11, 0), text: 'Called the parent' });
      var visitAt = q[1] === null ? null : day(q[1], q[2], q[3]);
      if (visitAt) tl.push({ at: day(Math.min(q[4] + 1, 0), 12, 0), text: 'Visit scheduled for ' + new Date(visitAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) });
      if (q[0] === 'visited' || q[0] === 'joined' || q[0] === 'lost') tl.push({ at: visitAt, text: 'Visited Littlia' });
      if (q[0] === 'joined' || q[0] === 'lost') tl.push({ at: day(q[1] + 2, 12, 0), text: label[q[0]] });
      return {
        id: 'V' + (1001 + i), parent: p[0], child: p[1], childAge: p[2], program: p[3], phone: p[4], email: p[5], source: p[6],
        status: q[0], visitAt: visitAt, createdAt: created,
        followUp: q[5] === null ? null : { at: day(q[5], 11, 0), note: q[0] === 'called' ? 'Call back to fix a visit day' : 'Follow up after visit', done: false },
        notes: q[6] ? [{ at: created, text: q[6] }] : [], timeline: tl, preferredDay: ''
      };
    });
  }

  var Store = {
    defaults: DEFAULTS, programs: PROGRAMS,
    cms: function () { return read(KEY_CMS, {}); },
    saveCms: function (o) { return write(KEY_CMS, o); },
    get: function (k) { var c = read(KEY_CMS, {}); return (k in c) ? c[k] : DEFAULTS[k]; },
    visits: function () { var v = read(KEY_VISITS, null); if (!v) { v = seed(); write(KEY_VISITS, v); } return v; },
    saveVisits: function (v) { return write(KEY_VISITS, v); },
    resetVisits: function () { var v = seed(); write(KEY_VISITS, v); return v; },
    resetCms: function () { write(KEY_CMS, {}); },
    addRequest: function (f) {
      var v = Store.visits(), now = new Date().toISOString(), n = 1001 + v.length;
      while (v.some(function (x) { return x.id === 'V' + n; })) n++;
      v.unshift({ id: 'V' + n, parent: f.name || 'Parent', child: '', childAge: f.age || '', program: f.program && f.program !== 'Not sure yet' ? f.program : 'Not sure yet',
        phone: f.phone || '', email: f.email || '', source: 'Website', status: 'new', visitAt: null, createdAt: now, preferredDay: f.date || '',
        followUp: null, notes: f.message ? [{ at: now, text: 'Parent wrote: ' + f.message }] : [], timeline: [{ at: now, text: 'Booked a visit on the website' }], isNew: true });
      Store.saveVisits(v);
    }
  };
  window.LittliaStore = Store;

  /* ---------- website side: apply saved content + send bookings to admin ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function setText(el, k) { var c = Store.cms(); if (el && (k in c) && c[k] !== '') el.textContent = c[k]; }
  function photo(el, k, pos) {
    var c = Store.cms(); if (!el || !c[k]) return;
    el.innerHTML = '<img src="' + c[k] + '" alt="" style="display:block;width:100%;height:100%;object-fit:cover;object-position:' + (pos || '50% 30%') + ';border-radius:inherit">';
  }
  function words(el, text, cls) {
    if (!el) return;
    var keep = el.querySelector('.won svg'); var parts = text.split(/\s+/).filter(Boolean);
    el.innerHTML = parts.map(function (w, i) { return '<span class="' + cls + (cls === 'wd' && i === parts.length - 1 ? ' won' : '') + '" style="--i: ' + i + '">' + esc(w) + '</span>'; }).join(' ');
    if (keep && cls === 'wd') { var last = el.querySelector('.won'); if (last) last.appendChild(keep); }
  }
  function contacts() {
    var map = { '[YOUR ADDRESS]': 'contact.address', '[YOUR PHONE]': 'contact.phone', '[YOUR WHATSAPP]': 'contact.whatsapp', '[YOUR EMAIL]': 'contact.email' };
    var em = Store.cms()['contact.email'];
    if (em) Array.prototype.forEach.call(document.querySelectorAll('[data-cms-email="contact.email"]'), function (a) { a.textContent = em; a.href = 'mailto:' + em; });
    var c = Store.cms(); var any = Object.keys(map).some(function (p) { return c[map[p]]; }); if (!any) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) if (n.nodeValue.indexOf('[YOUR ') > -1) list.push(n);
    list.forEach(function (node) { var s = node.nodeValue; Object.keys(map).forEach(function (p) { if (c[map[p]]) s = s.split(p).join(c[map[p]]); }); node.nodeValue = s; });
  }
  function applyTeachers() {
    var c = Store.cms(), q = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
    var tq = q('#team .tq, #teachers .tq');
    q('#team .tpol, #teachers .tpol').forEach(function (el, i) {
      var nm = Store.get('teacher' + i + '.name'), role = Store.get('teacher' + i + '.role');
      if (c['teacher' + i + '.name']) el.querySelector('.nm').textContent = nm.toUpperCase();
      setText(el.querySelector('.role'), 'teacher' + i + '.role');
      photo(el.querySelector('.ph'), 'teacher' + i + '.photo', '50% 25%');
      if (tq[i]) {
        if (c['teacher' + i + '.by']) tq[i].querySelector('.by').textContent = c['teacher' + i + '.by'];
        if (c['teacher' + i + '.promise']) words(tq[i].querySelector('blockquote'), c['teacher' + i + '.promise'], 'qw');
      }
    });
  }
  function applyHome() {
    var c = Store.cms(), q = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
    var pill = document.querySelector('.hero-copy .pill');
    if (pill && c['hero.pill']) { var ic = pill.querySelector('i'); pill.textContent = c['hero.pill']; if (ic) pill.insertBefore(ic, pill.firstChild); }
    if (c['hero.title']) words(document.querySelector('.hero-copy .h1'), c['hero.title'], 'wd');
    setText(document.querySelector('.hero-line'), 'hero.line');
    setText(document.querySelector('.hero-sub'), 'hero.sub');
    q('.trust li').forEach(function (li, i) { setText(li.querySelector('span:last-child'), 'hero.trust' + i); });
    q('.pcard').forEach(function (el, i) { setText(el.querySelector('.age'), 'prog' + i + '.age'); setText(el.querySelector('h3'), 'prog' + i + '.title'); photo(el.querySelector('.art'), 'prog' + i + '.photo', '50% 40%'); var a = el.querySelector('.art img'); if (a) { a.style.borderRadius = '26px'; } });
    q('#care .care-grid .pillar').forEach(function (el, i) { setText(el.querySelector('h3'), 'care' + i + '.title'); setText(el.querySelector('p'), 'care' + i + '.text'); });
    q('.mo').forEach(function (el, i) { setText(el.querySelector('.tm'), 'day' + i + '.time'); setText(el.querySelector('h3'), 'day' + i + '.title'); setText(el.querySelector('p'), 'day' + i + '.text'); });
    q('.scard').forEach(function (el, i) { setText(el.querySelector('h3'), 'space' + i + '.title'); setText(el.querySelector('.st p'), 'space' + i + '.text'); photo(el.querySelector('.sart'), 'space' + i + '.photo', '50% 50%'); });
    applyTeachers();
    q('.mph').forEach(function (el, i) { setText(el.querySelector('figcaption'), 'moment' + i + '.caption'); photo(el.querySelector('.pic'), 'moment' + i + '.photo', '50% 40%'); });
    q('.faq-i').forEach(function (el, i) { setText(el.querySelector('.faq-q span'), 'faq' + i + '.q'); setText(el.querySelector('.faq-a p'), 'faq' + i + '.a'); });
    contacts();
  }
  function applyProgram() { contacts(); }
  function sendEmail(f, form) {
    if (!SEND_ENQUIRIES || !window.fetch) return;
    var data = {
      _subject: 'New enquiry from the Littlia website' + (f.name ? ' — ' + f.name : ''),
      _template: 'table', _captcha: 'false',
      'Parent name': f.name, 'Phone': f.phone, 'email': f.email || '', 'Child’s age': f.age || '', 'Class': f.program || 'Not sure yet',
      'Preferred visit day': f.date || '', 'Message': f.message || '', 'Sent from page': document.title
    };
    var fail = function () {
      var area = form.closest('.form') || document;
      var box = area.querySelector('#sent-area, .sent-area'); if (!box) return;
      var h = box.querySelector('h3'), t = h && h.nextElementSibling;
      if (h && !h.hasAttribute('data-orig')) { h.setAttribute('data-orig', h.textContent); if (t) t.setAttribute('data-orig', t.textContent); }
      if (h) h.textContent = 'Oops — not sent';
      if (t) t.textContent = 'Sorry, we could not send your enquiry just now. Please try again, or call us on 7207923666.';
      box.classList.add('send-failed');
    };
    fetch('https://formsubmit.co/ajax/' + ENQUIRY_EMAIL, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data)
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) !== 'true') fail(); }); }).catch(fail);
  }
  /* ---------- enquiry form checks ----------
     The browser still blocks sending while a field is invalid (setCustomValidity),
     we only replace its pop-up bubble with a clear message under the field. */
  var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
  var isoDay = function (d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }; // local day, not UTC
  var dayRange = function () { var now = new Date(), max = new Date(now); max.setFullYear(max.getFullYear() + 1); return { min: isoDay(now), max: isoDay(max) }; };
  var RULES = {
    name: function (v) {
      v = v.trim();
      if (!v) return 'Please enter your name.';
      if (!/^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u.test(v)) return 'Please use letters only in your name.';
      if (v.replace(/[^\p{L}]/gu, '').length < 2) return 'Please enter your full name.';
      return '';
    },
    phone: function (v) {
      var d = v.trim().replace(/[\s().-]/g, '');
      if (!d) return 'Please enter your phone number.';
      d = d.replace(/^(\+91|0091|91(?=\d{10}$)|0(?=\d{10}$))/, '');
      return /^[6-9]\d{9}$/.test(d) ? '' : 'Please enter a valid 10-digit mobile number, e.g. 98480 12345.';
    },
    email: function (v) {
      v = v.trim();
      return !v || /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(v) ? '' : 'Please enter a valid email address, e.g. name@gmail.com.';
    },
    age: function (v) { return v ? '' : 'Please choose your child’s age.'; },
    date: function (v) {
      if (!v) return '';
      var r = dayRange();
      if (v < r.min) return 'Please choose today or a later day.';
      if (v > r.max) return 'Please choose a day within the next year.';
      return '';
    }
  };
  function hookValidation(form) {
    if (form.getAttribute('data-checks')) return;
    form.setAttribute('data-checks', '1');
    var fields = Array.prototype.filter.call(form.elements, function (el) { return RULES[el.name] && (el.name !== 'age' || el.required); });
    var limits = { name: 80, phone: 16, email: 120, message: 1000 };
    Array.prototype.forEach.call(form.elements, function (el) { if (limits[el.name] && el.maxLength < 0) el.maxLength = limits[el.name]; });
    var date = form.querySelector('[name="date"]');
    var setRange = function () { if (!date) return; var r = dayRange(); date.min = r.min; date.max = r.max; };
    setRange();
    if (date) date.addEventListener('focus', setRange); // a page left open overnight still blocks yesterday
    var phone = form.querySelector('[name="phone"]'); if (phone) phone.setAttribute('inputmode', 'tel');
    var msgEl = function (el) {
      var id = (el.id || el.name) + '-err', p = document.getElementById(id);
      if (!p) {
        p = document.createElement('p'); p.className = 'field-err'; p.id = id; p.setAttribute('aria-live', 'polite');
        (el.closest('.field') || el.parentNode).appendChild(p);
        el.setAttribute('aria-describedby', ((el.getAttribute('aria-describedby') || '') + ' ' + id).trim());
      }
      return p;
    };
    var check = function (el) { var m = RULES[el.name](el.value); el.setCustomValidity(m); return m; };
    var show = function (el, m) {
      msgEl(el).textContent = m;
      if (m) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    };
    var checkAll = function () { fields.forEach(check); };
    checkAll();
    // while typing: update the rule; once a message is showing, update or clear it live
    var live = function (e) { var el = e.target; if (fields.indexOf(el) < 0) return; var m = check(el); if (el.getAttribute('aria-invalid') || (e.type === 'change' && el.tagName === 'SELECT')) show(el, m); };
    form.addEventListener('input', live);
    form.addEventListener('change', live);
    // leaving a field the parent has typed into: tell them straight away
    form.addEventListener('focusout', function (e) { var el = e.target; if (fields.indexOf(el) < 0 || !el.value) return; show(el, check(el)); });
    // just before the browser validates (button click or Enter), re-check everything (covers autofill)
    form.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[type="submit"]')) checkAll(); }, true);
    var focused = false;
    form.addEventListener('invalid', function (e) {
      var el = e.target; e.preventDefault();
      show(el, el.validationMessage || (RULES[el.name] ? RULES[el.name](el.value) : ''));
      if (!focused) { focused = true; el.focus({ preventScroll: false }); setTimeout(function () { focused = false; }, 0); }
    }, true);
    form.addEventListener('reset', function () { setTimeout(function () { fields.forEach(function (el) { show(el, ''); }); setRange(); checkAll(); }, 0); });
  }
  function hookForms() {
    var grab = function (form) {
      if (form.checkValidity && !form.checkValidity()) return;
      var g = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
      var f = { name: g('name'), phone: g('phone'), email: g('email'), age: g('age'), program: g('program'), date: g('date'), message: g('message') };
      try { Store.addRequest(f); } catch (e) {}
      sendEmail(f, form);
    };
    ['#visit-form', '.visit-form'].forEach(function (sel) {
      Array.prototype.forEach.call(document.querySelectorAll(sel), function (f) { f.addEventListener('submit', function () { try { grab(f); } catch (e) {} }, true); });
    });
    // clear an old error when the parent sends another enquiry
    Array.prototype.forEach.call(document.querySelectorAll('#again, .again'), function (b) { b.addEventListener('click', function () { Array.prototype.forEach.call(document.querySelectorAll('.send-failed [data-orig]'), function (n) { n.textContent = n.getAttribute('data-orig'); n.removeAttribute('data-orig'); }); Array.prototype.forEach.call(document.querySelectorAll('.send-failed'), function (n) { n.classList.remove('send-failed'); }); }); });
  }
  function run() {
    if (/admin\.html$/.test(location.pathname)) return;
    try { if (document.querySelector('.hero-copy')) applyHome(); else if (document.querySelector('.pg')) { if (document.getElementById('team')) applyTeachers(); applyProgram(); } } catch (e) { if (window.console) console.warn('Littlia content', e); }
    hookForms();
  }
  // form checks start right away (the script sits at the end of the page), not after every image has loaded
  if (!/admin\.html$/.test(location.pathname)) Array.prototype.forEach.call(document.querySelectorAll('#visit-form, .visit-form'), hookValidation);
  if (document.readyState === 'complete') setTimeout(run, 0); else window.addEventListener('load', function () { setTimeout(run, 0); });
})();
