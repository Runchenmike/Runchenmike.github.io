// Native details handles opening and closing without JavaScript.
const drawer = document.querySelector('details.nav-drawer');
drawer.addEventListener('keydown', event => {
  if (event.key === 'Escape' && drawer.open) {
    drawer.open = false;
    drawer.querySelector('summary').focus();
  }
});
