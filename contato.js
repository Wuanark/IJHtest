// Classe principal da página de contato
class ContactPage {
    constructor() {
        this.init();
    }

    init() {
        this.initMobileMenu();
        this.initHeroAnimations();
        this.initTabs();
        this.initForm();
        this.initFAQ();
        this.initScrollEffects();
        this.initSmoothScroll();
        this.initAnimations();
    }

    // Menu Mobile
    initMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const sidebar = document.getElementById('sidebar');
        const sidebarClose = document.querySelector('.sidebar-close');

        if (hamburger && sidebar) {
            hamburger.addEventListener('click', () => {
                sidebar.classList.add('show');
                document.body.style.overflow = 'hidden';
            });

            if (sidebarClose) {
                sidebarClose.addEventListener('click', () => {
                    sidebar.classList.remove('show');
                    document.body.style.overflow = '';
                });
            }

            // Fechar ao clicar em links do sidebar
            document.querySelectorAll('.sidebar-link').forEach(link => {
                link.addEventListener('click', () => {
                    sidebar.classList.remove('show');
                    document.body.style.overflow = '';
                });
            });

            // Fechar ao clicar fora do sidebar
            sidebar.addEventListener('click', (e) => {
                if (e.target === sidebar) {
                    sidebar.classList.remove('show');
                    document.body.style.overflow = '';
                }
            });
        }
    }

    // Animações do Hero
    initHeroAnimations() {
        // Animar elementos em sequência
        const elements = ['.hero-title', '.hero-subtitle', '.hero-features', '.hero-actions'];
        
        elements.forEach((selector, index) => {
            const element = document.querySelector(selector);
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    element.style.transition = 'all 0.8s ease';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 300 + 500);
            }
        });

        // Efeito de digitação no subtítulo
        this.initTypingEffect();
    }

    // Efeito de digitação
    initTypingEffect() {
        const subtitle = document.querySelector('.hero-subtitle');
        if (subtitle) {
            const text = subtitle.textContent;
            subtitle.textContent = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    subtitle.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 30);
                }
            };
            
            // Iniciar após animações iniciais
            setTimeout(typeWriter, 1500);
        }
    }

    // Sistema de Abas
    initTabs() {
        const tabButtons = document.querySelectorAll('.control-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.getAttribute('data-tab');
                
                // Remover active de todos
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Adicionar active ao clicado
                button.classList.add('active');
                document.getElementById(`${tabId}-tab-content`).classList.add('active');
            });
        });
    }

    // Formulário
    initForm() {
        const form = document.getElementById('contactForm');
        const modal = document.getElementById('confirmationModal');
        const modalClose = document.getElementById('modalClose');

        if (form && modal) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Validar formulário
                if (this.validateForm(form)) {
                    this.submitForm(form, modal);
                }
            });

            if (modalClose) {
                modalClose.addEventListener('click', () => {
                    modal.classList.remove('active');
                });
            }

            // Fechar modal ao clicar fora
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });

            // Efeitos nos campos do formulário
            this.initFormEffects();
        }
    }

    // Validação do formulário
    validateForm(form) {
        let isValid = true;
        const fields = form.querySelectorAll('input, select, textarea');
        
        fields.forEach(field => {
            if (field.hasAttribute('required') && !field.value.trim()) {
                this.showFieldError(field, 'Este campo é obrigatório');
                isValid = false;
            } else if (field.type === 'email' && field.value.trim()) {
                if (!this.isValidEmail(field.value)) {
                    this.showFieldError(field, 'Email inválido');
                    isValid = false;
                }
            } else {
                this.clearFieldError(field);
            }
        });
        
        return isValid;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showFieldError(field, message) {
        this.clearFieldError(field);
        field.style.borderColor = '#ff4444';
        
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #ff4444;
            font-size: 0.8rem;
            margin-top: 5px;
        `;
        
        field.parentNode.appendChild(errorElement);
    }

    clearFieldError(field) {
        field.style.borderColor = '';
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    // Envio do formulário
    submitForm(form, modal) {
        const submitBtn = form.querySelector('.submit-btn-3d');
        const originalText = submitBtn.querySelector('span').textContent;
        
        // Mostrar loading
        submitBtn.querySelector('span').textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        // Simular envio (substituir por AJAX real)
        setTimeout(() => {
            modal.classList.add('active');
            form.reset();
            
            // Restaurar botão
            submitBtn.querySelector('span').textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    // Efeitos nos campos do formulário
    initFormEffects() {
        const fields = document.querySelectorAll('.form-group-3d input, .form-group-3d select, .form-group-3d textarea');
        
        fields.forEach(field => {
            field.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            field.addEventListener('blur', function() {
                if (!this.value) {
                    this.parentElement.classList.remove('focused');
                }
            });
            
            // Preencher automaticamente label quando houver valor
            if (field.value) {
                field.parentElement.classList.add('focused');
            }
        });
    }

    // FAQ Accordion
    initFAQ() {
        const accordionItems = document.querySelectorAll('.accordion-item');
        
        accordionItems.forEach(item => {
            const header = item.querySelector('.accordion-header');
            
            header.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Fechar todos os itens
                accordionItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });
                
                // Abrir o item clicado se não estava ativo
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    // Efeitos de Scroll
    initScrollEffects() {
        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (header) {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
        });

        // Animação ao scroll com Intersection Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observar elementos para animação
        document.querySelectorAll('.hologram-card, .team-member-3d, .accordion-item, .feature').forEach(el => {
            el.classList.add('animate-on-scroll');
            observer.observe(el);
        });
    }

    // Scroll Suave
    initSmoothScroll() {
        // Scroll para seções internas
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href !== '#' && href.startsWith('#') && !href.includes('tab')) {
                    e.preventDefault();
                    this.scrollToSection(href);
                }
            });
        });

        // Scroll indicator
        const scrollIndicator = document.querySelector('.hero-scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                this.scrollToSection('.hologram-section');
            });
        }
    }

    scrollToSection(selector) {
        const target = document.querySelector(selector);
        if (target) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    // Animações gerais
    initAnimations() {
        // Adicionar classes de animação CSS
        const style = document.createElement('style');
        style.textContent = `
            .animate-on-scroll {
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.6s ease;
            }
            
            .animate-on-scroll.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .hologram-card.animate-in {
                transition-delay: calc(var(--index, 0) * 0.1s);
            }
            
            .field-error {
                color: #ff4444;
                font-size: 0.8rem;
                margin-top: 5px;
                animation: shake 0.5s ease;
            }
            
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
        `;
        document.head.appendChild(style);

        // Adicionar índice para animação em sequência
        document.querySelectorAll('.hologram-card').forEach((card, index) => {
            card.style.setProperty('--index', index);
        });
    }
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new ContactPage();
});

// Adicionar efeitos de hover nos cards
document.addEventListener('DOMContentLoaded', () => {
    // Efeito de tilt nos cards
    const cards = document.querySelectorAll('.hologram-card, .team-member-3d');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = (x - centerX) / 25;
            const rotateX = (centerY - y) / 25;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });

    // Adicionar este JavaScript para controlar o sidebar
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const sidebar = document.querySelector('.sidebar');
    const sidebarOverlay = document.querySelector('.sidebar-overlay');
    const closeBtn = document.querySelector('.sidebar-close');
    
    function openSidebar() {
        hamburger.classList.add('active');
        sidebar.classList.add('show');
        sidebarOverlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    function closeSidebar() {
        hamburger.classList.remove('active');
        sidebar.classList.remove('show');
        sidebarOverlay.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
    
    hamburger.addEventListener('click', openSidebar);
    closeBtn.addEventListener('click', closeSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);
    
    // Fechar sidebar ao clicar em um link
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', closeSidebar);
    });
});
});