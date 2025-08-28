document.addEventListener('DOMContentLoaded', function() {
    // Inicializar el mapa de geolocalización en vivo
    initLiveMap();
    
    // Inicializar mapas en miniatura
    initMapThumbnails();
    
    // Inicializar temporizador de tiempo transcurrido
    initElapsedTimeCounter();
    
    // Funcionalidad para el modal de solicitud de foto
    const requestPhotoBtn = document.getElementById('request-photo-btn');
    const photoRequestModal = document.getElementById('photo-request-modal');
    const photoRequestForm = document.getElementById('photo-request-form');
    const sendPhotoRequestBtn = document.getElementById('send-photo-request-btn');
    
    // Funcionalidad para el modal de chat
    const contactCaregiverBtn = document.getElementById('contact-caregiver-btn');
    const chatModal = document.getElementById('chat-modal');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.querySelector('.send-btn');
    
    // Funcionalidad para el modal de visualización de medios
    const mediaViewerModal = document.getElementById('media-viewer-modal');
    const mediaMainImage = document.getElementById('media-main-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevArrow = document.querySelector('.nav-arrow.prev');
    const nextArrow = document.querySelector('.nav-arrow.next');
    
    // Funcionalidad para cerrar modales
    const modalCloses = document.querySelectorAll('.modal-close');
    const modalCancels = document.querySelectorAll('.modal-cancel');
    
    // Abrir modal de solicitud de foto
    if (requestPhotoBtn) {
        requestPhotoBtn.addEventListener('click', function() {
            if (photoRequestModal) {
                photoRequestModal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        });
    }
    
    // Abrir modal de chat
    if (contactCaregiverBtn) {
        contactCaregiverBtn.addEventListener('click', function() {
            if (chatModal) {
                chatModal.classList.add('show');
                document.body.style.overflow = 'hidden';
                // Hacer scroll al final del chat
                const chatMessages = document.getElementById('chat-messages');
                if (chatMessages) {
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }
                // Enfocar el input del chat
                if (chatInput) {
                    chatInput.focus();
                }
            }
        });
    }
    
    // Cerrar modales
    modalCloses.forEach(close => {
        close.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
    });
    
    modalCancels.forEach(cancel => {
        cancel.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Cerrar modales al hacer clic fuera
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.classList.remove('show');
            document.body.style.overflow = '';
        }
    });
    
    // Enviar solicitud de foto
    if (sendPhotoRequestBtn && photoRequestForm) {
        sendPhotoRequestBtn.addEventListener('click', function() {
            // Aquí se enviaría la solicitud al servidor
            // Por ahora, simulamos el envío
            
            // Cerrar modal
            if (photoRequestModal) {
                photoRequestModal.classList.remove('show');
                document.body.style.overflow = '';
            }
            
            // Mostrar notificación
            showNotification('Solicitud de foto enviada. Recibirás una notificación cuando el cuidador responda.');
            
            // Resetear formulario
            photoRequestForm.reset();
        });
    }
    
    // Enviar mensaje de chat
    if (sendBtn && chatInput) {
        // Función para enviar mensaje
        function sendMessage() {
            const message = chatInput.value.trim();
            if (message) {
                // Crear elemento de mensaje
                const chatMessages = document.getElementById('chat-messages');
                if (chatMessages) {
                    // Obtener hora actual
                    const now = new Date();
                    const hours = now.getHours().toString().padStart(2, '0');
                    const minutes = now.getMinutes().toString().padStart(2, '0');
                    const time = `${hours}:${minutes}`;
                    
                    // Crear HTML del mensaje
                    const messageHTML = `
                        <div class="chat-message sent">
                            <div class="message-content">
                                <p>${message}</p>
                            </div>
                            <div class="message-time">${time}</div>
                        </div>
                    `;
                    
                    // Añadir mensaje al chat
                    chatMessages.insertAdjacentHTML('beforeend', messageHTML);
                    
                    // Hacer scroll al final del chat
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                    
                    // Limpiar input
                    chatInput.value = '';
                    
                    // Simular respuesta del cuidador después de un tiempo
                    setTimeout(() => {
                        simulateCaregiverResponse(chatMessages);
                    }, 2000);
                }
            }
        }
        
        // Evento para enviar mensaje al hacer clic en el botón
        sendBtn.addEventListener('click', sendMessage);
        
        // Evento para enviar mensaje al presionar Enter
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    // Abrir visualizador de medios al hacer clic en imágenes
    document.querySelectorAll('.update-image, .media-thumbnail:not(.more-media)').forEach(image => {
        image.addEventListener('click', function() {
            if (mediaViewerModal && mediaMainImage) {
                // Establecer la imagen principal
                mediaMainImage.src = this.src;
                
                // Activar la miniatura correspondiente
                thumbnails.forEach(thumb => {
                    thumb.classList.remove('active');
                    if (thumb.src === this.src) {
                        thumb.classList.add('active');
                    }
                });
                
                // Mostrar modal
                mediaViewerModal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Cambiar imagen principal al hacer clic en miniaturas
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            if (mediaMainImage) {
                // Establecer la imagen principal
                mediaMainImage.src = this.src;
                
                // Activar la miniatura correspondiente
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // Navegación de miniaturas con flechas
    if (prevArrow && nextArrow) {
        prevArrow.addEventListener('click', function() {
            const activeThumb = document.querySelector('.thumbnail.active');
            if (activeThumb) {
                const prevThumb = activeThumb.previousElementSibling;
                if (prevThumb && prevThumb.classList.contains('thumbnail')) {
                    prevThumb.click();
                }
            }
        });
        
        nextArrow.addEventListener('click', function() {
            const activeThumb = document.querySelector('.thumbnail.active');
            if (activeThumb) {
                const nextThumb = activeThumb.nextElementSibling;
                if (nextThumb && nextThumb.classList.contains('thumbnail')) {
                    nextThumb.click();
                }
            }
        });
    }
    
    // Funcionalidad para los botones "Me gusta" y "Responder"
    document.querySelectorAll('.timeline-footer .btn-text').forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.innerHTML.includes('Me gusta')) {
                this.innerHTML = this.innerHTML.includes('active') ?
                    '<i class="fas fa-heart"></i> Me gusta' :
                    '<i class="fas fa-heart active" style="color: #f44336;"></i> Me gusta';
            } else if (this.dataset.action === 'reply') {
                // Abrir modal de chat
                if (chatModal) {
                    chatModal.classList.add('show');
                    document.body.style.overflow = 'hidden';
                    // Hacer scroll al final del chat
                    const chatMessages = document.getElementById('chat-messages');
                    if (chatMessages) {
                        chatMessages.scrollTop = chatMessages.scrollHeight;
                    }
                    // Enfocar el input del chat
                    if (chatInput) {
                        chatInput.focus();
                    }
                }
            }
        });
    });
    
    // Funcionalidad para los filtros de historial
    const petFilter = document.getElementById('pet-filter');
    const serviceFilter = document.getElementById('service-filter');
    
    if (petFilter && serviceFilter) {
        const filterItems = () => {
            const petValue = petFilter.value;
            const serviceValue = serviceFilter.value;
            
            // Aquí se filtrarían los elementos según los valores seleccionados
            // Por ahora, mostramos una notificación
            showNotification(`Filtrando por: ${petValue === 'all' ? 'Todas las mascotas' : petValue}, ${serviceValue === 'all' ? 'Todos los servicios' : serviceValue}`);
        };
        
        petFilter.addEventListener('change', filterItems);
        serviceFilter.addEventListener('change', filterItems);
    }
    
    // Funcionalidad para el menú de usuario en el header
    const userMenuToggle = document.querySelector('.user-menu-toggle');
    const userDropdown = document.querySelector('.user-dropdown');
    
    if (userMenuToggle && userDropdown) {
        userMenuToggle.addEventListener('click', () => {
            userDropdown.classList.toggle('show');
        });
        
        // Cerrar el menú cuando se hace clic fuera de él
        document.addEventListener('click', (event) => {
            if (!userMenuToggle.contains(event.target) && !userDropdown.contains(event.target)) {
                userDropdown.classList.remove('show');
            }
        });
    }
    
    // Funcionalidad para el menú móvil
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('show');
            mobileMenuToggle.classList.toggle('active');
        });
    }
});

