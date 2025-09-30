// Menu mobile
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const sidebarClose = document.querySelector('.sidebar-close');
  
  // Abrir/fechar menu mobile
  if (hamburger && sidebar) {
    hamburger.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('show');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      sidebar.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }
  
  // Fechar menu ao clicar no X
  if (sidebarClose) {
    sidebarClose.addEventListener('click', () => {
      sidebar.classList.remove('show');
      hamburger.setAttribute('aria-expanded', 'false');
      sidebar.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }
  
  // Fechar menu ao clicar em um link
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
      sidebar.classList.remove('show');
      hamburger.setAttribute('aria-expanded', 'false');
      sidebar.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });
  
  // Navegação suave para âncoras
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      
      if (targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          const headerHeight = document.querySelector('header').offsetHeight;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
  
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
  
  // Sistema de abas para diferenciais
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');
      
      // Remover classe ativa de todos os botões e painéis
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabPanes.forEach(pane => pane.classList.remove('active'));
      
      // Adicionar classe ativa ao botão e painel clicado
      button.classList.add('active');
      document.getElementById(tabId).classList.add('active');
    });
  });
  
  // Animação de aparição para elementos ao rolar
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.process-step, .mv-card, .impact-stat, .impact-detail-item, .process-card');
    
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
  const animatedElements = document.querySelectorAll('.process-step, .mv-card, .impact-stat, .impact-detail-item, .process-card');
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  
  // Adicionar listener de scroll
  window.addEventListener('scroll', animateOnScroll);
  // Executar uma vez ao carregar a página
  animateOnScroll();
  
  // Efeito de digitação para o título
  function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  }
  
  // Iniciar efeito de digitação no título
  const titleElement = document.querySelector('.hero-title');
  if (titleElement) {
    const originalText = titleElement.textContent;
    setTimeout(() => {
      typeWriter(titleElement, originalText, 100);
    }, 500);
  }
  
  // Adicionar classe ativa ao link do menu atual
  const currentPage = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('.nav-link-item, .sidebar-link');
  
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    }
  });
  
  // Efeito de parallax para as partículas de fundo
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const particles = document.querySelectorAll('.particle-circle');
    
    particles.forEach((particle, index) => {
      const speed = 0.5 + (index * 0.1);
      particle.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
  });
  
  // Animação para os círculos de estatísticas na seção de impacto
  const statCircles = document.querySelectorAll('.stat-circle');
  if (statCircles.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          statCircles.forEach(circle => {
            const percent = circle.getAttribute('data-percent');
            const duration = parseInt(circle.getAttribute('data-duration'));
            const valueElement = circle.querySelector('.stat-value');
            
            if (valueElement && !isNaN(percent)) {
              animateValue(valueElement, 0, percent, duration);
            }
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(document.querySelector('.impact-stats'));
  }
});