/* ==========================================================================
   Personal Developer Portfolio — Vanilla JavaScript
   Zero frameworks, zero dependencies, compatible with file:// & Cloudflare Pages
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     1. EDITABLE FEATURED PROJECTS DATA
     Update, add, or reorder items below to customize the Featured Projects grid.
     Categories supported by the filter tabs: "mobile" | "backend" | "frontend"
     ======================================================================== */
  const PROJECTS = [
    {
      id: 'finhabit-mobile',
      title: 'FinHabit — Expense & Habit Companion',
      category: 'mobile',
      categoryLabel: 'Mobile App',
      year: 'Editable Sample',
      description:
        'Cross-platform mobile application built with Flutter and Dart to track daily expenses alongside personal productivity streaks with local offline persistence.',
      tech: ['Flutter', 'Dart', 'SQLite', 'REST API'],
      image: 'assets/images/project-flutter.jpg',
      imageAlt: 'Dark-mode Flutter mobile finance and habit tracking interface on a matte smartphone',
      githubUrl: 'https://github.com/your-username/finhabit-flutter',
      liveUrl: '',
      highlights: [
        'Clean state architecture separating UI widgets from repository logic.',
        'Offline-first local storage with optional REST API synchronization.',
        'Responsive dark interface designed for single-handed mobile ergonomics.'
      ]
    },
    {
      id: 'pulse-django-api',
      title: 'PulseAPI — Service Telemetry & Gateway',
      category: 'backend',
      categoryLabel: 'Backend Service',
      year: 'Editable Sample',
      description:
        'Structured Python and Django REST backend engineered for endpoint rate limiting, structured request logging, and lightweight service health visibility.',
      tech: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL'],
      image: 'assets/images/project-django.jpg',
      imageAlt: 'Dark-mode Django API throughput and endpoint monitoring dashboard on a studio display',
      githubUrl: 'https://github.com/your-username/pulse-django-api',
      liveUrl: '',
      highlights: [
        'Modular Django apps with token-based authentication and role permissions.',
        'Clean OpenAPI-ready serializers and paginated query endpoints.',
        'Automated unit tests covering core API edge cases and validation.'
      ]
    },
    {
      id: 'designgrid-react',
      title: 'DesignGrid — UI Component Workspace',
      category: 'frontend',
      categoryLabel: 'Frontend Web App',
      year: 'Editable Sample',
      description:
        'Interactive React documentation workspace for previewing accessible UI patterns, keyboard navigation states, and design tokens in real time.',
      tech: ['React', 'JavaScript', 'HTML5', 'CSS3'],
      image: 'assets/images/project-react.jpg',
      imageAlt: 'Laptop displaying a dark-mode React design system and component workspace',
      githubUrl: 'https://github.com/your-username/designgrid-react',
      liveUrl: '',
      highlights: [
        'Reusable component primitives built with semantic HTML and ARIA support.',
        'Instant client-side filtering and live token inspection.',
        'Responsive desktop and tablet layout with zero layout shift.'
      ]
    },
    {
      id: 'stockflow-portal',
      title: 'StockFlow — Inventory & Order Portal',
      category: 'backend',
      categoryLabel: 'Full-Stack Web App',
      year: 'Editable Sample',
      description:
        'Full-stack inventory management portal pairing a Django REST API with a reactive JavaScript & React dashboard for tracking SKUs and order status.',
      tech: ['Python', 'Django', 'React', 'REST APIs'],
      image: 'assets/images/project-fullstack.jpg',
      imageAlt: 'Frameless dark monitor showing an inventory management table and stock status portal',
      githubUrl: 'https://github.com/your-username/stockflow-portal',
      liveUrl: '',
      highlights: [
        'Normalized relational inventory schema with atomic stock updates.',
        'Clean REST integration with optimistic client-side feedback.',
        'Tabular numeric alignment for fast scanning of SKUs and quantities.'
      ]
    }
  ];

  /* ========================================================================
     2. HERO ARCHITECTURE CODE PREVIEW SNIPPETS
     ======================================================================== */
  const ARCHITECTURE_SNIPPETS = {
    flutter: [
      'class AppArchitecture extends StatelessWidget {',
      '  // Cross-platform UI with predictable state',
      '  Widget build(BuildContext context) => MaterialApp(',
      '    theme: ThemeData.dark(),',
      '    home: const PortfolioWorkspace(),',
      '  );',
      '}'
    ].join('\n'),
    django: [
      'class ProjectViewSet(viewsets.ReadOnlyModelViewSet):',
      '    # Clean Django REST endpoint with explicit serialization',
      '    queryset = Project.objects.filter(published=True)',
      '    serializer_class = ProjectSerializer',
      '    permission_classes = [permissions.AllowAny]'
    ].join('\n'),
    react: [
      'function ProjectGrid({ items, activeCategory }) {',
      '  // Predictable UI derived directly from state',
      '  const visible = items.filter((item) =>',
      "    activeCategory === 'all' || item.category === activeCategory",
      '  );',
      '  return visible.map((item) => <ProjectCard key={item.id} {...item} />);',
      '}'
    ].join('\n')
  };

  /* ========================================================================
     3. DOM REFERENCES
     ======================================================================== */
  const projectsGrid = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const archTabs = document.querySelectorAll('[data-arch-tab]');
  const archCodeOutput = document.getElementById('arch-code-output');

  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const navLinks = document.querySelectorAll('[data-nav-link]');

  const backToTopBtn = document.getElementById('back-to-top');
  const currentYearEl = document.getElementById('current-year');

  const copyEmailBtn = document.getElementById('copy-email-btn');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalTitle = document.getElementById('modal-project-title');
  const modalMeta = document.getElementById('modal-project-meta');
  const modalDesc = document.getElementById('modal-project-desc');
  const modalImage = document.getElementById('modal-project-image');
  const modalHighlights = document.getElementById('modal-project-highlights');
  const modalTech = document.getElementById('modal-project-tech');
  const modalActions = document.getElementById('modal-project-actions');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  let lastFocusedElement = null;

  /* ========================================================================
     4. UTILITIES
     ======================================================================== */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 3200);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
     5. FEATURED PROJECTS RENDERING & FILTERING
     ======================================================================== */
  function renderProjects(filterCategory) {
    if (!projectsGrid) return;

    const filtered = PROJECTS.filter(function (project) {
      return filterCategory === 'all' || project.category === filterCategory;
    });

    projectsGrid.innerHTML = filtered
      .map(function (project) {
        const techString = project.tech.map(escapeHtml).join(' · ');
        const hasExternalDemo = Boolean(project.liveUrl && project.liveUrl.trim());
        const demoControl = hasExternalDemo
          ? '<a href="' +
            escapeHtml(project.liveUrl) +
            '" target="_blank" rel="noopener noreferrer" class="project-link project-link-demo">' +
            '<span>Live Demo</span>' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<path d="M7 17L17 7M17 7H8M17 7v9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg></a>'
          : '<button type="button" class="project-link project-link-demo" data-open-modal="' +
            escapeHtml(project.id) +
            '"><span>Live Demo Preview</span></button>';

        return (
          '<article class="project-card" data-category="' +
          escapeHtml(project.category) +
          '">' +
          '<button type="button" class="project-media" data-open-modal="' +
          escapeHtml(project.id) +
          '" aria-label="Open preview for ' +
          escapeHtml(project.title) +
          '">' +
          '<img src="' +
          escapeHtml(project.image) +
          '" alt="' +
          escapeHtml(project.imageAlt) +
          '" loading="lazy" referrerpolicy="no-referrer" />' +
          '<div class="media-fallback" aria-hidden="true"><span>' +
          escapeHtml(project.title) +
          '</span></div>' +
          '</button>' +
          '<div class="project-body">' +
          '<p class="project-meta">' +
          escapeHtml(project.categoryLabel) +
          ' <span aria-hidden="true">·</span> ' +
          escapeHtml(project.year) +
          '</p>' +
          '<h3 class="project-title">' +
          escapeHtml(project.title) +
          '</h3>' +
          '<p class="project-desc">' +
          escapeHtml(project.description) +
          '</p>' +
          '<p class="project-tech">' +
          techString +
          '</p>' +
          '<div class="project-actions">' +
          '<a href="' +
          escapeHtml(project.githubUrl) +
          '" target="_blank" rel="noopener noreferrer" class="project-link project-link-github">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
          '<path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>' +
          '</svg>' +
          '<span>GitHub</span>' +
          '</a>' +
          demoControl +
          '<button type="button" class="project-preview-btn" data-open-modal="' +
          escapeHtml(project.id) +
          '">Details</button>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    // Attach resilient image fallback handlers
    projectsGrid.querySelectorAll('.project-media img').forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.parentElement) {
          img.parentElement.classList.add('is-broken');
        }
      });
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const category = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach(function (b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
      renderProjects(category);
    });
  });

  /* ========================================================================
     6. PROJECT LIGHTBOX MODAL
     ======================================================================== */
  function openProjectModal(projectId) {
    if (!modal) return;
    const project = PROJECTS.find(function (p) {
      return p.id === projectId;
    });
    if (!project) return;

    lastFocusedElement = document.activeElement;

    modalMeta.textContent = project.categoryLabel + ' · ' + project.year;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;
    modalImage.src = project.image;
    modalImage.alt = project.imageAlt;

    modalHighlights.innerHTML =
      '<ul>' +
      project.highlights
        .map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        })
        .join('') +
      '</ul>';

    modalTech.textContent = 'Stack: ' + project.tech.join(' · ');

    const liveButtonHtml =
      project.liveUrl && project.liveUrl.trim()
        ? '<a href="' +
          escapeHtml(project.liveUrl) +
          '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Live Demo</a>'
        : '<span class="section-subtitle" style="margin-top:0;font-size:0.84rem;">Add your deployed URL to <code>liveUrl</code> in <code>script.js</code> to link a live demo.</span>';

    modalActions.innerHTML =
      '<a href="' +
      escapeHtml(project.githubUrl) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">View Repository on GitHub</a>' +
      liveButtonHtml;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  if (projectsGrid) {
    projectsGrid.addEventListener('click', function (event) {
      const trigger = event.target.closest('[data-open-modal]');
      if (!trigger) return;
      const projectId = trigger.getAttribute('data-open-modal');
      if (projectId) {
        openProjectModal(projectId);
      }
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeProjectModal();
      closeMobileMenu();
    }
  });

  /* ========================================================================
     7. HERO ARCHITECTURE TAB SWITCHER
     ======================================================================== */
  archTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const key = tab.getAttribute('data-arch-tab');
      if (!key || !ARCHITECTURE_SNIPPETS[key] || !archCodeOutput) return;

      archTabs.forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });

      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      archCodeOutput.innerHTML = '<code>' + escapeHtml(ARCHITECTURE_SNIPPETS[key]) + '</code>';
    });
  });

  // Hero studio image fallback handler
  const studioImg = document.querySelector('.studio-image');
  if (studioImg) {
    studioImg.addEventListener('error', function () {
      if (studioImg.parentElement) {
        studioImg.parentElement.classList.add('is-broken');
      }
    });
  }

  /* ========================================================================
     8. MOBILE NAVIGATION & ACTIVE SECTION TRACKING
     ======================================================================== */
  function openMobileMenu() {
    if (!mobileNav || !mobileMenuToggle) return;
    mobileNav.hidden = false;
    mobileMenuToggle.setAttribute('aria-expanded', 'true');
    mobileMenuToggle.setAttribute('aria-label', 'Close navigation menu');
  }

  function closeMobileMenu() {
    if (!mobileNav || !mobileMenuToggle) return;
    mobileNav.hidden = true;
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    mobileMenuToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function () {
      const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMobileMenu();
    });
  });

  // Active navigation link highlighting via IntersectionObserver
  const observedSections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            const href = link.getAttribute('href');
            if (href === '#' + activeId) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    observedSections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ========================================================================
     9. SCROLL REVEAL ANIMATIONS (IntersectionObserver + Reduced Motion)
     ======================================================================== */
  const revealSections = document.querySelectorAll('.reveal');
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealSections.forEach(function (el) {
      el.classList.add('is-revealed');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealSections.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ========================================================================
     10. BACK TO TOP BUTTON
     ======================================================================== */
  function handleScroll() {
    if (!backToTopBtn) return;
    if (window.scrollY > 420) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ========================================================================
     11. COPY EMAIL, CV DOWNLOAD FEEDBACK & CONTACT DRAFT HANDLER
     ======================================================================== */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      const email = copyEmailBtn.getAttribute('data-email') || 'your.name@example.com';

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            copyEmailBtn.textContent = 'Copied';
            showToast('Email copied to clipboard: ' + email);
            window.setTimeout(function () {
              copyEmailBtn.textContent = 'Copy';
            }, 2200);
          })
          .catch(function () {
            showToast('Email: ' + email);
          });
      } else {
        showToast('Email: ' + email);
      }
    });
  }

  document.querySelectorAll('[data-cv-download]').forEach(function (el) {
    el.addEventListener('click', function () {
      showToast('Downloading CV template (replace assets/resume-placeholder.pdf with your own).');
    });
  });

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      formFeedback.className = 'form-feedback';

      if (!name || !email || !message) {
        formFeedback.classList.add('is-error');
        formFeedback.textContent = 'Please complete your name, email, and message before continuing.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.classList.add('is-error');
        formFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      const subject = encodeURIComponent('Portfolio Inquiry from ' + name);
      const body = encodeURIComponent(
        'Name: ' + name + '\nReply Email: ' + email + '\n\nMessage:\n' + message
      );

      formFeedback.classList.add('is-success');
      formFeedback.textContent =
        'Draft prepared! Opening your default email client to send this message.';

      window.location.href = 'mailto:your.name@example.com?subject=' + subject + '&body=' + body;
    });
  }

  /* ========================================================================
     12. DYNAMIC COPYRIGHT YEAR & INITIAL HYDRATION
     ======================================================================== */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  renderProjects('all');
})();
