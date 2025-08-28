document.addEventListener('DOMContentLoaded', function() {
    // Inicializar menús y navegación
    initMenus();
    
    // Inicializar funcionalidades de mensajes
    initMessagesUI();
    initChatFunctionality();
    initModals();
});

/**
 * Inicializa los menús de usuario y móvil
 */
function initMenus() {
    // Menú de usuario
    const userMenuToggle = document.querySelector('.user-menu-toggle');
    const userMenu = document.querySelector('.user-menu');
    
    if (userMenuToggle && userMenu) {
        userMenuToggle.addEventListener('click', function() {
            userMenu.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.user-menu') && !event.target.closest('.user-menu-toggle')) {
                userMenu.classList.remove('active');
            }
        });
    }
    
    // Menú móvil
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }
}

/**
 * Inicializa la interfaz de usuario de mensajes
 */
function initMessagesUI() {
    // Filtro de contactos
    const contactsFilter = document.getElementById('contacts-filter');
    if (contactsFilter) {
        contactsFilter.addEventListener('change', function() {
            filterContacts(this.value);
        });
    }
    
    // Búsqueda de mensajes
    const searchInput = document.getElementById('search-messages');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchMessages(this.value);
        });
    }
    
    // Selección de contacto
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            selectContact(this);
        });
    });
    
    // Botones de información
    const infoButtons = document.querySelectorAll('.chat-actions .btn-icon[title="Información"]');
    infoButtons.forEach(button => {
        button.addEventListener('click', function() {
            showContactInfo();
        });
    });
}

/**
 * Inicializa la funcionalidad del chat
 */
function initChatFunctionality() {
    const messageInput = document.getElementById('message-input');
    const sendButton = document.querySelector('.send-message');
    
    // Enviar mensaje al hacer clic en el botón
    if (sendButton && messageInput) {
        sendButton.addEventListener('click', function() {
            sendMessage();
        });
    }
    
    // Enviar mensaje al presionar Enter
    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        });
    }
}

/**
 * Inicializa los modales
 */
function initModals() {
    const newMessageBtn = document.getElementById('new-message-btn');
    const newMessageModal = document.getElementById('new-message-modal');
    const contactInfoModal = document.getElementById('contact-info-modal');
    const overlay = document.getElementById('overlay');
    const closeButtons = document.querySelectorAll('.close-modal');
    
    // Abrir modal de nuevo mensaje
    if (newMessageBtn && newMessageModal && overlay) {
        newMessageBtn.addEventListener('click', function() {
            newMessageModal.classList.add('active');
            overlay.classList.add('active');
        });
    }
    
    // Cerrar modales
    if (closeButtons.length > 0) {
        closeButtons.forEach(button => {
            button.addEventListener('click', function() {
                if (newMessageModal) newMessageModal.classList.remove('active');
                if (contactInfoModal) contactInfoModal.classList.remove('active');
                if (overlay) overlay.classList.remove('active');
            });
        });
    }
    
    // Cerrar modales al hacer clic en el overlay
    if (overlay) {
        overlay.addEventListener('click', function() {
            if (newMessageModal) newMessageModal.classList.remove('active');
            if (contactInfoModal) contactInfoModal.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
    
    // Enviar nuevo mensaje desde el formulario
    const newMessageForm = document.getElementById('new-message-form');
    if (newMessageForm) {
        newMessageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            sendNewMessage();
            if (newMessageModal) newMessageModal.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
        });
    }
}

/**
 * Filtra los contactos según el criterio seleccionado
 * @param {string} filter - Criterio de filtrado
 */
function filterContacts(filter) {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        // Aquí se implementaría la lógica real de filtrado
        // Por ahora, solo simulamos el filtrado
        if (filter === 'all') {
            item.style.display = 'flex';
        } else if (filter === 'unread') {
            const hasUnread = item.querySelector('.unread-count');
            item.style.display = hasUnread ? 'flex' : 'none';
        } else if (filter === 'cuidadores' || filter === 'clientes') {
            // Simulación: mostrar algunos contactos según el filtro
            const contactId = parseInt(item.dataset.contact);
            if (filter === 'cuidadores' && contactId % 2 === 0) {
                item.style.display = 'flex';
            } else if (filter === 'clientes' && contactId % 2 !== 0) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        }
    });
    
    showNotification(`Filtro aplicado: ${getFilterName(filter)}`, 'info');
}

/**
 * Obtiene el nombre del filtro para mostrar en notificaciones
 * @param {string} filter - Código del filtro
 * @returns {string} - Nombre del filtro
 */
