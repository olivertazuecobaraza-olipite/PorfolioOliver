// ====================================
// Variables globales
// ====================================
const header = document.getElementById('header');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav__link');
const scrollTopBtn = document.getElementById('scrollTop');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');

// ====================================
// Header - Cambio de estilo al hacer scroll
// ====================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Mostrar/ocultar botón scroll to top
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

// ====================================
// Navegación móvil
// ====================================
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
    navToggle.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
        navToggle.classList.remove('active');
    });
});

// Cerrar menú al hacer click fuera de él
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('show');
        navToggle.classList.remove('active');
    }
});

// ====================================
// Navegación suave con desplazamiento
// ====================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ====================================
// Resaltar enlace activo en navegación
// ====================================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ====================================
// Botón Scroll to Top
// ====================================
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ====================================
// Toggle tema claro/oscuro
// ====================================
// Verificar preferencia guardada
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.body.classList.toggle('light-theme', currentTheme === 'light');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    // Guardar preferencia
    const theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
    
    // Animar el icono
    const icon = themeToggle.querySelector('.theme-icon');
    icon.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        icon.style.transform = 'rotate(0deg)';
    }, 300);
});

// ====================================
// Animaciones al hacer scroll
// ====================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animar barras de progreso si son habilidades
            if (entry.target.classList.contains('skill-bar')) {
                animateSkillBar(entry.target);
            }
        }
    });
}, observerOptions);

// Observar elementos para animación fade-in
const animatedElements = document.querySelectorAll(
    '.about__content, .project-card, .skills__category, .contact__content, .section-header'
);

animatedElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ====================================
// Animar iconos de habilidades al scroll
// ====================================
const skillIcons = document.querySelectorAll('.skill-icon');

skillIcons.forEach((icon, index) => {
    icon.style.opacity = '0';
    icon.style.transform = 'translateY(30px)';
    
    observer.observe(icon);
    
    // Añadir animación escalonada
    icon.addEventListener('animationend', () => {
        icon.style.opacity = '1';
        icon.style.transform = 'translateY(0)';
    });
});

// Observador específico para iconos con delay escalonado
const iconObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50); // Delay escalonado de 50ms entre cada icono
        }
    });
}, observerOptions);

skillIcons.forEach(icon => {
    iconObserver.observe(icon);
});

// ====================================
// Validación del formulario de contacto
// ====================================
if (contactForm) {
    // Referencias a campos y mensajes de error
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    
    const formSuccess = document.getElementById('formSuccess');
    
    // Validación en tiempo real
    nameInput.addEventListener('blur', () => validateName());
    emailInput.addEventListener('blur', () => validateEmail());
    messageInput.addEventListener('blur', () => validateMessage());
    
    // Función para validar nombre
    function validateName() {
        const name = nameInput.value.trim();
        
        if (name === '') {
            showError(nameError, 'El nombre es requerido');
            return false;
        } else if (name.length < 2) {
            showError(nameError, 'El nombre debe tener al menos 2 caracteres');
            return false;
        } else {
            hideError(nameError);
            return true;
        }
    }
    
    // Función para validar email
    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email === '') {
            showError(emailError, 'El email es requerido');
            return false;
        } else if (!emailRegex.test(email)) {
            showError(emailError, 'Por favor, ingresa un email válido');
            return false;
        } else {
            hideError(emailError);
            return true;
        }
    }
    
    // Función para validar mensaje
    function validateMessage() {
        const message = messageInput.value.trim();
        
        if (message === '') {
            showError(messageError, 'El mensaje es requerido');
            return false;
        } else if (message.length < 10) {
            showError(messageError, 'El mensaje debe tener al menos 10 caracteres');
            return false;
        } else {
            hideError(messageError);
            return true;
        }
    }
    
    // Mostrar error
    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    // Ocultar error
    function hideError(errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
    
    // Envío del formulario
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validar todos los campos
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        // Si todos los campos son válidos
        if (isNameValid && isEmailValid && isMessageValid) {
            // Aquí normalmente enviarías los datos a un servidor
            // Por ahora, solo mostramos mensaje de éxito
            
            // Mostrar mensaje de éxito
            formSuccess.classList.add('show');
            
            // Limpiar formulario
            contactForm.reset();
            
            // Ocultar mensaje después de 5 segundos
            setTimeout(() => {
                formSuccess.classList.remove('show');
            }, 5000);
            
            // En producción, aquí enviarías los datos:
            /*
            const formData = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                message: messageInput.value.trim()
            };
            
            fetch('/tu-endpoint-de-api', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                console.log('Éxito:', data);
                formSuccess.classList.add('show');
                contactForm.reset();
            })
            .catch(error => {
                console.error('Error:', error);
            });
            */
        }
    });
}

// ====================================
// Efecto parallax en hero (opcional)
// ====================================
const heroSection = document.querySelector('.hero');
const decorationBoxes = document.querySelectorAll('.decoration-box');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    
    if (heroSection && decorationBoxes.length > 0) {
        decorationBoxes.forEach((box, index) => {
            const speed = 0.3 + (index * 0.1);
            box.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
});

// ====================================
// Tooltips para proyectos (hover)
// ====================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const tags = card.querySelectorAll('.tag');
    
    tags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// ====================================
// Contador de caracteres para textarea (opcional)
// ====================================
const messageTextarea = document.getElementById('message');
if (messageTextarea) {
    // Podrías añadir un contador de caracteres aquí si lo deseas
    const maxLength = 500;
    
    messageTextarea.addEventListener('input', function() {
        const currentLength = this.value.length;
        
        // Puedes mostrar un contador si añades un elemento HTML
        // Por ejemplo: <span id="charCount">0/500</span>
        const charCounter = document.getElementById('charCount');
        if (charCounter) {
            charCounter.textContent = `${currentLength}/${maxLength}`;
        }
    });
}

// ====================================
// Preloader (opcional)
// ====================================
window.addEventListener('load', () => {
    // Si tienes un preloader, aquí lo ocultarías
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
    
    // Animar elementos del hero
    const heroElements = document.querySelectorAll('.hero__label, .hero__title, .hero__tagline, .hero__buttons');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// ====================================
// Animación suave para enlaces externos
// ====================================
const externalLinks = document.querySelectorAll('a[target="_blank"]');

externalLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Añadir efecto visual al hacer click
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});

// ====================================
// Cursor personalizado (opcional y avanzado)
// ====================================
/*
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Agregar estilos para el cursor en CSS:
// .custom-cursor {
//     width: 20px;
//     height: 20px;
//     border: 2px solid var(--color-primary);
//     border-radius: 50%;
//     position: fixed;
//     pointer-events: none;
//     z-index: 9999;
//     transition: transform 0.2s ease;
// }
*/

// ====================================
// Detectar dispositivos táctiles
// ====================================
function isTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
}

if (isTouchDevice()) {
    document.body.classList.add('touch-device');
}

// ====================================
// Easter egg: Konami Code (opcional)
// ====================================
/*
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 
                        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiPattern.length);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        // ¡Easter egg activado!
        document.body.style.animation = 'rainbow 2s infinite';
        console.log('🎉 ¡Código Konami activado!');
    }
});
*/

// ====================================
// Console log personalizado
// ====================================
console.log('%c¡Hola, desarrollador curioso! 👋', 
    'color: #3b82f6; font-size: 20px; font-weight: bold;');
console.log('%c¿Te gusta el código? Revísalo en GitHub 🚀', 
    'color: #06b6d4; font-size: 14px;');
console.log('%cSi encuentras algún bug, por favor avísame 🐛', 
    'color: #a1a1aa; font-size: 12px;');
