// services.js

// Encapsular para evitar variáveis globais acidentais
(function () {
  /* -------------------------
     ANIMAÇÃO DE ROLAGEM SUAVE PARA SEÇÕES
     ------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      
      // Verificar se é um link âncora
      if (href.startsWith('#') && href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
          const headerHeight = document.getElementById('header').offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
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

  // Aplicar animação de aparecer para elementos com a classe
  document.querySelectorAll('.category-card, .service-detail, .process-step, .benefit-card').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  /* -------------------------
     DESTAQUE DE MENU ATIVO DURANTE A ROLAGEM
     ------------------------- */
  const sections = document.querySelectorAll('section[id]');
  
  function highlightMenu() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.nav-link-item[href="#${sectionId}"]`)?.classList.add('active');
      } else {
        document.querySelector(`.nav-link-item[href="#${sectionId}"]`)?.classList.remove('active');
      }
    });
  }
  
  window.addEventListener('scroll', highlightMenu);

  /* -------------------------
     ANIMAÇÃO DE CONTAGEM (PARA ESTATÍSTICAS, SE HOUVER)
     ------------------------- */
  function animateCounter(element, target, duration) {
    let startTime = null;
    const startValue = 0;
    
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const value = Math.floor(progress * (target - startValue) + startValue);
      element.textContent = value.toLocaleString();
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }
    
    window.requestAnimationFrame(step);
  }

  // Iniciar contadores quando visíveis
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateCounter(entry.target, target, 2000);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  // Observar elementos de contador se existirem
  document.querySelectorAll('.counter').forEach(counter => {
    counterObserver.observe(counter);
  });

  /* -------------------------
     INTERATIVIDADE PARA OS CARDS DE SERVIÇOS
     ------------------------- */
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.querySelector('.category-icon').style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.querySelector('.category-icon').style.transform = 'scale(1) rotate(0)';
    });
  });

  /* -------------------------
     INICIALIZAÇÃO
     ------------------------- */
  document.addEventListener('DOMContentLoaded', function() {
    // Destacar a página atual no menu
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-link-item, .sidebar-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage || (href === 'servicos.html' && currentPage === '')) {
        link.classList.add('active');
      }
    });
  });
})();