function getFilterName(filter) {
    switch (filter) {
        case 'all': return 'Todos';
        case 'unread': return 'No leídos';
        case 'cuidadores': return 'Cuidadores';
        case 'clientes': return 'Clientes';
        default: return filter;
    }
}

/**
 * Busca mensajes que coincidan con el texto de búsqueda
 * @param {string} searchText - Texto a buscar
 */
function searchMessages(searchText) {
    if (!searchText) {
        // Si no hay texto, mostrar todos los contactos
        const contactItems = document.querySelectorAll('.contact-item');
        contactItems.forEach(item => {
            item.style.display = 'flex';
        });
        return;
    }
    
    // Convertir a minúsculas para búsqueda no sensible a mayúsculas
    searchText = searchText.toLowerCase();
    
    const contactItems = document.querySelectorAll('.contact-item');
    let matchCount = 0;
    
    contactItems.forEach(item => {
        const contactName = item.querySelector('h4').textContent.toLowerCase();
        const lastMessage = item.querySelector('.last-message').textContent.toLowerCase();
        
        if (contactName.includes(searchText) || lastMessage.includes(searchText)) {
            item.style.display = 'flex';
            matchCount++;
        } else {
            item.style.display = 'none';
        }
    });
    
    if (matchCount === 0 && searchText.length > 2) {
        showNotification('No se encontraron resultados para tu búsqueda', 'info');
    }
}

/**
 * Selecciona un contacto y muestra su conversación
 * @param {HTMLElement} contactItem - Elemento del contacto seleccionado
 */
function selectContact(contactItem) {
    // Quitar clase activa de todos los contactos
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Añadir clase activa al contacto seleccionado
    contactItem.classList.add('active');
    
    // Eliminar indicador de mensajes no leídos
    const unreadCount = contactItem.querySelector('.unread-count');
    if (unreadCount) {
        unreadCount.remove();
    }
    
    // Actualizar la información del chat
    const contactName = contactItem.querySelector('h4').textContent;
    const contactAvatar = contactItem.querySelector('img').src;
    const statusClass = contactItem.querySelector('.status-indicator').className;
    
    // Actualizar cabecera del chat
    const chatHeader = document.querySelector('.chat-header');
    if (chatHeader) {
        const headerAvatar = chatHeader.querySelector('.chat-avatar');
        const headerName = chatHeader.querySelector('h3');
        const headerStatus = chatHeader.querySelector('.chat-status .status-indicator');
        const statusText = chatHeader.querySelector('.chat-status');
        
        if (headerAvatar) headerAvatar.src = contactAvatar;
        if (headerName) headerName.textContent = contactName;
        if (headerStatus) headerStatus.className = statusClass;
        if (statusText) {
            if (statusClass.includes('online')) {
                statusText.innerHTML = `<span class="${statusClass}"></span> En línea`;
            } else if (statusClass.includes('away')) {
                statusText.innerHTML = `<span class="${statusClass}"></span> Ausente`;
            } else {
                statusText.innerHTML = `<span class="${statusClass}"></span> Desconectado`;
            }
        }
    }
    
    // Aquí se cargarían los mensajes de la conversación
    // Por ahora, simulamos la carga con un mensaje de notificación
    showNotification(`Conversación con ${contactName} cargada`, 'success');
    
    // Simular carga de mensajes
    loadMessages(contactItem.dataset.contact);
}

/**
 * Carga los mensajes de una conversación
 * @param {string} contactId - ID del contacto
 */
