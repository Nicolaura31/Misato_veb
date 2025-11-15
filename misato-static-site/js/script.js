// Particle System
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.container = document.querySelector('.particles-container');
        this.init();
    }

    init() {
        this.createParticles();
        this.animate();
        window.addEventListener('resize', () => this.handleResize());
    }

    createParticles() {
        // Очищаем существующие частицы
        this.container.innerHTML = '';
        this.particles = [];
        
        const particleCount = Math.min(50, Math.floor(window.innerWidth / 20));
        
        for (let i = 0; i < particleCount; i++) {
            this.createParticle();
        }
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 1;
        const colors = ['#60519b', '#bfc0d1', '#31323e', '#8a7bc7'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}vw;
            top: ${Math.random() * 100}vh;
            opacity: ${Math.random() * 0.6 + 0.2};
        `;
        
        this.container.appendChild(particle);
        this.particles.push({
            element: particle,
            x: parseFloat(particle.style.left),
            y: parseFloat(particle.style.top),
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: size
        });
    }

    animate() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Bounce off edges
            if (particle.x <= 0 || particle.x >= 100) particle.vx *= -1;
            if (particle.y <= 0 || particle.y >= 100) particle.vy *= -1;

            particle.element.style.left = `${particle.x}vw`;
            particle.element.style.top = `${particle.y}vh`;
        });

        requestAnimationFrame(() => this.animate());
    }

    handleResize() {
        this.createParticles();
    }
}

// Navigation System
class Navigation {
    constructor() {
        this.nav = document.querySelector('.glass-nav');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        this.handleScroll();
        this.handleNavLinks();
        this.setActiveLink();
        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        if (window.scrollY > 100) {
            this.nav.style.background = 'rgba(30, 32, 44, 0.95)';
            this.nav.style.backdropFilter = 'blur(20px)';
        } else {
            this.nav.style.background = 'rgba(30, 32, 44, 0.8)';
        }
    }

    handleNavLinks() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                
                // Добавляем анимацию перехода
                document.body.style.opacity = '0';
                
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            });
        });
    }

    setActiveLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        this.navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.glass-panel, .section-title, .fact-card');
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                    this.observer.unobserve(entry.target);
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        this.elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            this.observer.observe(el);
        });
    }
}

// Interactive Elements
class InteractiveElements {
    constructor() {
        this.init();
    }

    init() {
        this.handleCtaButtons();
        this.handleCardInteractions();
        this.addEasterEggs();
    }

    handleCtaButtons() {
        const ctaButtons = document.querySelectorAll('.cta-button');
        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Анимация нажатия
                button.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 150);
                
                // Если у кнопки есть href, переходим по нему
                const href = button.closest('a')?.getAttribute('href');
                if (href) {
                    setTimeout(() => {
                        window.location.href = href;
                    }, 300);
                }
            });
            
            // Эффект при наведении
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-2px)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0)';
            });
        });
    }

    handleCardInteractions() {
        const cards = document.querySelectorAll('.character-card, .fact-card, .secret-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    addEasterEggs() {
        // Секретная комбинация клавиш
        let konamiCode = [];
        const konamiSequence = [
            'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
            'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
            'KeyB', 'KeyA'
        ];

        document.addEventListener('keydown', (e) => {
            konamiCode.push(e.code);
            if (konamiCode.length > konamiSequence.length) {
                konamiCode.shift();
            }
            
            if (konamiCode.join() === konamiSequence.join()) {
                this.activateEasterEgg();
            }
        });
    }

    activateEasterEgg() {
        // Веселая анимация для пасхального яйца
        document.body.style.animation = 'rainbow 2s linear infinite';
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
        
        console.log('🎉 Пасхальное яйцо активировано! NERV благодарит за внимание к деталям!');
    }
}

// Page Transitions
class PageTransitions {
    constructor() {
        this.init();
    }

    init() {
        this.animatePageLoad();
    }

    animatePageLoad() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    }
}

// Main Application
class MisatoWebsite {
    constructor() {
        this.init();
    }

    init() {
        // Инициализируем все системы
        this.particleSystem = new ParticleSystem();
        this.navigation = new Navigation();
        this.scrollAnimations = new ScrollAnimations();
        this.interactiveElements = new InteractiveElements();
        this.pageTransitions = new PageTransitions();
        
        // Добавляем дополнительные стили
        this.addDynamicStyles();
        
        console.log('🚀 Сайт капитана Мисато Кацураги инициализирован!');
    }

    addDynamicStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .page-transition {
                opacity: 0;
                transform: translateY(20px);
                transition: all 0.5s ease;
            }
            
            .page-transition.loaded {
                opacity: 1;
                transform: translateY(0);
            }
            
            @keyframes typewriter {
                from { width: 0; }
                to { width: 100%; }
            }
            
            .typewriter {
                overflow: hidden;
                border-right: 2px solid #60519b;
                white-space: nowrap;
                animation: typewriter 3s steps(40) 1s both;
            }
        `;
        document.head.appendChild(style);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new MisatoWebsite();
});

// Обработка ошибок
window.addEventListener('error', (e) => {
    console.error('Ошибка на сайте:', e.error);
});

// Preload critical resources
function preloadCriticalResources() {
    const criticalResources = [
        'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@300;400;500;600;700&display=swap'
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        link.as = 'style';
        document.head.appendChild(link);
    });
}

// Запускаем предзагрузку
preloadCriticalResources();