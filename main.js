document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.topbar-toggle');
  var menu = document.querySelector('.topbar-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
});
