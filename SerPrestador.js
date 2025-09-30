// JavaScript/SejaPrestador.js

document.addEventListener('DOMContentLoaded', function() {
  // Menu mobile
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  
  if (hamburger && sidebar) {
    hamburger.addEventListener('click', function() {
      const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', !isExpanded);
      sidebar.setAttribute('aria-hidden', isExpanded);
      sidebar.classList.toggle('active');
    });
    
    const sidebarClose = sidebar.querySelector('.sidebar-close');
    sidebarClose.addEventListener('click', function() {
      hamburger.setAttribute('aria-expanded', 'false');
      sidebar.setAttribute('aria-hidden', 'true');
      sidebar.classList.remove('active');
    });
  }
  
  // Animação de contagem para estatísticas
  function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      element.textContent = value;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }
  
  // Iniciar contagem quando a seção estiver visível
  const statsElements = document.querySelectorAll('.stat-number');
  if (statsElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          statsElements.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            if (!isNaN(target)) {
              animateValue(stat, 0, target, 2000);
            }
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(document.querySelector('.hero-stats'));
  }
  
  // Animação de aparição para elementos ao rolar
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.advantage-item, .process-item, .category-item, .criteria-item, .cta-card');
    
    elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < window.innerHeight - elementVisible) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  };
  
  // Configurar elementos para animação
  const animatedElements = document.querySelectorAll('.advantage-item, .process-item, .category-item, .criteria-item, .cta-card');
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  
  // Adicionar listener de scroll
  window.addEventListener('scroll', animateOnScroll);
  // Executar uma vez ao carregar a página
  animateOnScroll();
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = document.getElementById('header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        if (sidebar.classList.contains('active')) {
          hamburger.setAttribute('aria-expanded', 'false');
          sidebar.setAttribute('aria-hidden', 'true');
          sidebar.classList.remove('active');
        }
      }
    });
  });
});