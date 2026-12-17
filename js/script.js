// Vintage-inspired Portfolio JavaScript for Sethu Iyer

document.addEventListener('DOMContentLoaded', () => {
  // The archive opens only for #projects or #projects/<category>.
  const archive = document.getElementById('projects');
  const archiveToggle = archive.querySelector('[aria-controls="projects-detail"]');
  const filterButtons = [...archive.querySelectorAll('.filter-btn')];
  const projectCards = archive.querySelectorAll('.project-card');
  const archiveIsOpen = () => archiveToggle.getAttribute('aria-expanded') === 'true';
  const archiveHash = filter => filter === 'all' ? '#projects' : '#projects/' + filter;

  function selectFilter(filter) {
    filterButtons.forEach(button => {
      const selected = button.dataset.filter === filter;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    projectCards.forEach(card => {
      card.style.display = filter === 'all' || card.classList.contains(filter) ? '' : 'none';
    });
  }

  function syncArchive() {
    const match = location.hash.match(/^#projects(?:\/(.*))?$/);
    if (archiveIsOpen() !== Boolean(match)) toggleSection(archiveToggle, 'projects-detail');
    if (!match) return;

    const filter = filterButtons.find(button => button.dataset.filter === match[1])?.dataset.filter || 'all';
    if (location.hash !== archiveHash(filter)) history.replaceState(null, '', archiveHash(filter));
    selectFilter(filter);
    archive.scrollIntoView();
  }

  archiveToggle.addEventListener('click', () => {
    if (archiveIsOpen()) {
      history.replaceState(null, '', location.pathname + location.search);
      syncArchive();
    } else {
      location.hash = 'projects';
    }
  });

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      const hash = archiveHash(filter);
      if (location.hash === hash) return;
      // Keep the tapped button in place while making the selection shareable.
      history.pushState(null, '', hash);
      selectFilter(filter);
    });
  });
  window.addEventListener('hashchange', syncArchive);
  syncArchive();

  // Easter egg - vintage sound on logo click
  const logo = document.querySelector('.logo');
  if (logo) {
    logo.addEventListener('click', (e) => {
      if (e.altKey) {
        // Play vintage connection sound
        const sound = new Audio('https://www.myinstants.com/media/sounds/icq-message.mp3');
        sound.volume = 0.3;
        sound.play();

        // Add vintage flash effect
        document.body.classList.add('vintage-flash');
        setTimeout(() => {
          document.body.classList.remove('vintage-flash');
        }, 300);
      }
    });
  }

  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    const setMenu = open => {
      navMenu.classList.toggle('active', open);
      menuToggle.setAttribute('aria-expanded', String(open));
    };
    menuToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
    document.addEventListener('click', event => {
      if (!menuToggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && navMenu.classList.contains('active')) {
        setMenu(false);
        menuToggle.focus();
      }
    });
  }

  // Back to Top Button
  const backToTop = document.getElementById('back-to-top');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        backToTop.style.display = 'flex';
      } else {
        backToTop.style.display = 'none';
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    });
  }
});
