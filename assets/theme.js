(function() {
  function initMobileSidebar() {
    var sidebarSection = document.querySelector('.mobile-sidebar-section');
    if (!sidebarSection) return;

    var toggleButton = sidebarSection.querySelector('.mobile-sidebar-button');
    var drawer = sidebarSection.querySelector('[data-mobile-sidebar-drawer]');
    var overlay = sidebarSection.querySelector('[data-mobile-sidebar-overlay]');
    var links = sidebarSection.querySelectorAll('.mobile-sidebar-link');

    if (!toggleButton || !drawer || !overlay) return;

    function setSidebarState(open) {
      sidebarSection.classList.toggle('mobile-sidebar-open', open);
      toggleButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    }

    toggleButton.addEventListener('click', function () {
      setSidebarState(!sidebarSection.classList.contains('mobile-sidebar-open'));
    });

    overlay.addEventListener('click', function () {
      setSidebarState(false);
    });

    Array.prototype.forEach.call(links, function (link) {
      link.addEventListener('click', function () {
        setSidebarState(false);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileSidebar);
  } else {
    initMobileSidebar();
  }
})();
