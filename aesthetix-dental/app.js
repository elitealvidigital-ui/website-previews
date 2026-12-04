// Shared header, footer, floating buttons, service menus and light motion.
const CLINIC = {
  name: 'Aesthetix Dental Care',
  phone1: '+91 96874 40469',
  phone1Raw: '+919687440469',
  phone2: '+91 63592 22899',
  phone2Raw: '+916359222899',
  wa: '916359222899',
  email: 'aesthetixdentalcare@gmail.com',
  address: '17, 18, Nakshatra Apartment, Opp. Western City, Nr. L. P. Savani Circle, Pal, Surat, Gujarat 395009',
  hours: 'Mon to Sat: 9:30 AM to 8:30 PM',
  sunday: 'Sunday: by appointment',
  fb: 'https://www.facebook.com/aesthetixdentalcaresurat',
  ig: 'https://www.instagram.com/aesthetix.dental',
  pin: 'https://in.pinterest.com/aesthetixdentalcare'
};

const ICON = {
  tooth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5.5c-1.6-1.4-3.4-2-5-1.4C4.6 5 4 7.6 4.6 10c.5 2 .9 3.3 1.2 5.6.3 2.3.8 4.4 2.1 4.4 1.4 0 1.6-2.4 2-4.2.3-1.2.9-1.8 2.1-1.8s1.8.6 2.1 1.8c.4 1.8.6 4.2 2 4.2 1.3 0 1.8-2.1 2.1-4.4.3-2.3.7-3.6 1.2-5.6.6-2.4 0-5-2.4-5.9-1.6-.6-3.4 0-5 1.4z"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/><path d="M9 9.5h.01M15 9.5h.01"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  screen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c.7.3 1.3.5 1.7.6a4.2 4.2 0 0 0 1.9.1 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.4zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.9L.1 24l6.3-1.7a11.8 11.8 0 0 0 5.6 1.4A11.8 11.8 0 0 0 20.4 3.6z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9V7c0-1 .3-1.5 1.6-1.5H17V2.2C16.6 2.1 15.5 2 14.3 2 11.6 2 10 3.6 10 6.6V9H7v3.4h3V22h4v-9.6h3l.5-3.4z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  pint: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.9 0-2.6-1.8-4.4-4.5-4.4-3 0-4.8 2.3-4.8 4.6 0 .9.3 1.9.8 2.4.1.1.1.2.1.3l-.3 1.2c0 .2-.2.3-.4.2-1.4-.7-2.2-2.7-2.2-4.3 0-3.5 2.5-6.8 7.3-6.8 3.9 0 6.9 2.8 6.9 6.5 0 3.8-2.4 7-5.8 7-1.1 0-2.2-.6-2.6-1.3l-.7 2.7c-.3 1-1 2.2-1.4 2.9A10 10 0 1 0 12 2z"/></svg>'
};

// One list drives the services page and the menus.
const SERVICES = [
  { id: 'basic', icon: 'shield', title: 'Basic Dental Care',
    text: 'Check-ups, cleaning and everyday treatment to keep your teeth healthy.',
    items: ['Oral exams and cleanings', 'Mercury-free tooth coloured fillings', 'Microscopic root canal treatment', 'Fluoride treatments', 'Oral cancer screening', 'Urgent dental care'] },
  { id: 'cosmetic', icon: 'sparkle', title: 'Cosmetic Dentistry',
    text: 'Straighter, brighter teeth and a smile you feel good about.',
    items: ['Smile design', 'Teeth whitening', 'Porcelain veneers', 'Cosmetic bonding', 'Braces', 'Invisalign clear aligners'] },
  { id: 'restore', icon: 'tooth', title: 'Restorative Dentistry',
    text: 'Replace missing teeth and bring back a full, strong bite.',
    items: ['Dental implants', 'All-on-4 implant dentures', 'Implant supported dentures', 'Crowns and bridges', 'Inlays and onlays', 'Full mouth reconstruction'] },
  { id: 'digital', icon: 'screen', title: 'Digital Dentistry',
    text: 'Modern tools for faster, more accurate and more comfortable treatment.',
    items: ['CAD/CAM restorations', 'Digital X-rays', 'Intra-oral camera', 'Optical scanners', 'Diagnodent cavity detection', 'Dental lasers'] }
];

