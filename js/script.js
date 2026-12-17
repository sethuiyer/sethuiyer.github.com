// Vintage-inspired Portfolio JavaScript for Sethu Iyer

document.addEventListener('DOMContentLoaded', () => {
  // Project filter functionality
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projects .project-card');

  filterButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.classList.contains('active')));
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => {
        btn.classList.toggle('active', btn === button);
        btn.setAttribute('aria-pressed', String(btn === button));
      });

      const filter = button.dataset.filter;
      projectCards.forEach(card => {
        card.style.display = filter === 'all' || card.classList.contains(filter) ? '' : 'none';
      });
    });
  });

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
