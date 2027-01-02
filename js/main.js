(() => {
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-navigation');
  const year = document.querySelector('#current-year');
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  document.querySelectorAll('.primary-nav a').forEach((link) => {
    const linkPath = new URL(link.href, window.location.href).pathname.replace(/\/+$/, '') || '/';
    if (linkPath === currentPath) link.setAttribute('aria-current', 'page');
  });
  if (year) year.textContent = String(new Date().getFullYear());
  if (!toggle || !navigation) return;
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const closeMenu = ({ returnFocus = false } = {}) => {
    if (!isOpen()) return;
    toggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    if (returnFocus && window.matchMedia('(max-width: 899px)').matches) toggle.focus();
  };
  toggle.addEventListener('click', () => {
    const opening = !isOpen();
    toggle.setAttribute('aria-expanded', String(opening));
    navigation.classList.toggle('is-open', opening);
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) closeMenu({ returnFocus: true });
  });
  document.addEventListener('click', (event) => {
    if (!navigation.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => {
    if (!window.matchMedia('(max-width: 899px)').matches) closeMenu();
  }, { passive: true });
})();

/* Floating WhatsApp contact and accessible back-to-top control. */
(() => {
  const backTop = document.getElementById('back-top');
  if (!backTop) return;
  const updateBackTop = () => backTop.classList.toggle('visible', window.scrollY > 420);
  backTop.addEventListener('click', () => window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
  window.addEventListener('scroll', updateBackTop, {passive:true});
  updateBackTop();
})();

/* Insights category filtering. Cards remain available without JavaScript. */
(() => {
  const filters = document.querySelectorAll('.insight-filter[data-filter]');
  const cards = document.querySelectorAll('.insight-article-card[data-category]');
  const empty = document.querySelector('.insight-filter-empty');
  if (!filters.length || !cards.length) return;
  filters.forEach((button) => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    let visible = 0;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    cards.forEach((card) => {
      const show = selected === 'all' || card.dataset.category === selected;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
  }));
  document.querySelectorAll('[data-filter-link]').forEach((link) => link.addEventListener('click', () => {
    const selected = link.dataset.filterLink;
    const button = document.querySelector('.insight-filter[data-filter="' + selected + '"]');
    if (button) button.click();
  }));
})();
