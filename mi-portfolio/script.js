/* =========================== */
/*       MODO OSCURO           */
/* =========================== */
const body = document.body;
const themeToggleDesktop = document.getElementById('theme-toggle');
const themeToggleMobile = document.getElementById('theme-toggle-mobile');

function updateThemeIcons() {
  const icon = body.classList.contains('dark-mode') 
    ? '<i class="fas fa-sun"></i>' 
    : '<i class="fas fa-moon"></i>';
  if (themeToggleDesktop) themeToggleDesktop.innerHTML = icon;
  if (themeToggleMobile) themeToggleMobile.innerHTML = icon;
}

// Cargar preferencia guardada
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-mode');
  updateThemeIcons();
}

// Alternar tema
[themeToggleDesktop, themeToggleMobile].forEach(btn => {
  if (btn) {
    btn.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
      updateThemeIcons();
    });
  }
});

/* =========================== */
/*       ANIMACIONES           */
/* =========================== */
const faders = document.querySelectorAll('.fade-in, .slide-left, .slide-right, .zoom-in');

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

faders.forEach((el, index) => {
  if (el.classList.contains('zoom-in')) el.style.setProperty('--delay', `${index * 0.05}s`);
  observer.observe(el);
});

/* =========================== */
/*       MENÚ LATERAL MÓVIL     */
/* =========================== */
const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.overlay');
const closeBtn = document.querySelector('.close-btn');
const navLinks = document.querySelectorAll('.sidebar .nav-links a');

function closeSidebar() {
  sidebar.classList.remove('show');
  overlay.classList.remove('show');
}

menuToggle?.addEventListener('click', () => {
  sidebar.classList.toggle('show');
  overlay.classList.toggle('show');
});

closeBtn?.addEventListener('click', closeSidebar);
overlay?.addEventListener('click', closeSidebar);
navLinks.forEach(link => link.addEventListener('click', closeSidebar));

/* =========================== */
/*         LIGHTBOX            */
/* =========================== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const zoomableImages = document.querySelectorAll(".zoomable");

zoomableImages.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

lightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});
