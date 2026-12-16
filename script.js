// Navigation is visible by default so the jump links also work without JS.
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const desktop = window.matchMedia('(min-width: 48rem)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  navigation.hidden = !desktop.matches && !open;
}

function syncLayout() {
  toggle.hidden = desktop.matches;
  setMenu(false);
}

toggle.addEventListener('click', () => setMenu(navigation.hidden));
navigation.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link && !desktop.matches) {
    setMenu(false);
    const section = document.querySelector(link.hash);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !navigation.hidden && !desktop.matches) {
    setMenu(false);
    toggle.focus();
  }
});
desktop.addEventListener('change', syncLayout);
syncLayout();
