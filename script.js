(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Datos ampliados para el modal de intereses
  const HOBBY_DETAILS = {
    fpv: {
      kicker: 'Aire & imagen',
      title: 'Vuelo FPV y edición 4K',
      image: 'assets/hobby-fpv.webp',
      alt: 'Dron FPV volando sobre costa tropical verde al atardecer',
      text:
        'Volar de forma recreativa con mi DJI Avata 2 me da otra forma de mirar los paisajes de Panamá. Me gusta planear líneas suaves al atardecer, practicar control y después dedicar tiempo a la edición en 4K: ritmo de cortes, música y un ajuste de color natural que transmita el ambiente del vuelo.',
      tags: ['DJI Avata 2', 'FPV recreativo', 'Video 4K', 'Montaje y color'],
    },
    gaming: {
      kicker: 'Ocio digital',
      title: 'Gaming cooperativo y competitivo en PC',
      image: 'assets/hobby-gaming.webp',
      alt: 'Escritorio minimalista oscuro de PC gaming con iluminación cálida y verde azulado',
      text:
        'Jugar en PC es mi manera favorita de cerrar el día y compartir con amigos. Alterno entre el lado creativo y relajado de Minecraft, partidas más intensas y competitivas en Fortnite y descubrir distintos géneros y retos dentro de Steam.',
      tags: ['Minecraft', 'Fortnite', 'Steam', 'Cooperativo y competitivo'],
    },
    'tech-ai': {
      kicker: 'Laboratorio personal',
      title: 'Tecnología, código e IA',
      image: 'assets/hobby-tech-ai.webp',
      alt: 'Portátil oscuro con código en un escritorio cálido junto a libreta y café',
      text:
        'Fuera de los proyectos corporativos disfruto probar herramientas nuevas, flujos asistidos por inteligencia artificial y prototipos pequeños con Python o JavaScript. Muchas veces todo empieza con una pregunta simple: «¿qué tan rápido puedo construir esto para probar si funciona?».',
      tags: ['Programación', 'Inteligencia artificial', 'Python & JS', 'Proyectos propios'],
    },
  };

  // 1. Año actual en el pie de página
  const currentYearEl = document.getElementById('currentYear');
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Estado de scroll del encabezado, barra de progreso y parallax suave en hero
  const siteHeader = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgressBar');
  const heroImage = document.querySelector('#heroImageFrame img');
  let ticking = false;

  const updateScrollUI = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 16);
    }

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (heroImage && !prefersReducedMotion && scrollY < 900) {
      const shift = Math.min(scrollY * 0.06, 36);
      heroImage.style.transform = `scale(1.06) translateY(${shift.toFixed(1)}px)`;
    }

    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  updateScrollUI();

  // 3. Menú móvil accesible
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    mobileMenu.classList.toggle('is-open', isOpen);
    if (!isOpen && mobileMenu.contains(document.activeElement)) menuToggle.focus();
    mobileMenu.inert = !isOpen;
    document.querySelectorAll('main, footer').forEach((el) => { el.inert = isOpen; });
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) {
      const focusFirstLink = () => {
        if (mobileMenu.inert || !mobileMenuLinks.length) return;
        const link = mobileMenuLinks[0];
        if (getComputedStyle(link).visibility === 'visible') link.focus();
        else requestAnimationFrame(focusFirstLink);
      };
      focusFirstLink();
    }
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    if (mobileMenuBackdrop) {
      mobileMenuBackdrop.addEventListener('click', () => setMenuOpen(false));
    }

    mobileMenuLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 720 && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  // 4. Animaciones suaves al hacer scroll (IntersectionObserver)
  const revealItems = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.replace('is-pending', 'is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealItems.forEach((item) => {
      revealObserver.observe(item);
      item.classList.add('is-pending');
    });
  }

  // 5. Enlace activo en la navegación según la sección visible
  const navLinks = document.querySelectorAll('.site-nav__link');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // 6. Filtro interactivo de la línea de tiempo
  const filterButtons = document.querySelectorAll('.filter-btn');
  const timelineItems = document.querySelectorAll('.timeline__item');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter') || 'all';

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      timelineItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        const matches = filter === 'all' || category === filter;
        item.classList.toggle('is-hidden', !matches);
        if (matches) {
          item.classList.remove('is-pending');
          item.classList.add('is-visible');
        }
      });
      onScroll();
    });
  });

  // 7. Modal accesible para las tarjetas de intereses
  const hobbyDialog = document.getElementById('hobbyDialog');
  const hobbyDialogClose = document.getElementById('hobbyDialogClose');
  const hobbyDialogImage = document.getElementById('hobbyDialogImage');
  const hobbyDialogKicker = document.getElementById('hobbyDialogKicker');
  const hobbyDialogTitle = document.getElementById('hobbyDialogTitle');
  const hobbyDialogText = document.getElementById('hobbyDialogText');
  const hobbyDialogTags = document.getElementById('hobbyDialogTags');

  const openHobbyModal = (key) => {
    const data = HOBBY_DETAILS[key];
    if (!data || !hobbyDialog) return;

    if (hobbyDialogImage) {
      hobbyDialogImage.src = data.image;
      hobbyDialogImage.alt = data.alt;
    }
    if (hobbyDialogKicker) hobbyDialogKicker.textContent = data.kicker;
    if (hobbyDialogTitle) hobbyDialogTitle.textContent = data.title;
    if (hobbyDialogText) hobbyDialogText.textContent = data.text;
    if (hobbyDialogTags) {
      hobbyDialogTags.innerHTML = '';
      data.tags.forEach((tag) => {
        const li = document.createElement('li');
        li.textContent = tag;
        hobbyDialogTags.appendChild(li);
      });
    }

    if (typeof hobbyDialog.showModal === 'function') {
      hobbyDialog.showModal();
      hobbyDialog.scrollTop = 0;
    }
  };

  document.querySelectorAll('[data-hobby-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const key = trigger.getAttribute('data-hobby-open');
      if (key) openHobbyModal(key);
    });
  });

  if (hobbyDialog && hobbyDialogClose) {
    hobbyDialogClose.addEventListener('click', () => hobbyDialog.close());

    hobbyDialog.addEventListener('click', (event) => {
      const rect = hobbyDialog.getBoundingClientRect();
      const clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;
      if (clickedOutside) {
        hobbyDialog.close();
      }
    });
  }

  // 8. Copiar correo con notificación (toast)
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toastEl = document.getElementById('toast');
  const emailAddress = document.getElementById('contactEmailLink')?.textContent.trim();
  let toastTimeout = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (toastTimeout) window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  };

  if (copyEmailBtn && emailAddress) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(emailAddress);
        } else {
          const tempInput = document.createElement('textarea');
          tempInput.value = emailAddress;
          tempInput.setAttribute('readonly', '');
          tempInput.style.position = 'fixed';
          tempInput.style.opacity = '0';
          document.body.appendChild(tempInput);
          try {
            tempInput.select();
            if (!document.execCommand('copy')) throw new Error('Copy failed');
          } finally {
            tempInput.remove();
            copyEmailBtn.focus({ preventScroll: true });
          }
        }
        showToast('Correo copiado al portapapeles');
      } catch {
        showToast(`No se pudo copiar. Usa: ${emailAddress}`);
      }
    });
  }
})();
