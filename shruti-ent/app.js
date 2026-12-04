// Shared header, footer, floating buttons, service menus and light motion.
// CONFIRM: the old site shows no WhatsApp number; this uses the main mobile number.
// CONFIRM: hours are not on the old site; taken from Practo and Drlogy listings.
const BIZ = {
  name: 'Shruti ENT Hospital',
  short: 'Shruti ENT',
  tagline: 'ENT Hospital, Surat',
  logoIcon: 'ear',
  phone1: '+91 90999 25953',
  phone1Raw: '+919099925953',
  phone2: '+91 90999 25954',
  phone2Raw: '+919099925954',
  wa: '919099925953',
  waText: 'Hello, I would like to book an ENT appointment.',
  email: 'info@shrutienthospital.co.in',
  address: 'Opp. T &amp; TV Sarvajanik School, Nanpura Road, Athwa Gate, Surat 395002',
  hours: ['Monday to Saturday: 9:00 AM to 9:00 PM', 'Sunday: closed'],
  blurb: 'Ear, nose and throat care in Surat since 1965, with a dedicated cochlear implant program.',
  servicesTitle: 'Special clinics',
  ctaLabel: 'Book Appointment',
  ctaHref: 'contact.html#book',
  socials: [
    { k: 'fb', label: 'Facebook', url: 'https://www.facebook.com/shrutienthospital' },
    { k: 'ig', label: 'Instagram', url: 'https://www.instagram.com/shrutienthospital/' }
  ]
};

const NAV = [
  ['index.html', 'Home', 'home'],
  ['services.html', 'Special Clinics', 'services'],
  ['team.html', 'Our Doctors', 'team'],
  ['contact.html', 'Contact', 'contact']
];

const SERVICES = [
  { id: 'cochlear', icon: 'ear', title: 'Cochlear Implant Clinic',
    text: 'Hearing for children and adults with severe hearing loss, from tests to surgery to therapy.',
    items: ['Cochlear implant surgery', 'Hearing tests to check if an implant is right', 'Auditory verbal therapy at the Sashabd AVT centre', 'Government RBSK scheme for eligible children'] },
  { id: 'infant', icon: 'baby', title: 'Infant Hearing Screening',
    text: 'Early hearing checks for newborns and babies, so problems are found early.',
    items: ['Newborn hearing screening', 'Follow-up tests when needed', 'Guidance for parents'] },
  { id: 'vertigo', icon: 'spin', title: 'Vertigo Clinic',
    text: 'Tests and treatment for dizziness and balance problems.',
    items: ['VNG, CCG, SVV, DVA and VEMP tests', 'Vestibular medicine', 'Balance assessment'] },
  { id: 'snoring', icon: 'moon', title: 'Snoring and Sleep Lab',
    text: 'Find out why you snore and what can help you sleep better.',
    items: ['Snoring assessment', 'Sleep study', 'Treatment plan'] },
  { id: 'tmj', icon: 'jaw', title: 'TMJ Clinic',
    text: 'Care for jaw joint pain, clicking and related ear or headache problems.',
    items: ['Jaw joint assessment', 'Treatment for TMJ pain', 'Follow-up care'] },
  { id: 'voice', icon: 'mic', title: 'Voice Clinic',
    text: 'Help for hoarse voice, voice strain and throat problems.',
    items: ['Voice assessment', 'Speech pathology', 'Voice therapy'] },
  { id: 'headache', icon: 'head', title: 'Headache Clinic',
    text: 'ENT checks for headaches linked to the nose, sinuses or jaw.',
    items: ['Sinus and nose related headaches', 'Assessment and treatment', 'Advice on prevention'] },
  { id: 'ent', icon: 'shield', title: 'General ENT Care',
    text: 'Everyday ear, nose and throat problems for the whole family.',
    items: ['Ear, nose and throat problems', 'Head and neck care', 'Hearing aids and audiology', 'Speech therapy'] }
];

const ICON = {
  ear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8.5a6 6 0 0 1 12 0c0 3.5-3 4.5-3.5 7.5-.4 2.4-1.8 4-4 4a3.5 3.5 0 0 1-3.3-2.3"/><path d="M9 9a3 3 0 0 1 6 0c0 1.6-1.5 2.2-1.8 3.6"/></svg>',
  wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4M21 12h0"/></svg>',
  baby: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M9.5 15c1.4 1 3.6 1 5 0"/><path d="M12 3c-1 1.5-1 3 0 4"/></svg>',
  spin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  jaw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9c0 6 3.5 11 8 11s8-5 8-11"/><path d="M4 9l3-4h10l3 4"/></svg>',
  head: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M9 15v6M15 15v6"/><path d="M10 8l2 2 2-2"/></svg>',
  dish: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15h18"/><path d="M5 15a7 7 0 0 1 14 0"/><path d="M12 6V4M4 19h16"/></svg>',
  bowl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 7c0-1.5 1-1.5 1-3M14 7c0-1.5 1-1.5 1-3"/></svg>',
  glass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10l-1 8a4 4 0 0 1-8 0z"/><path d="M12 15v6M8 21h8"/></svg>',
  people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 5.5 5.8"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  lotus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20c-4 0-8-2-9-6 3 0 6 1 9 6zM12 20c4 0 8-2 9-6-3 0-6 1-9 6z"/><path d="M12 20c-2-3-2.5-7 0-12 2.5 5 2 9 0 12z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.4-9-9.2C2 7.4 4.2 4.5 7.3 4.5c2 0 3.5 1.1 4.7 2.7 1.2-1.6 2.7-2.7 4.7-2.7 3.1 0 5.3 2.9 4.3 6.3C19.5 15.6 12 20 12 20z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c.7.3 1.3.5 1.7.6a4.2 4.2 0 0 0 1.9.1 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.4zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.9L.1 24l6.3-1.7a11.8 11.8 0 0 0 5.6 1.4A11.8 11.8 0 0 0 20.4 3.6z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9V7c0-1 .3-1.5 1.6-1.5H17V2.2C16.6 2.1 15.5 2 14.3 2 11.6 2 10 3.6 10 6.6V9H7v3.4h3V22h4v-9.6h3l.5-3.4z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z"/></svg>'
};

