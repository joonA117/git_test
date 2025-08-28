document.addEventListener('DOMContentLoaded', function() {
    // Inicializar variables
    const chatItems = document.querySelectorAll('.chat-item');
    const chatTabs = document.querySelectorAll('.chat-tab');
    const fileTabs = document.querySelectorAll('.file-tab');
    const fileContents = document.querySelectorAll('.file-content');
    const chatSearch = document.getElementById('chat-search');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.querySelector('.send-btn');
    const closeDetailsBtn = document.querySelector('.close-details');
    const chatDetails = document.querySelector('.chat-details');
    const viewDetailsBtn = document.querySelector('.btn-icon[title="Ver perfil"]');
    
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
    
    // Seleccionar chat
    if (chatItems) {
        chatItems.forEach(item => {
            item.addEventListener('click', function() {
                // Eliminar clase activa de todos los chats
                chatItems.forEach(chat => chat.classList.remove('active'));
                
                // Añadir clase activa al chat seleccionado
                this.classList.add('active');
                
                // Eliminar contador de mensajes no leídos
                const unreadCount = this.querySelector('.unread-count');
                if (unreadCount) {
                    unreadCount.remove();
                }
                
                // En una aplicación real, aquí se cargarían los mensajes del chat seleccionado
                // Por ahora, simulamos un cambio en la interfaz
                const chatId = this.dataset.chatId;
                simulateChangeChat(chatId);
            });
        });
    }
    
    // Cambiar entre pestañas de chat
    if (chatTabs) {
        chatTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Eliminar clase activa de todas las pestañas
                chatTabs.forEach(t => t.classList.remove('active'));
                
                // Añadir clase activa a la pestaña seleccionada
                this.classList.add('active');
                
                // Filtrar chats según la pestaña seleccionada
                const tabType = this.dataset.tab;
                filterChatsByTab(tabType);
            });
        });
    }
    
    // Cambiar entre pestañas de archivos
    if (fileTabs) {
        fileTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Eliminar clase activa de todas las pestañas
                fileTabs.forEach(t => t.classList.remove('active'));
                
                // Añadir clase activa a la pestaña seleccionada
                this.classList.add('active');
                
                // Mostrar contenido de la pestaña seleccionada
                const tabType = this.dataset.tab;
                fileContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === tabType + '-files') {
                        content.classList.add('active');
                    }
                });
            });
        });
    }
    
    // Buscar chats
    if (chatSearch) {
        chatSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterChatsBySearch(searchTerm);
        });
    }
    
    // Enviar mensaje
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
                                <div class="message-info">
                                    <span class="message-time">${time}</span>
                                </div>
                                <p>${message}</p>
                            </div>
                        </div>
                    `;
                    
                    // Añadir mensaje al chat
                    chatMessages.insertAdjacentHTML('beforeend', messageHTML);
                    
                    // Hacer scroll al final del chat
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                    
                    // Limpiar input
                    chatInput.value = '';
                    
                    // Simular respuesta después de un tiempo
                    setTimeout(() => {
                        simulateResponse(chatMessages);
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
    
    // Mostrar/ocultar panel de detalles
    if (closeDetailsBtn && chatDetails) {
        closeDetailsBtn.addEventListener('click', function() {
            chatDetails.style.display = 'none';
        });
    }
    
    if (viewDetailsBtn && chatDetails) {
        viewDetailsBtn.addEventListener('click', function() {
            chatDetails.style.display = 'flex';
        });
    }
    
    // Inicializar chat
    initChat();
});

// Función para inicializar el chat
function initChat() {
    // Hacer scroll al final del chat
    const chatMessages = document.getElementById('chat-messages');
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Añadir estilos dinámicos para animaciones
    addDynamicStyles();
}

// Función para simular cambio de chat
function simulateChangeChat(chatId) {
    // En una aplicación real, aquí se cargarían los mensajes del chat seleccionado desde el servidor
    // Por ahora, solo cambiamos algunos elementos de la interfaz
    
    const contactNames = {
        '1': 'Ana García',
        '2': 'Carlos Ruiz',
        '3': 'María López',
        '4': 'Dr. Martínez',
        '5': 'Laura Sánchez'
    };
    
    const contactStatus = {
        '1': 'En línea',
        '2': 'Desconectado',
        '3': 'Ausente',
        '4': 'En línea',
        '5': 'Desconectado'
    };
    
    const contactAvatar = document.querySelector('.contact-avatar');
    const contactName = document.querySelector('.contact-info h3');
    const contactStatusEl = document.querySelector('.contact-info p');
    
    if (contactAvatar && contactName && contactStatusEl) {
        contactAvatar.src = `img/caregiver-${chatId}.jpg`;
        contactName.textContent = contactNames[chatId] || 'Contacto';
        contactStatusEl.textContent = `Cuidador${chatId === '4' ? 'a' : ''} • ${contactStatus[chatId] || 'Desconocido'}`;
    }
    
    // Simular carga de mensajes
    const chatMessages = document.getElementById('chat-messages');
    if (chatMessages) {
        // Mostrar mensaje de carga
        chatMessages.innerHTML = '<div class="chat-loading">Cargando mensajes...</div>';
        
        // Simular tiempo de carga
        setTimeout(() => {
            // Generar mensajes aleatorios
            let messagesHTML = '<div class="chat-date">Hoy</div>';
            
            // Número aleatorio de mensajes entre 5 y 10
            const numMessages = Math.floor(Math.random() * 6) + 5;
            
            for (let i = 0; i < numMessages; i++) {
                const isReceived = Math.random() > 0.4;
                const time = `${Math.floor(Math.random() * 12) + 10}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`;
                
                if (isReceived) {
                    messagesHTML += `
                        <div class="chat-message received">
                            <div class="message-avatar">
                                <img src="img/caregiver-${chatId}.jpg" alt="${contactNames[chatId]}">
                            </div>
                            <div class="message-content">
                                <div class="message-info">
                                    <span class="message-sender">${contactNames[chatId]}</span>
                                    <span class="message-time">${time}</span>
                                </div>
                                <p>${getRandomMessage(chatId)}</p>
                            </div>
                        </div>
                    `;
                } else {
                    messagesHTML += `
                        <div class="chat-message sent">
                            <div class="message-content">
                                <div class="message-info">
                                    <span class="message-time">${time}</span>
                                </div>
                                <p>${getRandomUserMessage()}</p>
                            </div>
                        </div>
                    `;
                }
            }
            
            // Actualizar contenido del chat
            chatMessages.innerHTML = messagesHTML;
            
            // Hacer scroll al final del chat
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    }
    
    // Actualizar panel de detalles
    updateDetailsPanel(chatId);
}

// Función para filtrar chats por pestaña
function filterChatsByTab(tabType) {
    const chatItems = document.querySelectorAll('.chat-item');
    
    if (tabType === 'all') {
        chatItems.forEach(item => {
            item.style.display = 'flex';
        });
    } else if (tabType === 'active') {
        chatItems.forEach(item => {
            const status = item.querySelector('.status-indicator');
            if (status && status.classList.contains('online')) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    } else if (tabType === 'archived') {
        // En una aplicación real, aquí se filtrarían los chats archivados
        // Por ahora, mostramos un mensaje
        showNotification('No hay chats archivados');
        
        // Volver a la pestaña "Todos"
        const allTab = document.querySelector('.chat-tab[data-tab="all"]');
        if (allTab) {
            allTab.click();
        }
    }
}

// Función para filtrar chats por búsqueda
function filterChatsBySearch(searchTerm) {
    const chatItems = document.querySelectorAll('.chat-item');
    
    chatItems.forEach(item => {
        const name = item.querySelector('.chat-header h4').textContent.toLowerCase();
        const preview = item.querySelector('.chat-preview p').textContent.toLowerCase();
        const service = item.querySelector('.chat-service').textContent.toLowerCase();
        
        if (name.includes(searchTerm) || preview.includes(searchTerm) || service.includes(searchTerm)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// Función para simular respuesta
function simulateResponse(chatMessages) {
    if (!chatMessages) return;
    
    // Obtener contacto actual
    const contactName = document.querySelector('.contact-info h3').textContent;
    const contactAvatar = document.querySelector('.contact-avatar').src;
    
    // Obtener hora actual
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const time = `${hours}:${minutes}`;
    
    // Crear HTML del mensaje
    const messageHTML = `
        <div class="chat-message received">
            <div class="message-avatar">
                <img src="${contactAvatar}" alt="${contactName}">
            </div>
            <div class="message-content">
                <div class="message-info">
                    <span class="message-sender">${contactName}</span>
                    <span class="message-time">${time}</span>
                </div>
                <p>${getRandomMessage()}</p>
            </div>
        </div>
    `;
    
    // Añadir mensaje al chat
    chatMessages.insertAdjacentHTML('beforeend', messageHTML);
    
    // Hacer scroll al final del chat
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Simular envío de imagen ocasionalmente
    if (Math.random() > 0.7) {
        setTimeout(() => {
            const imageMessageHTML = `
                <div class="chat-message received">
                    <div class="message-avatar">
                        <img src="${contactAvatar}" alt="${contactName}">
                    </div>
                    <div class="message-content">
                        <div class="message-info">
                            <span class="message-sender">${contactName}</span>
                            <span class="message-time">${hours}:${(parseInt(minutes) + 1).toString().padStart(2, '0')}</span>
                        </div>
                        <div class="message-image">
                            <img src="img/dog-park.jpg" alt="Mascota en el parque">
                        </div>
                    </div>
                </div>
            `;
            
            chatMessages.insertAdjacentHTML('beforeend', imageMessageHTML);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1500);
    }
}

// Función para actualizar panel de detalles
function updateDetailsPanel(chatId) {
    // En una aplicación real, aquí se cargarían los detalles del chat seleccionado desde el servidor
    // Por ahora, solo cambiamos algunos elementos de la interfaz
    
    const petNames = {
        '1': 'Max',
        '2': 'Luna',
        '3': 'Rocky',
        '4': 'Max',
        '5': 'Luna'
    };
    
    const serviceTypes = {
        '1': 'Paseo',
        '2': 'Guardería',
        '3': 'Visita',
        '4': 'Consulta',
        '5': 'Paseo'
    };
    
    const serviceIcons = {
        'Paseo': 'fa-walking',
        'Guardería': 'fa-home',
        'Visita': 'fa-door-open',
        'Consulta': 'fa-stethoscope'
    };
    
    // Actualizar tarjeta de servicio
    const servicePet = document.querySelector('.service-pet span');
    const serviceType = document.querySelector('.service-type span');
    const serviceTypeIcon = document.querySelector('.service-type i');
    
    if (servicePet && serviceType && serviceTypeIcon) {
        servicePet.textContent = petNames[chatId] || 'Mascota';
        serviceType.textContent = serviceTypes[chatId] || 'Servicio';
        serviceTypeIcon.className = `fas ${serviceIcons[serviceTypes[chatId]] || 'fa-paw'}`;
    }
    
    // Actualizar perfil del cuidador
    const caregiverAvatar = document.querySelector('.caregiver-avatar');
    const caregiverName = document.querySelector('.caregiver-info h5');
    
    if (caregiverAvatar && caregiverName) {
        caregiverAvatar.src = `img/caregiver-${chatId}.jpg`;
        caregiverName.textContent = document.querySelector('.contact-info h3').textContent;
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

// Función para añadir estilos dinámicos
function addDynamicStyles() {
    if (!document.getElementById('chat-dynamic-styles')) {
        const style = document.createElement('style');
        style.id = 'chat-dynamic-styles';
        style.textContent = `
            .chat-loading {
                text-align: center;
                padding: 20px;
                color: #888;
            }
            
            .notification {
                position: fixed;
                bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
                background-color: #4CAF50;
                color: white;
                padding: 12px 24px;
                border-radius: 4px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
                z-index: 1000;
                animation: fadeInOut 3s ease;
            }
            
            @keyframes fadeInOut {
                0% { opacity: 0; transform: translate(-50%, 20px); }
                10% { opacity: 1; transform: translate(-50%, 0); }
                90% { opacity: 1; transform: translate(-50%, 0); }
                100% { opacity: 0; transform: translate(-50%, -20px); }
            }
            
            .chat-message {
                animation: fadeIn 0.3s ease;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Función para obtener mensaje aleatorio del cuidador
function getRandomMessage(chatId) {
    const messages = [
        'Claro, no hay problema.',
        'Tu mascota está muy contenta en este momento.',
        'Acabamos de terminar de jugar en el parque.',
        'Nos dirigimos ahora al área de descanso.',
        'Ya le he dado agua, no te preocupes.',
        'En unos 10 minutos estaremos de vuelta.',
        'Ha hecho nuevos amigos hoy.',
        'Te enviaré una foto en breve para que veas cómo está.',
        'Todo va muy bien con el paseo.',
        'Se está portando genial hoy.',
        'Acaba de comer su merienda.',
        'Está descansando un poco después de jugar.',
        'Hemos dado un paseo más largo de lo habitual.',
        'Se está divirtiendo mucho con los juguetes.',
        'Está muy tranquilo y relajado.',
    ];
    
    // Mensajes específicos según el tipo de cuidador
    if (chatId === '4') { // Veterinario
        return [
            'Los resultados de las pruebas son normales.',
            'Recuerda darle la medicación dos veces al día.',
            'La herida está cicatrizando correctamente.',
            'Deberías traerlo para una revisión en dos semanas.',
            'Su peso está dentro del rango saludable.',
            'Las vacunas están al día.',
            'Te enviaré el informe completo por correo.',
            'La analítica muestra valores normales.',
            'Recuerda mantener la dieta especial por una semana más.',
        ][Math.floor(Math.random() * 9)];
    }
    
    return messages[Math.floor(Math.random() * messages.length)];
}

// Función para obtener mensaje aleatorio del usuario
function getRandomUserMessage() {
    const messages = [
        '¿Cómo está mi mascota?',
        'Gracias por la actualización.',
        'Perfecto, muchas gracias.',
        '¿Necesitas algo más?',
        'Envíame una foto cuando puedas.',
        '¿A qué hora terminarás?',
        'Recuerda darle su medicamento.',
        'Asegúrate de que beba suficiente agua.',
        '¿Ha comido bien?',
        'Avísame cuando estén de regreso.',
        '¿Se está portando bien?',
        'Gracias por cuidarla tan bien.',
        '¿Ha hecho sus necesidades?',
        'Cualquier problema, llámame.',
        '¿Está jugando con otros perros?',
    ];
    
    return messages[Math.floor(Math.random() * messages.length)];
}