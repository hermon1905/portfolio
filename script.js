/* =========================================================
   LE DS — Portfolio
   Interactions : menu mobile, filtrage projets, scroll,
   validation du formulaire, animations d'apparition
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Année du footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Menu hamburger (mobile) ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    // Ferme le menu mobile quand on clique sur un lien
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  /* ---------- Défilement fluide + lien actif dans la nav ---------- */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function setActiveLink() {
    let currentId = sections[0] ? sections[0].id : '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('active', isActive);
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- Bouton "Télécharger CV" ---------- */
  const cvButtons = [document.getElementById('cvBtn'), document.querySelector('.btn-cv-mobile')];
  cvButtons.forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      // Remplace "#" par le vrai lien vers ton CV (ex: "cv-le-ds.pdf")
      if (btn.getAttribute('href') === '#') {
        e.preventDefault();
        alert("Ajoute ton fichier CV (PDF) dans le dossier du site, puis remplace le lien du bouton \"Télécharger CV\" dans index.html par son nom, par exemple : cv-le-ds.pdf");
      }
    });
  });

  /* ---------- Filtrage des projets ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const noResults = document.getElementById('noResults');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      let visibleCount = 0;

      projectCards.forEach(card => {
        const categories = card.dataset.category || '';
        const match = filter === 'all' || categories.split(' ').includes(filter);
        card.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });

      if (noResults) noResults.hidden = visibleCount !== 0;
    });
  });

  /* ---------- Animation d'apparition au scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const skillFills = document.querySelectorAll('.skill-fill');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => revealObserver.observe(el));

    const skillObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const level = fill.dataset.level || 0;
          fill.style.width = `${level}%`;
          obs.unobserve(fill);
        }
      });
    }, { threshold: 0.4 });

    skillFills.forEach(fill => skillObserver.observe(fill));
  } else {
    // Repli si IntersectionObserver n'est pas supporté
    revealEls.forEach(el => el.classList.add('in-view'));
    skillFills.forEach(fill => { fill.style.width = `${fill.dataset.level || 0}%`; });
  }

  /* ---------- Bouton "Retour en haut" ---------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Validation simple du formulaire de contact ---------- */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  function showError(inputId, message) {
    const errorEl = document.getElementById(`${inputId}Error`);
    const group = document.getElementById(inputId)?.closest('.form-group');
    if (errorEl) errorEl.textContent = message;
    if (group) group.classList.toggle('invalid', Boolean(message));
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nom = document.getElementById('nom');
      const email = document.getElementById('email');
      const message = document.getElementById('message');

      let valid = true;

      if (!nom.value.trim()) {
        showError('nom', 'Merci d\'indiquer ton nom.');
        valid = false;
      } else {
        showError('nom', '');
      }

      if (!email.value.trim()) {
        showError('email', 'Merci d\'indiquer ton email.');
        valid = false;
      } else if (!isValidEmail(email.value.trim())) {
        showError('email', 'Merci d\'indiquer un email valide.');
        valid = false;
      } else {
        showError('email', '');
      }

      if (!message.value.trim()) {
        showError('message', 'Merci d\'écrire un message.');
        valid = false;
      } else {
        showError('message', '');
      }

      if (!valid) {
        formSuccess.hidden = true;
        return;
      }

      // Pas de backend ici : on simule l'envoi.
      // Pour un vrai envoi d'email, relie ce formulaire à un service
      // comme Formspree, EmailJS, ou ton propre backend.
      formSuccess.hidden = false;
      form.reset();

      setTimeout(() => { formSuccess.hidden = true; }, 5000);
    });
  }

});
