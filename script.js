/* Halden Roofworks — "Built Above the Elements"
   Illustrative concept by Compass Digital. */

/* ------------------------------------------------------------------
   CONFIG — replace with the real business details before launch.
   Empty values show as placeholders in the footer and are never invented.
   ------------------------------------------------------------------ */
const CONFIG = {
  businessName: 'Halden Roofworks',
  whatsappNumber: '',   // international format, digits only, e.g. '447700900123'. Empty = demo: WhatsApp asks the visitor to pick a chat
  email: '',            // e.g. 'quotes@yourdomain.com'. Empty = the visitor types the address in the email fallback
  phoneDisplay: '',     // e.g. '+44 7700 900123'
  serviceArea: '',      // e.g. 'Greater Manchester & Cheshire'
  hours: '',            // e.g. 'Mon–Fri, 8:00–17:30'
  social: { instagram: '', facebook: '', linkedin: '' } // full URLs; links only appear when set
};

(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = root.classList.contains('js-motion') && !reduced && !!(window.gsap && window.ScrollTrigger);
  if (!motion) root.classList.remove('js-motion');

  /* ---------- Year ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Nav ---------- */
  const nav = $('[data-nav]');
  const menu = $('[data-menu]');
  const toggle = $('[data-menu-toggle]');
  let lastY = window.scrollY;
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    if (menu.hidden) {
      if (y > 700 && y > lastY + 4) nav.classList.add('is-hidden');
      else if (y < lastY - 4 || y < 700) nav.classList.remove('is-hidden');
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    nav.classList.toggle('menu-active', open);
    if (open) { nav.classList.remove('is-hidden'); const first = $('a', menu); first && first.focus(); }
  }
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1020px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });

  // current section highlight
  const links = $$('.nav__links a');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((l) => l.classList.toggle('is-current', l.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((l) => { const t = $(l.getAttribute('href')); t && io.observe(t); });
  }

  /* ---------- Services: active row drives sticky image ---------- */
  const svcItems = $$('[data-svc]');
  const svcImgs = $$('[data-svc-img]');
  const svcNum = $('[data-svc-num]');
  function setSvc(n) {
    svcItems.forEach((i) => i.classList.toggle('is-active', i.dataset.svc === n));
    svcImgs.forEach((i) => i.classList.toggle('is-active', i.dataset.svcImg === n));
    if (svcNum) svcNum.textContent = String(n).padStart(2, '0');
  }
  const wide = window.matchMedia('(min-width: 1000px)');
  svcItems.forEach((item) => {
    item.addEventListener('mouseenter', () => { if (wide.matches) setSvc(item.dataset.svc); });
  });
  if ('IntersectionObserver' in window) {
    const svcIO = new IntersectionObserver((entries) => {
      if (!wide.matches) return;
      entries.forEach((en) => { if (en.isIntersecting) setSvc(en.target.dataset.svc); });
    }, { rootMargin: '-48% 0px -48% 0px' });
    svcItems.forEach((i) => svcIO.observe(i));
  }

  /* ---------- Materials tabs ---------- */
  const tabs = $$('[role="tab"]');
  function selectTab(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      panel.classList.toggle('is-active', on);
      if (on && motion) {
        gsap.fromTo(panel.querySelector('img'), { scale: 1.08, opacity: 0.2 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' });
        gsap.fromTo(panel.querySelector('.mat__text'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.08 });
      }
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let j = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); selectTab(tabs[j], true); }
    });
  });

  /* ---------- FAQ: one open at a time ---------- */
  const qas = $$('.qa');
  qas.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) qas.forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* ---------- Footer contact from CONFIG ---------- */
  const digits = (s) => String(s || '').replace(/\D/g, '');
  const cfgDisplay = {
    phoneDisplay: CONFIG.phoneDisplay ? `<a href="tel:+${digits(CONFIG.phoneDisplay)}">${esc(CONFIG.phoneDisplay)}</a>` : '',
    emailDisplay: CONFIG.email ? `<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>` : '',
    serviceArea: esc(CONFIG.serviceArea),
    hours: esc(CONFIG.hours)
  };
  $$('[data-cfg]').forEach((dd) => {
    const v = cfgDisplay[dd.dataset.cfg];
    dd.innerHTML = v || '<span class="placeholder">To be added by the business</span>';
  });
  const socialBox = $('[data-social]');
  const socials = Object.entries(CONFIG.social || {}).filter(([, url]) => /^https:\/\//.test(url));
  if (socials.length) {
    socialBox.innerHTML = socials.map(([name, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${name[0].toUpperCase() + name.slice(1)}</a>`).join('');
    socialBox.hidden = false;
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------- Quote form ---------- */
  const form = $('[data-form]');
  const summary = $('[data-summary]');
  const list = $('[data-summary-list]');
  const waBtn = $('[data-wa]');
  const waHint = $('[data-wa-hint]');
  const emTo = $('[data-email-to]');
  const emSubject = $('[data-email-subject]');
  const emBody = $('[data-email-body]');
  const emHint = $('[data-email-hint]');
  const mailtoBtn = $('[data-mailto]');
  const copyBtn = $('[data-copy]');
  const copyStatus = $('[data-copy-status]');

  const rules = {
    name: { el: () => form.elements.name, err: 'e-name', ok: (v) => v.trim().length >= 2 },
    email: { el: () => form.elements.email, err: 'e-email', ok: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) },
    phone: { el: () => form.elements.phone, err: 'e-phone', ok: (v) => digits(v).length >= 7 },
    location: { el: () => form.elements.location, err: 'e-location', ok: (v) => v.trim().length >= 2 },
    property: { radio: true, err: 'e-prop' },
    service: { radio: true, err: 'e-svc' }
  };

  function checkField(name) {
    const r = rules[name];
    let ok; let field;
    if (r.radio) {
      ok = !!form.querySelector(`input[name="${name}"]:checked`);
      field = form.querySelector(`input[name="${name}"]`).closest('.field');
    } else {
      const el = r.el();
      ok = r.ok(el.value);
      field = el.closest('.field');
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok) el.setAttribute('aria-describedby', r.err); else el.removeAttribute('aria-describedby');
    }
    field.classList.toggle('has-error', !ok);
    document.getElementById(r.err).hidden = ok;
    return ok;
  }

  Object.keys(rules).forEach((name) => {
    const r = rules[name];
    if (r.radio) {
      $$(`input[name="${name}"]`, form).forEach((i) => i.addEventListener('change', () => checkField(name)));
    } else {
      const el = r.el();
      el.addEventListener('blur', () => { if (el.value) checkField(name); });
      el.addEventListener('input', () => { if (el.closest('.field').classList.contains('has-error')) checkField(name); });
    }
  });

  function collect() {
    const f = form.elements;
    const val = (n) => (f[n] && f[n].value ? f[n].value.trim() : '');
    const radio = (n) => { const c = form.querySelector(`input[name="${n}"]:checked`); return c ? c.value : ''; };
    return [
      ['Name', val('name')],
      ['Email', val('email')],
      ['Phone', val('phone')],
      ['Preferred contact', radio('contact')],
      ['Property type', radio('property')],
      ['Service required', radio('service')],
      ['Roof type', val('roof') || 'Not sure'],
      ['Location / postcode', val('location')],
      ['Approximate details', val('details')],
      ['Description', val('description')]
    ].filter(([, v]) => v);
  }

  function buildMessage(rows) {
    return [`Roofing quote enquiry for ${CONFIG.businessName}`, '', ...rows.map(([k, v]) => `${k}: ${v}`), '', 'I can share photos of the roof if helpful.'].join('\n');
  }

  function refreshMailto() {
    const to = emTo.value.trim();
    mailtoBtn.href = `mailto:${to.replace(/[^\w.+@-]/g, '')}?subject=${encodeURIComponent(emSubject.value)}&body=${encodeURIComponent(emBody.value)}`;
  }
  [emTo, emSubject, emBody].forEach((el) => el.addEventListener('input', refreshMailto));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = Object.keys(rules).map(checkField);
    if (results.includes(false)) {
      const firstErr = form.querySelector('.has-error input, .has-error');
      const focusEl = firstErr && (firstErr.matches('input') ? firstErr : firstErr.querySelector('input'));
      if (focusEl) { focusEl.focus({ preventScroll: true }); focusEl.closest('.field').scrollIntoView({ block: 'center', behavior: motion ? 'smooth' : 'auto' }); }
      return;
    }
    const rows = collect();
    const msg = buildMessage(rows);
    list.innerHTML = rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

    const wa = digits(CONFIG.whatsappNumber);
    waBtn.href = `https://wa.me/${wa}?text=${encodeURIComponent(msg)}`;
    waHint.textContent = wa
      ? 'Opens WhatsApp with your message ready to send. You can attach roof photos there before pressing send.'
      : 'Demo mode: no business WhatsApp number is configured yet, so WhatsApp will ask you to choose a chat. Nothing is sent until you press send in WhatsApp.';

    emTo.value = CONFIG.email || '';
    emTo.placeholder = CONFIG.email ? '' : 'Enter the roofing company’s email address';
    emHint.textContent = CONFIG.email ? 'You can change any of this before sending.' : 'No business email is configured on this concept page yet. Type the address you want to send to.';
    emSubject.value = `Roofing quote enquiry: ${rows.find((r) => r[0] === 'Service required')[1]} (${rows.find((r) => r[0] === 'Property type')[1]})`;
    emBody.value = msg;
    refreshMailto();
    copyStatus.textContent = '';

    form.hidden = true;
    summary.hidden = false;
    summary.focus({ preventScroll: true });
    $('#quote .quote__panel').scrollIntoView({ block: 'start', behavior: motion ? 'smooth' : 'auto' });
    if (motion) gsap.from(summary.children, { y: 16, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power2.out' });
  });

  $('[data-edit]').addEventListener('click', () => {
    summary.hidden = true;
    form.hidden = false;
    form.elements.name.focus({ preventScroll: true });
    $('#quote .quote__panel').scrollIntoView({ block: 'start', behavior: motion ? 'smooth' : 'auto' });
  });

  mailtoBtn.addEventListener('click', (e) => {
    if (!emTo.value.trim()) { e.preventDefault(); emTo.focus(); emHint.textContent = 'Please enter an email address to send to first.'; }
  });

  copyBtn.addEventListener('click', async () => {
    const text = `Subject: ${emSubject.value}\n\n${emBody.value}`;
    try {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = 'Message copied. Paste it into your email or messaging app.';
    } catch (_) {
      emBody.select();
      copyStatus.textContent = 'Could not copy automatically. The message is selected, so press Ctrl/Cmd + C.';
    }
  });

  /* ==================================================================
     MOTION (GSAP + ScrollTrigger). Skipped entirely for reduced motion.
     ================================================================== */
  if (!motion) return;
  gsap.registerPlugin(ScrollTrigger);

  // split display headings into masked lines (after fonts load so line breaks are measured correctly)
  function splitHeadings() {
  $$('[data-split]').forEach((el) => {
    const original = el.innerHTML;
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="w" style="display:inline-block">${esc(w)}</span>`).join(' ');
    const ws = $$('.w', el);
    const lines = [];
    ws.forEach((w) => {
      const top = w.offsetTop;
      const last = lines[lines.length - 1];
      if (!last || Math.abs(last.top - top) > 4) lines.push({ top, words: [w.textContent] });
      else last.words.push(w.textContent);
    });
    el.innerHTML = lines.map((l) => `<span class="split-line"><span>${esc(l.words.join(' '))}</span></span>`).join('');
    el.setAttribute('aria-label', words.join(' '));
    $$('.split-line', el).forEach((s) => s.setAttribute('aria-hidden', 'true'));
    gsap.from($$('.split-line > span', el), {
      yPercent: 105, duration: 1, ease: 'power4.out', stagger: 0.09,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onComplete: () => { el.innerHTML = original; el.removeAttribute('aria-label'); }
    });
  });
  }
  const fontsReady = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve();
  fontsReady.then(() => { splitHeadings(); ScrollTrigger.refresh(); });

  // hero
  const mainPath = $('.rl--main');
  const len = mainPath.getTotalLength();
  mainPath.style.setProperty('--len', len);
  const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.15 });
  heroTl
    .from('[data-hero-media] img', { scale: 1.14, duration: 2.4, ease: 'power2.out' }, 0)
    .to('.hero__title .line > span', { y: 0, duration: 1.25, stagger: 0.12 }, 0.2)
    .to('.rl--main', { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut' }, 0.3)
    .to('.rl-node', { opacity: 1, duration: 0.4 }, 1.4)
    .to('.rl--inner, .rl--dim', { opacity: 1, duration: 1 }, 1.5)
    .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.7);

  gsap.to('[data-hero-media]', {
    yPercent: 8, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero__roofline', {
    yPercent: -30, opacity: 0.2, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // generic reveals
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 })
  });
  $$('.clip-reveal').forEach((el) => {
    gsap.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    const img = $('img', el);
    if (img) gsap.from(img, { scale: 1.18, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
  $$('.proj__img').forEach((el) => {
    gsap.to(el, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
  });
  $$('.craft__title .line > span, .final__title .line > span').forEach((s, i, all) => {
    gsap.to(s, { y: 0, duration: 1.2, ease: 'power4.out', delay: (i % 2) * 0.12, scrollTrigger: { trigger: s.closest('h2'), start: 'top 85%', once: true } });
  });

  // process rail + steps
  const fill = $('[data-steps-fill]');
  gsap.fromTo(fill, { scaleY: 0 }, {
    scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: '[data-steps]', start: 'top 60%', end: 'bottom 60%', scrub: 0.6 }
  });
  $$('.step').forEach((step) => {
    ScrollTrigger.create({ trigger: step, start: 'top 62%', onEnter: () => step.classList.add('is-on'), onLeaveBack: () => step.classList.remove('is-on') });
    gsap.from($('div', step), { x: 24, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: step, start: 'top 80%', once: true } });
  });
  const drawing = $$('.process__drawing path');
  drawing.forEach((p) => {
    const l = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', scrollTrigger: { trigger: '.process__drawing', start: 'top 85%', once: true } });
  });

  // final CTA parallax
  gsap.fromTo('[data-final-media]', { yPercent: -6 }, {
    yPercent: 6, ease: 'none',
    scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // re-measure once images settle
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
