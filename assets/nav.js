document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const groups = [...document.querySelectorAll('.nav-dropdown-group')];

  const closeGroups = except => {
    groups.forEach(group => {
      if (group === except) return;
      group.classList.remove('open');
      group.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
    });
  };

  groups.forEach(group => {
    const button = group.querySelector('.nav-dropdown-toggle');
    group.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch' || !window.matchMedia('(min-width: 1025px)').matches) return;
      closeGroups(group);
      group.classList.add('open');
      button?.setAttribute('aria-expanded', 'true');
    });
    group.addEventListener('pointerleave', event => {
      if (event.pointerType === 'touch' || !window.matchMedia('(min-width: 1025px)').matches) return;
      if (group.contains(document.activeElement)) return;
      group.classList.remove('open');
      button?.setAttribute('aria-expanded', 'false');
    });
    button?.addEventListener('click', () => {
      const open = !group.classList.contains('open');
      closeGroups(group);
      group.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
    });
  });

  menuButton?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open') ?? false;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
    if (!open) closeGroups();
  });

  nav?.addEventListener('click', event => {
    if (event.target.closest('.main-nav a')) {
      nav.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
      if (menuButton) menuButton.textContent = '☰';
    }
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.nav-dropdown-group')) {
      closeGroups();
      if (document.activeElement?.closest('.nav-dropdown-group')) document.activeElement.blur();
      if (nav?.classList.contains('open') && !event.target.closest('.main-nav') && !event.target.closest('.menu-toggle')) {
        nav.classList.remove('open');
        menuButton?.setAttribute('aria-expanded', 'false');
        if (menuButton) menuButton.textContent = '☰';
      }
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeGroups();
      nav?.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
      if (menuButton) menuButton.textContent = '☰';
    }
  });
});
