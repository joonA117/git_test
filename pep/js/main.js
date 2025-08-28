document.addEventListener('DOMContentLoaded', function() {
    // Menú móvil
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }

    // Navegación suave al hacer clic en los enlaces del menú
    const navLinks = document.querySelectorAll('.main-nav a, .footer-col a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Cerrar el menú móvil si está abierto
                    if (mainNav.classList.contains('active')) {
                        mainNav.classList.remove('active');
                        mobileMenuToggle.classList.remove('active');
                    }
                }
            }
        });
    });

    // Animación de aparición al hacer scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card, .step, .testimonial');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    };

    // Iniciar animación al cargar la página
    animateOnScroll();
    
    // Ejecutar animación al hacer scroll
    window.addEventListener('scroll', animateOnScroll);

    // Slider de testimonios
    const testimonialSlider = document.querySelector('.testimonial-slider');
    const testimonials = document.querySelectorAll('.testimonial');
    
    if (testimonialSlider && testimonials.length > 0) {
        let currentIndex = 0;
        const testimonialWidth = testimonials[0].offsetWidth + 30; // Ancho + gap
        
        // Función para avanzar al siguiente testimonio
        const nextTestimonial = () => {
            currentIndex = (currentIndex + 1) % testimonials.length;
            testimonialSlider.scrollTo({
                left: currentIndex * testimonialWidth,
                behavior: 'smooth'
            });
        };
        
        // Cambiar automáticamente cada 5 segundos
        setInterval(nextTestimonial, 5000);
    }

    // Simulación de geolocalización para demostración
    const demoMap = document.getElementById('demo-map');
    
    if (demoMap) {
        // Aquí se implementaría la integración real con un servicio de mapas
        // Esta es solo una simulación visual para la demostración
        const mapContainer = document.createElement('div');
        mapContainer.className = 'map-container';
        mapContainer.innerHTML = `
            <div class="map-placeholder">
                <i class="fas fa-map-marked-alt"></i>
                <p>Mapa de demostración</p>
            </div>
            <div class="pet-marker" id="pet-marker"></div>
        `;
        
        demoMap.appendChild(mapContainer);
        
        // Simulación de movimiento de la mascota
        const petMarker = document.getElementById('pet-marker');
        
        if (petMarker) {
            // Movimiento aleatorio del marcador para simular el seguimiento
            setInterval(() => {
                const x = Math.random() * 80 + 10; // Entre 10% y 90% del ancho
                const y = Math.random() * 80 + 10; // Entre 10% y 90% del alto
                
                petMarker.style.left = `${x}%`;
                petMarker.style.top = `${y}%`;
            }, 3000);
        }
    }

    // Añadir funcionalidad al formulario de contacto
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulación de envío del formulario
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.disabled = true;
            submitButton.textContent = 'Enviando...';
            
            // Simulación de tiempo de espera para el envío
            setTimeout(() => {
                const formMessage = document.createElement('div');
                formMessage.className = 'form-message success';
                formMessage.textContent = '¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.';
                
                contactForm.reset();
                contactForm.appendChild(formMessage);
                
                submitButton.disabled = false;
                submitButton.textContent = originalText;
                
                // Eliminar el mensaje después de 5 segundos
                setTimeout(() => {
                    formMessage.remove();
                }, 5000);
            }, 1500);
        });
    }
});

// Añadir estilos CSS dinámicos para las animaciones
const style = document.createElement('style');
style.textContent = `
    .feature-card, .step, .testimonial {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .feature-card.visible, .step.visible, .testimonial.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .map-container {
        position: relative;
        width: 100%;
        height: 300px;
        background-color: #f0f0f0;
        border-radius: 8px;
        overflow: hidden;
    }
    
    .map-placeholder {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
        color: #666;
    }
    
    .map-placeholder i {
        font-size: 3rem;
        margin-bottom: 10px;
        color: #4CAF50;
    }
    
    .pet-marker {
        position: absolute;
        width: 20px;
        height: 20px;
        background-color: #FF9800;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 0 5px rgba(255, 152, 0, 0.3);
        transition: all 1s ease;
    }
    
    .form-message {
        padding: 15px;
        margin-top: 20px;
        border-radius: 8px;
        text-align: center;
    }
    
    .form-message.success {
        background-color: rgba(76, 175, 80, 0.1);
        color: #4CAF50;
        border: 1px solid #4CAF50;
    }
    
    .form-message.error {
        background-color: rgba(244, 67, 54, 0.1);
        color: #F44336;
        border: 1px solid #F44336;
    }
    
    .main-nav.active {
        display: block;
        position: absolute;
        top: 70px;
        left: 0;
        width: 100%;
        background-color: #fff;
        padding: 20px;
        box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
    }
    
    .main-nav.active ul {
        flex-direction: column;
    }
    
    .main-nav.active li {
        margin: 10px 0;
    }
    
    .mobile-menu-toggle.active i:before {
        content: "\f00d";
    }
`;

document.head.appendChild(style);