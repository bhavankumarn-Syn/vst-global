// VS Global Group — minimal shared JS
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.hamburger');
  const navList = document.querySelector('nav ul');
  if (toggle && navList) {
    toggle.addEventListener('click', () => {
      if (navList.style.display === 'flex') {
        navList.style.display = '';
      } else {
        navList.style.display = 'flex';
        navList.style.flexDirection = 'column';
        navList.style.position = 'absolute';
        navList.style.top = '100%';
        navList.style.left = '0';
        navList.style.right = '0';
        navList.style.background = '#fff';
        navList.style.padding = '2rem';
        navList.style.borderBottom = '1px solid var(--line)';
        navList.style.boxShadow = '0 20px 40px -10px rgba(14,27,53,0.15)';
      }
    });
  }

  // Project filter (for project.html)
  const filterBtns = document.querySelectorAll('.project-filter button');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Prevent all form submits from actually submitting (these are demos)
  document.querySelectorAll('form').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const btn = f.querySelector('button[type="submit"], .form-submit, .newsletter-form button');
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = 'Thank you ✓';
        btn.disabled = true;
        setTimeout(() => { btn.textContent = orig; btn.disabled = false; f.reset(); }, 2500);
      }
    });
  });
});
