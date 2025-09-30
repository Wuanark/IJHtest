// Menu Mobile
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const body = document.body;

if (hamburger && sidebar) {
  hamburger.addEventListener('click', () => {
    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !isExpanded);
    sidebar.classList.toggle('show');
    sidebar.setAttribute('aria-hidden', isExpanded);
    body.style.overflow = isExpanded ? 'auto' : 'hidden';
  });
}

const sidebarClose = document.querySelector('.sidebar-close');
if (sidebarClose) {
  sidebarClose.addEventListener('click', () => {
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    sidebar.classList.remove('show');
    sidebar.setAttribute('aria-hidden', 'true');
    body.style.overflow = 'auto';
  });
}

// Fechar menu ao clicar em um link
const sidebarLinks = document.querySelectorAll('.sidebar-link');
sidebarLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    sidebar.classList.remove('show');
    sidebar.setAttribute('aria-hidden', 'true');
    body.style.overflow = 'auto';
  });
});

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const isActive = question.classList.contains('active');
    
    // Fecha todas as perguntas
    faqQuestions.forEach(q => {
      q.classList.remove('active');
      q.nextElementSibling.style.maxHeight = null;
    });
    
    // Se não estava ativa, abre esta pergunta
    if (!isActive) {
      question.classList.add('active');
      const answer = question.nextElementSibling;
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// Animação de revelação dos elementos ao rolar
const animatedElements = document.querySelectorAll('.table-row, .advantage-card, .faq-item');

function checkScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  
  animatedElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    
    if (elementTop < triggerBottom) {
      element.classList.add('visible');
    }
  });
}

// Inicializa alguns elementos como visíveis
document.addEventListener('DOMContentLoaded', () => {
  // Mostra os primeiros elementos inicialmente
  const firstElements = document.querySelectorAll('.table-row:nth-child(-n+3), .advantage-card:nth-child(-n+3)');
  firstElements.forEach(el => el.classList.add('visible'));
  
  // Adiciona o listener de scroll
  window.addEventListener('scroll', checkScroll);
  // Verifica na carga inicial
  checkScroll();
});

// Efeito de brilho nos botões
const shineButtons = document.querySelectorAll('.shine-effect');

shineButtons.forEach(button => {
  button.addEventListener('mouseenter', () => {
    const shine = button.querySelector('::before');
    if (shine) {
      shine.style.animation = 'shine 0.6s';
    }
  });
  
  button.addEventListener('mouseleave', () => {
    const shine = button.querySelector('::before');
    if (shine) {
      shine.style.animation = 'none';
    }
  });
});

// Smooth scroll para âncoras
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
    }
  });
});

// Adiciona classe ativa ao menu conforme scroll
const sections = document.querySelectorAll('section[id]');

function activateMenuOnScroll() {
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector(`.nav-link-item[href="#${sectionId}"]`)?.classList.add('active');
      document.querySelector(`.sidebar-link[href="#${sectionId}"]`)?.classList.add('active');
    } else {
      document.querySelector(`.nav-link-item[href="#${sectionId}"]`)?.classList.remove('active');
      document.querySelector(`.sidebar-link[href="#${sectionId}"]`)?.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', activateMenuOnScroll);

// Efeito de parallax para as partículas de fundo
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const particles = document.querySelectorAll('.particle-circle');
  
  particles.forEach((particle, index) => {
    const speed = 0.5 + (index * 0.1);
    particle.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
  });
});

// Inicializa algumas FAQs abertas
document.addEventListener('DOMContentLoaded', () => {
  // Abre a primeira pergunta FAQ
  if (faqQuestions.length > 0) {
    faqQuestions[0].classList.add('active');
    faqQuestions[0].nextElementSibling.style.maxHeight = faqQuestions[0].nextElementSibling.scrollHeight + 'px';
  }
});