function header(page) {
  const link = ([href, label, key]) => `<a href="${href}" class="${page === key ? 'active' : ''}">${label}</a>`;
  return `
  <header class="site-header"><div class="wrap nav">
    <a href="index.html" class="logo"><span class="logo-mark">${ICON[BIZ.logoIcon]}</span><span>${BIZ.short}<small>${BIZ.tagline}</small></span></a>
    <nav class="menu" id="menu">${NAV.map(link).join('')}</nav>
    <div class="nav-cta">
      <a class="nav-phone" href="tel:${BIZ.phone1Raw}">${BIZ.phone1}</a>
      <a class="btn btn-primary" href="${BIZ.ctaHref}">${BIZ.ctaLabel}</a>
      <button class="burger" aria-label="Open menu" id="burger"><span></span><span></span><span></span></button>
    </div>
  </div></header>`;
}

function footer() {
  return `
  <footer class="site-footer"><div class="wrap">
    <div class="foot-grid">
      <div>
        <a href="index.html" class="logo"><span class="logo-mark">${ICON[BIZ.logoIcon]}</span><span>${BIZ.short}<small>${BIZ.tagline}</small></span></a>
        <p>${BIZ.blurb}</p>
        <div class="socials">${BIZ.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}">${ICON[s.k]}</a>`).join('')}</div>
      </div>
      <div><h4>${BIZ.servicesTitle}</h4><ul>${SERVICES.map(s => `<li><a href="services.html#${s.id}">${s.title}</a></li>`).join('')}</ul></div>
      <div><h4>Explore</h4><ul>${NAV.filter(n => n[2] !== 'home').map(n => `<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
      <div><h4>Visit us</h4><ul>
        <li>${BIZ.address}</li>
        <li><a href="tel:${BIZ.phone1Raw}">${BIZ.phone1}</a></li>
        ${BIZ.phone2 ? `<li><a href="tel:${BIZ.phone2Raw}">${BIZ.phone2}</a></li>` : ''}
        <li><a href="mailto:${BIZ.email}">${BIZ.email}</a></li>
        <li>${BIZ.hours.join('<br>')}</li>
      </ul></div>
    </div>
    <div class="foot-bottom">
      <span>&copy; ${new Date().getFullYear()} ${BIZ.name}, Surat</span>
      <span class="preview-note">Website preview concept. Not the official website yet.</span>
    </div>
  </div></footer>
  <div class="float">
    <a class="f-wa" href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a>
    <a class="f-call" href="tel:${BIZ.phone1Raw}" aria-label="Call">${ICON.phone}</a>
  </div>`;
}

function waLink() { return `https://wa.me/${BIZ.wa}?text=${encodeURIComponent(BIZ.waText)}`; }

function serviceCards(detailed) {
  return SERVICES.map(s => `
    <div class="card reveal" id="${s.id}">
      <div class="icon">${ICON[s.icon]}</div>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      <ul>${(detailed ? s.items : s.items.slice(0, 3)).map(i => `<li>${i}</li>`).join('')}</ul>
    </div>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  document.body.insertAdjacentHTML('afterbegin', header(page));
  document.body.insertAdjacentHTML('beforeend', footer());

  document.querySelectorAll('[data-services]').forEach(el => {
    const d = el.dataset.services;
    el.innerHTML = serviceCards(d === 'full');
  });
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = ICON[el.dataset.icon] || ''; });
  document.querySelectorAll('[data-wa]').forEach(el => { el.href = waLink(); });

  // Floating buttons appear after the hero so they never cover the main buttons on phones.
  const onScroll = () => document.body.classList.toggle('scrolled', window.scrollY > 380);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  burger.addEventListener('click', () => menu.classList.toggle('open'));

  const h1 = document.querySelector('.hero h1[data-split]');
  if (h1) {
    let i = 0;
    h1.innerHTML = h1.innerHTML.split(/(<em>.*?<\/em>|\s+)/).filter(Boolean).map(part => {
      if (/^\s+$/.test(part)) return ' ';
      return `<span class="word" style="animation-delay:${0.15 + 0.09 * i++}s">${part}</span>`;
    }).join('');
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      const n = e.target.querySelector('[data-count]');
      if (n && !n.dataset.done) {
        n.dataset.done = 1;
        const end = +n.dataset.count, suffix = n.dataset.suffix || '';
        let cur = 0; const step = Math.max(1, Math.round(end / 40));
        const t = setInterval(() => { cur = Math.min(end, cur + step); n.textContent = cur + suffix; if (cur >= end) clearInterval(t); }, 30);
      }
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  const form = document.getElementById('bookForm');
  if (form) form.addEventListener('submit', ev => {
    ev.preventDefault();
    document.getElementById('formOk').style.display = 'block';
    form.reset();
  });
});