function loadMessages(contactId) {
    // En una aplicación real, aquí se cargarían los mensajes desde una API o base de datos
    // Por ahora, solo simulamos la carga con un efecto de carga
    
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    // Mostrar indicador de carga
    chatMessages.innerHTML = '<div class="loading-messages">Cargando mensajes...</div>';
    
    // Simular tiempo de carga
    setTimeout(() => {
        // Para la demostración, usamos los mensajes existentes en el HTML
        // En una aplicación real, se cargarían dinámicamente según el contacto
        if (contactId === '1') {
            // Restaurar los mensajes originales para el contacto 1
            chatMessages.innerHTML = `
                <div class="message-date">Hoy</div>
                
                <div class="message received">
                    <div class="message-avatar">
                        <img src="img/cuidador1.jpg" alt="Carlos Rodríguez">
                    </div>
                    <div class="message-content">
                        <div class="message-bubble">
                            <p>Hola María, ¿cómo estás? Quería confirmar la reserva para cuidar a Max este fin de semana.</p>
                        </div>
                        <span class="message-time">09:15</span>
                    </div>
                </div>

                <div class="message sent">
                    <div class="message-content">
                        <div class="message-bubble">
                            <p>¡Hola Carlos! Todo bien, gracias. Sí, la reserva sigue en pie para el sábado y domingo.</p>
                        </div>
                        <span class="message-time">09:20</span>
                    </div>
                </div>

                <div class="message received">
                    <div class="message-avatar">
                        <img src="img/cuidador1.jpg" alt="Carlos Rodríguez">
                    </div>
                    <div class="message-content">
                        <div class="message-bubble">
                            <p>Perfecto. ¿Max sigue con su dieta especial? Para tener todo preparado.</p>
                        </div>
                        <span class="message-time">09:25</span>
                    </div>
                </div>

                <div class="message sent">
                    <div class="message-content">
                        <div class="message-bubble">
                            <p>Sí, sigue con la misma dieta. Te llevaré su comida cuando te lo deje.</p>
                        </div>
                        <span class="message-time">09:30</span>
                    </div>
                </div>

                <div class="message received">
                    <div class="message-avatar">
                        <img src="img/cuidador1.jpg" alt="Carlos Rodríguez">
                    </div>
                    <div class="message-content">
                        <div class="message-bubble">
                            <p>¿A qué hora puedo pasar a recoger a Max?</p>
                        </div>
                        <span class="message-time">10:30</span>
                    </div>
                </div>
            `;
        } else {
            // Para otros contactos, mostrar mensajes genéricos
            chatMessages.innerHTML = `
                <div class="message-date">Hoy</div>
                
                <div class="message received">
                    <div class="message-avatar">
                        <img src="img/cuidador${contactId}.jpg" alt="Cuidador ${contactId}">
                    </div>
                    <div class="message-content">
                        <div class="message-bubble">
                            <p>Hola María, ¿cómo estás hoy?</p>
                        </div>
                        <span class="message-time">11:20</span>
                    </div>
                </div>

                <div class="message sent">
                    <div class="message-content">
                        <div class="message-bubble">
                            <p>¡Hola! Todo bien, gracias por preguntar.</p>
                        </div>
                        <span class="message-time">11:25</span>
                    </div>
                </div>
            `;
        }
        
        // Hacer scroll hasta el final de los mensajes
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

/**
 * Envía un mensaje en la conversación actual
 */
function sendMessage() {
    const messageInput = document.getElementById('message-input');
    const chatMessages = document.getElementById('chat-messages');
    
    if (!messageInput || !chatMessages || !messageInput.value.trim()) return;
    
    const messageText = messageInput.value.trim();
    const currentTime = getCurrentTime();
    
    // Crear elemento de mensaje
    const messageElement = document.createElement('div');
    messageElement.className = 'message sent';
    messageElement.innerHTML = `
        <div class="message-content">
            <div class="message-bubble">
                <p>${messageText}</p>
            </div>
            <span class="message-time">${currentTime}</span>
        </div>
    `;
    
    // Añadir mensaje al chat
    chatMessages.appendChild(messageElement);
    
    // Limpiar input
    messageInput.value = '';
    
    // Hacer scroll hasta el final de los mensajes
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Simular respuesta automática después de un tiempo
    setTimeout(() => {
        simulateResponse();
    }, 1000 + Math.random() * 2000); // Entre 1 y 3 segundos
}

/**
 * Simula una respuesta automática
 */
function simulateResponse() {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    const currentTime = getCurrentTime();
    const activeContact = document.querySelector('.contact-item.active');
    if (!activeContact) return;
    
    const contactName = activeContact.querySelector('h4').textContent;
    const contactAvatar = activeContact.querySelector('img').src;
    
    // Respuestas predefinidas
    const responses = [
        'Perfecto, gracias por la información.',
        '¿A qué hora te viene bien?',
        'Entendido, lo tendré en cuenta.',
        'Claro, no hay problema.',
        '¿Necesitas algo más?',
        'Te enviaré los detalles más tarde.',
        'Me parece bien, hablamos luego.',
        '¿Qué tal está tu mascota hoy?'
    ];
    
    // Seleccionar respuesta aleatoria
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    // Crear elemento de respuesta
    const responseElement = document.createElement('div');
    responseElement.className = 'message received';
    responseElement.innerHTML = `
        <div class="message-avatar">
            <img src="${contactAvatar}" alt="${contactName}">
        </div>
        <div class="message-content">
            <div class="message-bubble">
                <p>${randomResponse}</p>
            </div>
            <span class="message-time">${currentTime}</span>
        </div>
    `;
    
    // Añadir respuesta al chat
    chatMessages.appendChild(responseElement);
    
    // Hacer scroll hasta el final de los mensajes
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Actualizar último mensaje en la lista de contactos
    updateLastMessage(activeContact.dataset.contact, randomResponse, currentTime);
}

/**
 * Actualiza el último mensaje mostrado en la lista de contactos
 * @param {string} contactId - ID del contacto
 * @param {string} message - Texto del mensaje
 * @param {string} time - Hora del mensaje
 */
function updateLastMessage(contactId, message, time) {
    const contactItem = document.querySelector(`.contact-item[data-contact="${contactId}"]`);
    if (!contactItem) return;
    
    const lastMessageElement = contactItem.querySelector('.last-message');
    const timeElement = contactItem.querySelector('.message-time');
    
    if (lastMessageElement) lastMessageElement.textContent = message;
    if (timeElement) timeElement.textContent = time;
}

/**
 * Envía un nuevo mensaje desde el modal
 */
function sendNewMessage() {
    const recipient = document.getElementById('recipient');
    const subject = document.getElementById('subject');
    const messageBody = document.getElementById('message-body');
    
    if (!recipient || !subject || !messageBody) return;
    if (!recipient.value || !subject.value || !messageBody.value.trim()) return;
    
    // En una aplicación real, aquí se enviaría el mensaje a través de una API
    // Por ahora, solo mostramos una notificación
    
    const recipientName = recipient.options[recipient.selectedIndex].text;
    showNotification(`Mensaje enviado a ${recipientName}`, 'success');
    
    // Limpiar formulario
    document.getElementById('new-message-form').reset();
    
    // Simular actualización de la lista de contactos
    const contactId = recipient.value;
    const contactItem = document.querySelector(`.contact-item[data-contact="${contactId}"]`);
    
    if (contactItem) {
        // Seleccionar el contacto
        selectContact(contactItem);
        
        // Simular un nuevo mensaje enviado
        const chatMessages = document.getElementById('chat-messages');
        if (chatMessages) {
            const currentTime = getCurrentTime();
            
            // Añadir mensaje enviado
            const messageElement = document.createElement('div');
            messageElement.className = 'message sent';
            messageElement.innerHTML = `
                <div class="message-content">
                    <div class="message-bubble">
                        <p>${messageBody.value}</p>
                    </div>
                    <span class="message-time">${currentTime}</span>
                </div>
            `;
            
            chatMessages.appendChild(messageElement);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }
}

/**
 * Muestra la información de contacto
 */
function showContactInfo() {
    const contactInfoModal = document.getElementById('contact-info-modal');
    const overlay = document.getElementById('overlay');
    const activeContact = document.querySelector('.contact-item.active');
    
    if (!contactInfoModal || !overlay || !activeContact) return;
    
    // Actualizar información del contacto en el modal
    const contactName = activeContact.querySelector('h4').textContent;
    const contactAvatar = activeContact.querySelector('img').src;
    
    const modalAvatar = contactInfoModal.querySelector('.large-avatar');
    const modalName = contactInfoModal.querySelector('h3');
    
    if (modalAvatar) modalAvatar.src = contactAvatar;
    if (modalName) modalName.textContent = contactName;
    
    // Mostrar modal
    contactInfoModal.classList.add('active');
    overlay.classList.add('active');
}

/**
 * Obtiene la hora actual en formato HH:MM
 * @returns {string} - Hora actual
 */
function getCurrentTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
}

/**
 * Muestra una notificación en pantalla
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de notificación (success, error, warning, info)
 */
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="notification-icon fas ${getNotificationIcon(type)}"></i>
            <p>${message}</p>
        </div>
    `;
    
    // Añadir al DOM
    document.body.appendChild(notification);
    
    // Mostrar con animación
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Ocultar después de un tiempo
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

/**
 * Obtiene el icono correspondiente al tipo de notificación
 * @param {string} type - Tipo de notificación
 * @returns {string} - Clase de icono
 */
function getNotificationIcon(type) {
    switch (type) {
        case 'success':
            return 'fa-check-circle';
        case 'error':
            return 'fa-exclamation-circle';
        case 'warning':
            return 'fa-exclamation-triangle';
        case 'info':
        default:
            return 'fa-info-circle';
    }
}