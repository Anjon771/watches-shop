document.addEventListener('DOMContentLoaded', function () {
  var menuBtn = document.getElementById('mobileMenuBtn');
  var drawer = document.getElementById('mobileDrawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var isOpen = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
});