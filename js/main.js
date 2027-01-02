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