// Función para inicializar el mapa de geolocalización en vivo
function initLiveMap() {
    const liveMap = document.getElementById('live-map');
    if (!liveMap) return;
    
    // En una implementación real, aquí se inicializaría un mapa con una API como Google Maps o Leaflet
    // Por ahora, simulamos un mapa con un marcador que se mueve
    
    // Crear marcador de mascota
    const petMarker = document.createElement('div');
    petMarker.className = 'pet-marker';
    petMarker.innerHTML = '<i class="fas fa-dog"></i>';
    liveMap.appendChild(petMarker);
    
    // Simular movimiento del marcador
    let posX = 50;
    let posY = 50;
    let dirX = 1;
    let dirY = 1;
    
    function movePetMarker() {
        // Cambiar dirección si llega a los bordes
        if (posX >= 90 || posX <= 10) dirX *= -1;
        if (posY >= 90 || posY <= 10) dirY *= -1;
        
        // Mover marcador
        posX += dirX * 0.5;
        posY += dirY * 0.5;
        
        petMarker.style.left = `${posX}%`;
        petMarker.style.top = `${posY}%`;
        
        // Actualizar cada 2 segundos
        setTimeout(movePetMarker, 2000);
    }
    
    movePetMarker();
    
    // Añadir estilos para el marcador
    if (!document.getElementById('map-marker-styles')) {
        const style = document.createElement('style');
        style.id = 'map-marker-styles';
        style.textContent = `
            .pet-marker {
                position: absolute;
                width: 40px;
                height: 40px;
                background-color: #4CAF50;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 1.2rem;
                box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
                transform: translate(-50%, -50%);
                transition: all 2s ease;
                z-index: 10;
            }
            
            .pet-marker::after {
                content: '';
                position: absolute;
                width: 100%;
                height: 100%;
                background-color: rgba(76, 175, 80, 0.3);
                border-radius: 50%;
                animation: pulse 2s infinite;
                z-index: -1;
            }
        `;
        document.head.appendChild(style);
    }
}

