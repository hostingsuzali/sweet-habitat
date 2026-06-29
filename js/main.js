// ===== PAGE NAVIGATION =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(page + '-page').classList.add('active');
  window.scrollTo(0, 0);

  // Update nav active state
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(l => l.classList.remove('active'));
  if (page === 'home') {
    navLinks[0].classList.add('active');
  } else if (page === 'contact') {
    navLinks[4].classList.add('active');
  }

  // Reset header on new page
  updateHeader();
}

function setActive(el) {
  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
  el.classList.add('active');
}

function scrollTo(id) {
  if (!document.getElementById('home-page').classList.contains('active')) {
    showPage('home');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  } else {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
  return false;
}

// ===== HEADER SCROLL =====
function updateHeader() {
  const header = document.getElementById('header');
  const homePage = document.getElementById('home-page');
  if (homePage.classList.contains('active')) {
    if (window.scrollY > 60) {
      header.classList.remove('transparent');
      header.classList.add('solid');
    } else {
      header.classList.remove('solid');
      header.classList.add('transparent');
    }
  } else {
    header.classList.remove('transparent');
    header.classList.add('solid');
  }
}

window.addEventListener('scroll', updateHeader, { passive: true });

// ===== MOBILE MENU =====
function toggleMobile() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}
function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ===== FORM =====
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target;
  btn.textContent = '✓ DEMANDE ENVOYÉE';
  btn.style.background = '#2a6a3a';
  btn.style.borderColor = '#2a6a3a';
  setTimeout(() => {
    btn.innerHTML = 'ENVOYER MA DEMANDE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
    btn.style.background = '';
    btn.style.borderColor = '';
  }, 3000);
}

// Init
updateHeader();
