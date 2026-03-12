async function loadComponent(targetSelector, path) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  try {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`Failed to load ${path}`);
    target.innerHTML = await res.text();
    setActiveNav();
    initializeIcons();
  } catch (error) {
    console.error(error);
  }
}

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === page);
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  await loadComponent('#site-header', 'components/header.html');
  await loadComponent('#site-footer', 'components/footer.html');
});

async function loadComponent(targetSelector, path) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  try {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`Failed to load ${path}`);
    target.innerHTML = await res.text();
    setActiveNav();
    initializeIcons();
    setupMobileMenu();
  } catch (error) {
    console.error(error);
  }
}

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === page);
  });
}

function setupMobileMenu() {
  const button = document.getElementById('mobile-menu-button');
  const menu = document.getElementById('mobile-menu');

  if (!button || !menu) return;

  button.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      document.body.classList.remove('menu-open');
      button.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  await loadComponent('#site-header', 'components/header.html');
  await loadComponent('#site-footer', 'components/footer.html');
});