function header(page) {
  const link = (href, label, key) => `<a href="${href}" class="${page === key ? 'active' : ''}">${label}</a>`;
  return `
  <header class="site-header"><div class="wrap nav">
    <a href="index.html" class="logo"><span class="logo-mark">${ICON.tooth}</span><span>Aesthetix<small>Dental Care, Surat</small></span></a>
    <nav class="menu" id="menu">
      ${link('index.html', 'Home', 'home')}
      ${link('services.html', 'Treatments', 'services')}
      ${link('team.html', 'Our Dentists', 'team')}
      ${link('contact.html', 'Contact', 'contact')}
    </nav>
    <div class="nav-cta">
      <a class="nav-phone" href="tel:${CLINIC.phone1Raw}">${CLINIC.phone1}</a>
      <a class="btn btn-primary" href="contact.html#book">Book Appointment</a>
      <button class="burger" aria-label="Open menu" id="burger"><span></span><span></span><span></span></button>
    </div>
  </div></header>`;
}

function footer() {
  return `
  <footer class="site-footer"><div class="wrap">
    <div class="foot-grid">
      <div>
        <a href="index.html" class="logo"><span class="logo-mark">${ICON.tooth}</span><span>Aesthetix<small>Dental Care, Surat</small></span></a>
        <p>Gentle, modern dental care for the whole family in Pal and Adajan, Surat.</p>
        <div class="socials">
          <a href="${CLINIC.fb}" target="_blank" rel="noopener" aria-label="Facebook">${ICON.fb}</a>
          <a href="${CLINIC.ig}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>
          <a href="${CLINIC.pin}" target="_blank" rel="noopener" aria-label="Pinterest">${ICON.pint}</a>
        </div>
      </div>
      <div><h4>Treatments</h4><ul>${SERVICES.map(s => `<li><a href="services.html#${s.id}">${s.title}</a></li>`).join('')}</ul></div>
      <div><h4>Clinic</h4><ul>
        <li><a href="team.html">Our Dentists</a></li>
        <li><a href="contact.html">Contact and Location</a></li>
        <li><a href="contact.html#book">Book Appointment</a></li>
      </ul></div>
      <div><h4>Visit us</h4><ul>
        <li>${CLINIC.address}</li>
        <li><a href="tel:${CLINIC.phone1Raw}">${CLINIC.phone1}</a></li>
        <li><a href="tel:${CLINIC.phone2Raw}">${CLINIC.phone2}</a></li>
        <li>${CLINIC.hours}<br>${CLINIC.sunday}</li>
      </ul></div>
    </div>
    <div class="foot-bottom">
      <span>&copy; ${new Date().getFullYear()} ${CLINIC.name}, Surat</span>
      <span class="preview-note">Website preview concept. Not the official website yet.</span>
    </div>
  </div></footer>
  <div class="float">
    <a class="f-wa" href="https://wa.me/${CLINIC.wa}?text=${encodeURIComponent('Hello, I would like to book an appointment.')}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a>
    <a class="f-call" href="tel:${CLINIC.phone1Raw}" aria-label="Call">${ICON.phone}</a>
  </div>`;
}

function serviceCards(detailed) {
  return SERVICES.map(s => `
    <div class="card reveal" id="${s.id}">
      <div class="icon">${ICON[s.icon]}</div>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      ${detailed ? `<ul>${s.items.map(i => `<li>${i}</li>`).join('')}</ul>` : `<ul>${s.items.slice(0, 3).map(i => `<li>${i}</li>`).join('')}</ul>`}
    </div>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  document.body.insertAdjacentHTML('afterbegin', header(page));
  document.body.insertAdjacentHTML('beforeend', footer());

  document.querySelectorAll('[data-services]').forEach(el => {
    el.innerHTML = serviceCards(el.dataset.services === 'full');
  });
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = ICON[el.dataset.icon] || ''; });
  document.querySelectorAll('[data-wa]').forEach(el => {
    el.href = `https://wa.me/${CLINIC.wa}?text=${encodeURIComponent('Hello, I would like to book an appointment.')}`;
  });

  // Floating buttons appear after the hero so they never cover the main buttons on phones.
  const onScroll = () => document.body.classList.toggle('scrolled', window.scrollY > 380);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  burger.addEventListener('click', () => menu.classList.toggle('open'));

  // Headline words rise one after another.
  const h1 = document.querySelector('.hero h1[data-split]');
  if (h1) {
    let i = 0;
    h1.innerHTML = h1.innerHTML.split(/(<em>.*?<\/em>|\s+)/).filter(Boolean).map(part => {
      if (/^\s+$/.test(part)) return ' ';
      return `<span class="word" style="animation-delay:${0.15 + 0.09 * i++}s">${part}</span>`;
    }).join('');
  }

  // Reveal on scroll and count-up numbers.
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

  // Demo form: no backend until the clinic goes live.
  const form = document.getElementById('bookForm');
  if (form) form.addEventListener('submit', ev => {
    ev.preventDefault();
    document.getElementById('formOk').style.display = 'block';
    form.reset();
  });
});
