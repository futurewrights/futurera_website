(function () {
  var header = document.getElementById('siteHeader');
  if (!header) return;

  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
})();
