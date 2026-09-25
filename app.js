document.addEventListener('DOMContentLoaded', () => {

  /* ==============================
     1. Menu hamburger (mobile)
  ============================== */
  const burger = document.getElementById('burger');
  const mainNav = document.getElementById('mainNav');

  burger.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
    burger.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  // Ferme le menu mobile quand on clique un lien
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ==============================
     2. Lien actif au défilement
  ============================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const setActiveLink = () => {
    let currentId = sections[0].id;
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };
  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  /* ==============================
     3. Animation d'apparition au scroll
  ============================== */
  const revealEls = document.querySelectorAll('.reveal, .skill-card');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ==============================
     4. Filtrage des projets
  ============================== */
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
        const match = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('hidden-card', !match);
        if (match) visibleCount++;
      });

      noResults.hidden = visibleCount !== 0;
    });
  });

  /* ==============================
     5. Validation du formulaire de contact
  ============================== */
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formSuccess = document.getElementById('formSuccess');

  const fields = [
    { input: nameInput, errorEl: document.getElementById('nameError'), validate: v => v.trim().length >= 2, msg: 'Merci d\'indiquer ton nom (2 caractères minimum).' },
    { input: emailInput, errorEl: document.getElementById('emailError'), validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Merci d\'indiquer une adresse email valide.' },
    { input: messageInput, errorEl: document.getElementById('messageError'), validate: v => v.trim().length >= 10, msg: 'Ton message doit contenir au moins 10 caractères.' },
  ];

  const validateField = (field) => {
    const valid = field.validate(field.input.value);
    field.input.classList.toggle('invalid', !valid);
    field.errorEl.textContent = valid ? '' : field.msg;
    return valid;
  };

  fields.forEach(field => {
    field.input.addEventListener('blur', () => validateField(field));
    field.input.addEventListener('input', () => {
      if (field.input.classList.contains('invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.hidden = true;

    const allValid = fields.map(validateField).every(Boolean);
    if (!allValid) return;

    // Pas de backend ici : on simule l'envoi.
    // Pour un vrai envoi, relie ce formulaire à un service comme
    // Formspree, EmailJS, ou ton propre backend.
    formSuccess.hidden = false;
    form.reset();
    fields.forEach(f => { f.input.classList.remove('invalid'); f.errorEl.textContent = ''; });

    setTimeout(() => { formSuccess.hidden = true; }, 5000);
  });

  /* ==============================
     6. Bouton "Télécharger CV"
  ============================== */
  const downloadCv = document.getElementById('downloadCv');
  downloadCv.addEventListener('click', (e) => {
    e.preventDefault();
    // Remplace "cv.pdf" par le chemin réel de ton CV une fois ajouté au dossier.
    alert('Ajoute ton fichier CV (ex: cv.pdf) dans le dossier du site, puis relie ce bouton à son chemin.');
  });

  /* ==============================
     7. Année automatique dans le footer
  ============================== */
  document.getElementById('year').textContent = new Date().getFullYear();

});