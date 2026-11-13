const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const languageSwitch = document.getElementById('languageSwitch');
const year = document.getElementById('year');
let currentLanguage = 'en';
year.textContent = new Date().getFullYear();

// Navigation toggle
menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('#navMenu a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Language Switch
languageSwitch.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-en][data-ar]').forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  languageSwitch.innerHTML = currentLanguage === 'en' ? 'عربي <span>↗</span>' : 'English <span>↗</span>';
  menuToggle.setAttribute('aria-label', currentLanguage === 'en' ? 'Open navigation' : 'فتح القائمة');
});

// Interactive CV Modal Controls
const cvModal = document.getElementById('cvModal');
const openCvButtons = [
  document.getElementById('navCvBtn'),
  document.getElementById('heroCvBtn'),
  document.getElementById('footerCvBtn')
].filter(Boolean);

const closeCvBtn = document.getElementById('closeCvBtn');
const cvBackdrop = document.getElementById('cvBackdrop');
const printCvBtn = document.getElementById('printCvBtn');

function openCv() {
  if (!cvModal) return;
  cvModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCv() {
  if (!cvModal) return;
  cvModal.classList.remove('active');
  document.body.style.overflow = '';
}

openCvButtons.forEach(btn => btn.addEventListener('click', openCv));
if (closeCvBtn) closeCvBtn.addEventListener('click', closeCv);
if (cvBackdrop) cvBackdrop.addEventListener('click', closeCv);

if (printCvBtn) {
  printCvBtn.addEventListener('click', () => {
    window.print();
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && cvModal && cvModal.classList.contains('active')) {
    closeCv();
  }
});

// Reveal sections gently as they enter the viewport, with a safe fallback.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealTargets = document.querySelectorAll(
    '.section-heading, .project-card, .skill-card, .cert-card, .education-card, .coursework-panel, .contact-panel, .about-grid, .future-project'
  );
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(12px)';
    el.style.transition = 'opacity .55s ease, transform .55s ease';
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealTargets.forEach(el => observer.observe(el));
}
