// script.js
// Encapsular para evitar variáveis globais acidentais
(function () {
  /* -------------------------
     SELECTORS
     ------------------------- */
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const navLinks = document.querySelectorAll('a[href^="#"]');
  const form = document.getElementById('form');
  const statusEl = document.getElementById('status');
  const sidebarClose = document.querySelector('.sidebar-close');

  /* -------------------------
     SIDEBAR / HAMBURGER
     ------------------------- */
  if (hamburger && sidebar) {
    hamburger.addEventListener('click', () => {
      const open = !sidebar.classList.contains('show');
      sidebar.classList.toggle('show');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      sidebar.setAttribute('aria-hidden', open ? 'false' : 'true');
      
      // Prevent body scroll when sidebar is open
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // fecha sidebar ao clicar no botão de fechar
    if (sidebarClose) {
      sidebarClose.addEventListener('click', () => {
        sidebar.classList.remove('show');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        sidebar.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    }

    // fecha sidebar ao clicar em um link de âncora
    sidebar.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        sidebar.classList.remove('show');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        sidebar.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  /* -------------------------
     SMOOTH SCROLL COMPENSADO (HEADER)
     ------------------------- */
  function getHeaderHeight() {
    return header ? header.offsetHeight : 0;
  }

  function scrollToHash(hash) {
    const el = document.querySelector(hash);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - getHeaderHeight() - 8;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  navLinks.forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      // se for âncora da mesma página
      if (href.startsWith('#')) {
        const target = document.querySelector(hash);
        if (!target) return;
        e.preventDefault();

        // se sidebar estiver aberta, fecha antes de rolar (melhor UX)
        if (sidebar && sidebar.classList.contains('show')) {
          sidebar.classList.remove('show');
          hamburger.classList.remove('active');
          hamburger.setAttribute('aria-expanded', 'false');
          sidebar.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
          setTimeout(() => scrollToHash(href), 180);
        } else {
          scrollToHash(href);
        }
      }
    });
  });

  /* -------------------------
     PARTICLES.JS (config)
     ------------------------- */
  if (window.particlesJS) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 70 },
        size: { value: 3 },
        move: { speed: 1.8 },
        line_linked: { enable: true, distance: 120, color: '#4dd0ff', opacity: 0.25 },
        opacity: { value: 0.6 }
      },
      interactivity: {
        events: { 
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' }
        }
      }
    });
  }

  /* -------------------------
     FORM (simulação)
     ------------------------- */
  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      statusEl.textContent = 'Enviando…';
      statusEl.style.color = 'var(--accent)' || '#4dd0ff';

      setTimeout(() => {
        statusEl.style.color = '#63c44a';
        statusEl.textContent = 'Mensagem enviada! Entraremos em contato em breve.';
        form.reset();
      }, 900);
    });
  }

  /* -------------------------
     OTIMIZAÇÃO DO PERFORMANCE PARA ANIMAÇÃO
     ------------------------- */
  // Forçar aceleração por hardware para melhor performance
  const columns = document.querySelectorAll('.column');
  columns.forEach(column => {
    column.style.transform = 'translateZ(0)';
  });

  /* -------------------------
     ANIMAÇÃO DE APARIÇÃO PARA AS SEÇÕES
     ------------------------- */
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Aplicar animação de aparecimento às seções
  document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(section);
  });

  /* -------------------------
     CONTAGEM ANIMADA PARA AS ESTATÍSTICAS - MELHORADA
     ------------------------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  
  function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing function for smoother animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const value = Math.floor(easeOutQuart * (end - start) + start);
      element.textContent = value;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  function startCounting() {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-count'));
      // Adicionar pequeno atraso entre cada contagem para efeito cascata
      const delay = Array.from(statNumbers).indexOf(stat) * 300;
      setTimeout(() => {
        animateValue(stat, 0, target, 2000);
      }, delay);
    });
  }

  // Iniciar contagem quando a seção de estatísticas estiver visível
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startCounting();
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
  }

  /* -------------------------
     SWIPER TESTIMONIALS - Atualizado para 3 comentários visíveis
     ------------------------- */
  if (typeof Swiper !== 'undefined') {
    const testimonialSwiper = new Swiper('.testimonials-swiper', {
      loop: true,
      spaceBetween: 20,
      slidesPerView: 1,
      centeredSlides: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        768: {
          slidesPerView: 3,
          spaceBetween: 25,
        },
      },
      on: {
        init: function () {
          // Destacar o slide central inicialmente
          this.slides.forEach((slide, index) => {
            if (index === this.activeIndex) {
              slide.querySelector('.testimonial-card').classList.add('featured');
            } else {
              slide.querySelector('.testimonial-card').classList.remove('featured');
            }
          });
        },
        slideChange: function () {
          // Remover destaque de todos os slides
          this.slides.forEach(slide => {
            slide.querySelector('.testimonial-card').classList.remove('featured');
          });
          
          // Destacar o slide ativo (central)
          const activeSlide = this.slides[this.activeIndex];
          if (activeSlide) {
            activeSlide.querySelector('.testimonial-card').classList.add('featured');
          }
        }
      }
    });
  }
})();