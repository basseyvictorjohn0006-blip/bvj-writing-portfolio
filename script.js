document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

/* Portfolio filter toggles */
const filterButtons = document.querySelectorAll('.filter-btn');
const sampleCards = document.querySelectorAll('.sample-card');
const filterStatus = document.getElementById('filter-status');
const filterLabels = {
  all: 'all 10 pieces',
  articles: 'article pieces (2)',
  copy: 'copywriting pieces (4)',
  screenplays: 'screenplays and scripts (4)',
};

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn === button)));
    const filter = button.dataset.filter;
    let shown = 0;
    sampleCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
      if (match) {
        shown += 1;
        card.classList.remove('pop');
        void card.offsetWidth;
        card.classList.add('pop', 'in-view');
      }
    });
    if (filterStatus) {
      filterStatus.textContent = 'Showing ' + (filterLabels[filter] || shown + ' pieces') + '.';
    }
  });
});

/* Gentle scale-and-rise reveal as sections scroll into view */
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('in-view'));
}
