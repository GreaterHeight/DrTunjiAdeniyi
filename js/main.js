(() => {
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-navigation');
  const year = document.querySelector('#current-year');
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
