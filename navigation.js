(() => {
  const toggle = document.querySelector('.nav-toggle');
  const navigation = document.getElementById('site-navigation');

  if (!toggle || !navigation) {
    return;
  }

  const toggleText = toggle.querySelector('.menu-toggle-text');

  function setMenuOpen(isOpen, restoreFocus = false) {
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    toggleText.textContent = isOpen ? 'Close' : 'Menu';
    navigation.classList.toggle('is-open', isOpen);

    if (restoreFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', () => {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  navigation.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('click', event => {
    if (toggle.getAttribute('aria-expanded') !== 'true' || !(event.target instanceof Element)) {
      return;
    }

    if (!navigation.contains(event.target) && !toggle.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false, true);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) {
      setMenuOpen(false);
    }
  });
})();
