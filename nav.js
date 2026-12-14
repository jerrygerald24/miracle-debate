// Scroll-spy for desktop floating right panel + mobile slide-up drawer + click-to-zoom lightbox
(function () {
  var navLinks = document.querySelectorAll('.side-toc a[href^="#"]');
  var sections = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    var sec = document.getElementById(id);
    if (sec) sections.push({ id: id, el: sec, link: link });
  });

  function onScroll() {
    var scrollPos = window.scrollY + 150;
    var active = sections[0];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].el.offsetTop <= scrollPos) {
        active = sections[i];
      }
    }
    navLinks.forEach(function (l) { l.classList.remove('active'); });
    if (active) active.link.classList.add('active');
  }

  if (sections.length) {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile floating "Topics & Sources" drawer toggle (localized via data attributes)
  var fab = document.getElementById('mobileFab');
  var panel = document.querySelector('.right-panel');
  var backdrop = document.getElementById('drawerBackdrop');
  var openLabel = (fab && fab.getAttribute('data-open-label')) || (fab && fab.textContent) || '☰ Topics & Sources';
  var closeLabel = (fab && fab.getAttribute('data-close-label')) || '✕ Close';

  function closeDrawer() {
    if (panel) panel.classList.remove('drawer-open');
    if (backdrop) backdrop.classList.remove('open');
    if (fab) fab.textContent = openLabel;
  }

  if (fab && panel && backdrop) {
    fab.addEventListener('click', function () {
      var isOpen = panel.classList.contains('drawer-open');
      if (isOpen) {
        closeDrawer();
      } else {
        panel.classList.add('drawer-open');
        backdrop.classList.add('open');
        fab.textContent = closeLabel;
      }
    });
    backdrop.addEventListener('click', closeDrawer);
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
  }

  // Click-to-zoom image modal
  var modal = document.getElementById('imgModal');
  var modalImg = document.getElementById('imgModalTarget');
  var modalCap = document.getElementById('imgModalCaption');
  if (modal && modalImg) {
    document.querySelectorAll('.zoomable').forEach(function (img) {
      img.addEventListener('click', function () {
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        if (modalCap) modalCap.textContent = img.getAttribute('data-caption') || img.alt;
        modal.classList.add('open');
      });
    });
    modal.addEventListener('click', function () {
      modal.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        modal.classList.remove('open');
        closeDrawer();
      }
    });
  }
})();
