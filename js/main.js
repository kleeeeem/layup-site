// Мобильное меню
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
})();

// Подсветка текущего пункта меню при прокрутке (только на главной, где есть якоря)
(function () {
  const links = document.querySelectorAll('.nav a[href^="#"]');
  if (!links.length) return;
  const sections = [...links].map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const onScroll = () => {
    let current = null;
    sections.forEach((s) => {
      if (s.getBoundingClientRect().top <= 120) current = s.id;
    });
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Простой просмотр фото из галереи (лайтбокс)
(function () {
  const items = document.querySelectorAll('[data-lightbox] a');
  if (!items.length) return;
  const box = document.createElement('div');
  box.className = 'lb';
  box.innerHTML = '<img alt="">';
  Object.assign(box.style, {
    position: 'fixed', inset: '0', background: 'rgba(7,20,98,.92)', display: 'none',
    alignItems: 'center', justifyContent: 'center', zIndex: '100', padding: '20px', cursor: 'zoom-out'
  });
  const img = box.querySelector('img');
  Object.assign(img.style, { maxWidth: '100%', maxHeight: '100%', borderRadius: '12px' });
  document.body.appendChild(box);
  items.forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      img.src = a.getAttribute('href');
      box.style.display = 'flex';
    })
  );
  box.addEventListener('click', () => (box.style.display = 'none'));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && (box.style.display = 'none'));
})();