// Función para inicializar mapas en miniatura
function initMapThumbnails() {
    const mapThumbnails = document.querySelectorAll('.map-thumbnail');
    
    mapThumbnails.forEach(thumbnail => {
        // En una implementación real, aquí se inicializaría un mapa estático
        // Por ahora, simplemente aseguramos que tenga un estilo de fondo
        thumbnail.style.backgroundImage = 'url("img/map-placeholder.jpg")';
    });
}

// Función para inicializar el contador de tiempo transcurrido
function initElapsedTimeCounter() {
    const elapsedTimeElement = document.getElementById('elapsed-time');
    if (!elapsedTimeElement) return;
    
    // Obtener tiempo inicial (en una app real, vendría del servidor)
    // Por ahora, simulamos un tiempo inicial
    let seconds = 23 * 60 + 45; // 23 minutos y 45 segundos
    
    function updateElapsedTime() {
        seconds++;
        
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        const timeString = [
            hours > 0 ? hours.toString().padStart(2, '0') : '',
            minutes.toString().padStart(2, '0'),
            secs.toString().padStart(2, '0')
        ].filter(Boolean).join(':');
        
        elapsedTimeElement.textContent = timeString;
        
        // Actualizar cada segundo
        setTimeout(updateElapsedTime, 1000);
    }
    
    updateElapsedTime();
}

// Función para simular respuesta del cuidador en el chat
function simulateCaregiverResponse(chatMessages) {
    if (!chatMessages) return;
    
    // Respuestas predefinidas (en una app real, vendría del servidor)
    const responses = [
        'Claro, no hay problema.',
        'Max está muy contento en este momento.',
        'Acabamos de terminar de jugar con la pelota.',
        'Nos dirigimos ahora al área de descanso del parque.',
        'Ya le he dado agua, no te preocupes.',
        'En unos 10 minutos estaremos de vuelta.',
        'Max ha hecho nuevos amigos en el parque hoy.',
        'Te enviaré una foto en breve para que veas cómo está.',
    ];
    
    // Seleccionar respuesta aleatoria
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    // Obtener hora actual
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const time = `${hours}:${minutes}`;
    
    // Crear HTML del mensaje
    const messageHTML = `
        <div class="chat-message received">
            <div class="message-content">
                <p>${randomResponse}</p>
            </div>
            <div class="message-time">${time}</div>
        </div>
    `;
    
    // Añadir mensaje al chat
    chatMessages.insertAdjacentHTML('beforeend', messageHTML);
    
    // Hacer scroll al final del chat
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Simular envío de foto ocasionalmente
    if (Math.random() > 0.7) {
        setTimeout(() => {
            const photoMessageHTML = `
                <div class="chat-message received">
                    <div class="message-content">
                        <p>Aquí tienes una foto reciente de Max:</p>
                        <div class="message-image">
                            <img src="img/dog-park.jpg" alt="Max en el parque">
                        </div>
                    </div>
                    <div class="message-time">${hours}:${(parseInt(minutes) + 1).toString().padStart(2, '0')}</div>
                </div>
            `;
            
            chatMessages.insertAdjacentHTML('beforeend', photoMessageHTML);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1500);
    }
}

// Función para mostrar notificaciones
function showNotification(message) {
    // Eliminar notificaciones existentes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Añadir al DOM
    document.body.appendChild(notification);
    
    // Eliminar después de la animación
    setTimeout(() => {
        notification.remove();
    }, 3000);
}