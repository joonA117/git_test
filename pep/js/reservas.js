document.addEventListener('DOMContentLoaded', function() {
    // Funcionalidad para las pestañas
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover clase active de todos los botones y contenidos
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Añadir clase active al botón clickeado
            btn.classList.add('active');
            
            // Mostrar el contenido correspondiente
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Funcionalidad para el modal de nueva reserva
    const newReservationBtn = document.getElementById('new-reservation-btn');
    const newReservationModal = document.getElementById('new-reservation-modal');
    const modalCloses = document.querySelectorAll('.modal-close');
    const modalCancels = document.querySelectorAll('.modal-cancel');
    const newReservationForm = document.getElementById('new-reservation-form');
    
    // Función para abrir el modal de nueva reserva
    function openNewReservationModal() {
        newReservationModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    // Función para cerrar el modal de nueva reserva
    function closeNewReservationModal() {
        newReservationModal.classList.remove('show');
        document.body.style.overflow = '';
        // Resetear el formulario
        if (newReservationForm) {
            newReservationForm.reset();
        }
    }
    
    // Evento para abrir el modal de nueva reserva
    if (newReservationBtn) {
        newReservationBtn.addEventListener('click', openNewReservationModal);
    }
    
    // Eventos para cerrar los modales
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
    
    // Funcionalidad para el modal de valoración
    const ratingBtns = document.querySelectorAll('.btn-primary[data-action="rate"]');
    const ratingModal = document.getElementById('rating-modal');
    const ratingForm = document.getElementById('rating-form');
    
    // Función para abrir el modal de valoración
    function openRatingModal() {
        if (ratingModal) {
            ratingModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Asignar evento a los botones de valorar
    document.querySelectorAll('.btn-primary').forEach(btn => {
        if (btn.innerHTML.includes('Valorar')) {
            btn.addEventListener('click', openRatingModal);
        }
    });
    
    // Manejar envío del formulario de nueva reserva
    if (newReservationForm) {
        newReservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores del formulario
            const petId = document.getElementById('reservation-pet').value;
            const serviceType = document.getElementById('reservation-service').value;
            const date = document.getElementById('reservation-date').value;
            const time = document.getElementById('reservation-time').value;
            const duration = document.getElementById('reservation-duration').value;
            const location = document.getElementById('reservation-location').value;
            
            // Aquí se enviarían los datos al servidor
            // Por ahora, simulamos la creación de una nueva reserva
            
            // Cerrar modal
            closeNewReservationModal();
            
            // Mostrar notificación
            showNotification('Reserva creada correctamente. Pendiente de confirmación.');
            
            // Recargar la página para mostrar la nueva reserva (en una app real, se actualizaría dinámicamente)
            setTimeout(() => {
                // En una implementación real, aquí se actualizaría la UI sin recargar
                // window.location.reload();
                
                // Simulamos añadir la reserva a la lista de pendientes
                addNewReservation(petId, serviceType, date, time, duration, location);
            }, 1000);
        });
    }
    
    // Manejar envío del formulario de valoración
    if (ratingForm) {
        ratingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener la valoración
            const rating = document.querySelector('input[name="rating"]:checked');
            if (!rating) {
                alert('Por favor, selecciona una valoración');
                return;
            }
            
            // Cerrar modal
            ratingModal.classList.remove('show');
            document.body.style.overflow = '';
            
            // Mostrar notificación
            showNotification('¡Gracias por tu valoración!');
            
            // Resetear formulario
            ratingForm.reset();
        });
    }
    
    // Funcionalidad para los botones de las tarjetas de reserva
    const modifyBtns = document.querySelectorAll('.reservation-footer .btn-outline:first-child');
    const contactBtns = document.querySelectorAll('.reservation-footer .btn-outline:nth-child(2)');
    const cancelBtns = document.querySelectorAll('.reservation-footer .btn-danger');
    const repeatBtns = document.querySelectorAll('.reservation-footer .btn-outline:last-child');
    
    modifyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.reservation-card');
            const petName = card.querySelector('.pet-info h4').textContent;
            const serviceType = card.querySelector('.pet-info p').textContent;
            const date = card.querySelector('.date-box .day').textContent + ' ' + 
                        card.querySelector('.date-box .month').textContent;
            
            // Aquí se abriría un modal para modificar la reserva
            // Por ahora, mostramos una notificación
            showNotification(`Modificando reserva de ${petName} para ${date}`);
        });
    });
    
    contactBtns.forEach(btn => {
        if (btn.innerHTML.includes('Contactar')) {
            btn.addEventListener('click', function() {
                const card = this.closest('.reservation-card');
                const caregiverName = card.querySelector('.caregiver-info h4').textContent;
                
                // Aquí se abriría el chat con el cuidador
                // Por ahora, mostramos una notificación
                showNotification(`Abriendo chat con ${caregiverName}`);
            });
        }
    });
    
    cancelBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.reservation-card');
            const petName = card.querySelector('.pet-info h4').textContent;
            const date = card.querySelector('.date-box .day').textContent + ' ' + 
                        card.querySelector('.date-box .month').textContent;
            
            if (confirm(`¿Estás seguro de que deseas cancelar la reserva para ${petName} del ${date}?`)) {
                // Aquí se enviaría la solicitud de cancelación al servidor
                // Por ahora, simulamos la cancelación
                card.classList.add('fade-out');
                setTimeout(() => {
                    // En una implementación real, aquí se movería la reserva a la pestaña de canceladas
                    card.remove();
                    showNotification('Reserva cancelada correctamente');
                }, 300);
            }
        });
    });
    
    repeatBtns.forEach(btn => {
        if (btn.innerHTML.includes('Repetir')) {
            btn.addEventListener('click', function() {
                const card = this.closest('.reservation-card');
                const petName = card.querySelector('.pet-info h4').textContent;
                const serviceType = card.querySelector('.pet-info p').textContent;
                
                // Aquí se abriría el modal de nueva reserva con los datos prellenados
                // Por ahora, mostramos una notificación
                showNotification(`Repitiendo reserva para ${petName}: ${serviceType}`);
                openNewReservationModal();
            });
        }
    });
    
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
    
    // Funcionalidad para los filtros
    const filterForm = document.querySelector('.reservation-filters');
    const clearFilterBtn = document.querySelector('.reservation-filters .btn-text');
    
    if (filterForm && clearFilterBtn) {
        clearFilterBtn.addEventListener('click', () => {
            // Resetear todos los filtros
            const selects = filterForm.querySelectorAll('select');
            const inputs = filterForm.querySelectorAll('input');
            
            selects.forEach(select => {
                select.selectedIndex = 0;
            });
            
            inputs.forEach(input => {
                input.value = '';
            });
            
            // Aquí se recargarían las reservas sin filtros
            showNotification('Filtros limpiados');
        });
    }
    
    // Funcionalidad para calcular el precio en el formulario de nueva reserva
    const serviceSelect = document.getElementById('reservation-service');
    const durationSelect = document.getElementById('reservation-duration');
    const additionalServices = document.querySelectorAll('input[name="additional-service"]');
    
    function updatePrice() {
        if (!serviceSelect || !durationSelect) return;
        
        // Precios base por servicio (en una app real, vendrían del servidor)
        const basePrices = {
            'walk': 15,
            'daycare': 25,
            'visit': 20,
            'boarding': 35,
            'training': 30,
            'grooming': 25
        };
        
        // Multiplicadores por duración
        const durationMultipliers = {
            '30': 0.5,
            '60': 1,
            '90': 1.5,
            '120': 2,
            '180': 3,
            '240': 4,
            'day': 8
        };
        
        // Precios adicionales
        const additionalPrices = {
            'food': 5,
            'photos': 3,
            'training': 10
        };
        
        // Calcular precio base
        const service = serviceSelect.value;
        const duration = durationSelect.value;
        let basePrice = 0;
        
        if (service && duration && basePrices[service] && durationMultipliers[duration]) {
            basePrice = basePrices[service] * durationMultipliers[duration];
        }
        
        // Calcular precio de servicios adicionales
        let additionalPrice = 0;
        additionalServices.forEach(service => {
            if (service.checked && additionalPrices[service.value]) {
                additionalPrice += additionalPrices[service.value];
            }
        });
        
        // Actualizar el resumen de precios
        const basePriceElement = document.querySelector('.price-item:first-child span:last-child');
        const additionalPriceElement = document.querySelector('.price-item:nth-child(2) span:last-child');
        const totalPriceElement = document.querySelector('.price-item.total span:last-child');
        
        if (basePriceElement && additionalPriceElement && totalPriceElement) {
            basePriceElement.textContent = basePrice.toFixed(2) + '€';
            additionalPriceElement.textContent = additionalPrice.toFixed(2) + '€';
            totalPriceElement.textContent = (basePrice + additionalPrice).toFixed(2) + '€';
        }
    }
    
    // Eventos para actualizar el precio
    if (serviceSelect) {
        serviceSelect.addEventListener('change', updatePrice);
    }
    
    if (durationSelect) {
        durationSelect.addEventListener('change', updatePrice);
    }
    
    additionalServices.forEach(service => {
        service.addEventListener('change', updatePrice);
    });
    
    // Inicializar precio
    updatePrice();
    
    // Añadir estilos dinámicamente si no existen
    if (!document.getElementById('reservas-styles')) {
        const style = document.createElement('style');
        style.id = 'reservas-styles';
        style.textContent = `
            /* Estilos para notificaciones */
            .notification {
                position: fixed;
                bottom: 20px;
                right: 20px;
                background-color: #4CAF50;
                color: white;
                padding: 15px 25px;
                border-radius: 5px;
                box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
                z-index: 1000;
                animation: notificationFadeIn 0.3s, notificationFadeOut 0.3s 2.7s;
                animation-fill-mode: forwards;
            }
            
            @keyframes notificationFadeIn {
                from {
                    opacity: 0;
                    transform: translateY(50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes notificationFadeOut {
                from {
                    opacity: 1;
                    transform: translateY(0);
                }
                to {
                    opacity: 0;
                    transform: translateY(50px);
                }
            }
            
            /* Animación para eliminar elementos */
            .fade-out {
                animation: fadeOut 0.3s forwards;
            }
            
            @keyframes fadeOut {
                from {
                    opacity: 1;
                    transform: scale(1);
                }
                to {
                    opacity: 0;
                    transform: scale(0.9);
                }
            }
            
            /* Animación para añadir elementos */
            .fade-in {
                animation: fadeIn 0.3s forwards;
            }
            
            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: scale(0.9);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
        `;
        document.head.appendChild(style);
    }
});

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

// Función para añadir una nueva reserva
function addNewReservation(petId, serviceType, date, time, duration, location) {
    // Mapeo de IDs a nombres de mascotas (en una app real, vendría del servidor)
    const petNames = {
        'max': 'Max',
        'luna': 'Luna',
        'rocky': 'Rocky'
    };
    
    // Mapeo de tipos de servicio (en una app real, vendría del servidor)
    const serviceNames = {
        'walk': 'Paseo',
        'daycare': 'Guardería',
        'visit': 'Visita a domicilio',
        'boarding': 'Alojamiento',
        'training': 'Entrenamiento',
        'grooming': 'Peluquería'
    };
    
    // Obtener el nombre de la mascota y el servicio
    const petName = petNames[petId] || 'Mascota';
    const serviceName = serviceNames[serviceType] || 'Servicio';
    
    // Formatear la fecha
    const dateObj = new Date(date);
    const day = dateObj.getDate();
    const monthNames = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
    const month = monthNames[dateObj.getMonth()];
    
    // Crear elemento para la nueva reserva
    const reservationCard = document.createElement('div');
    reservationCard.className = 'reservation-card fade-in';
    
    // Crear el HTML para la tarjeta
    reservationCard.innerHTML = `
        <div class="reservation-header">
            <div class="reservation-date">
                <div class="date-box">
                    <span class="month">${month}</span>
                    <span class="day">${day}</span>
                </div>
                <div class="time">${time}</div>
            </div>
            <div class="reservation-status pending">
                <i class="fas fa-clock"></i> Pendiente
            </div>
        </div>
        <div class="reservation-body">
            <div class="reservation-info">
                <div class="pet-info">
                    <img src="img/${petId}.jpg" alt="${petName}" class="pet-avatar-small" onerror="this.src='img/default-pet.jpg'">
                    <div>
                        <h4>${petName}</h4>
                        <p>${serviceName}</p>
                    </div>
                </div>
                <div class="caregiver-info">
                    <img src="img/default-caregiver.jpg" alt="Cuidador por asignar" class="caregiver-avatar-small">
                    <div>
                        <h4>Por asignar</h4>
                        <div class="rating">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <span>-</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="reservation-details">
                <p><i class="fas fa-map-marker-alt"></i> ${location}</p>
                <p><i class="fas fa-info-circle"></i> ${serviceName} - Duración: ${duration === 'day' ? 'Día completo' : `${duration} minutos`}</p>
                <p><i class="fas fa-euro-sign"></i> Por determinar</p>
            </div>
        </div>
        <div class="reservation-footer">
            <button class="btn btn-outline btn-sm"><i class="fas fa-edit"></i> Modificar</button>
            <button class="btn btn-danger btn-sm"><i class="fas fa-times"></i> Cancelar</button>
        </div>
    `;
    
    // Añadir la tarjeta al contenedor de reservas pendientes
    const pendingTab = document.getElementById('pending');
    const reservationsList = pendingTab ? pendingTab.querySelector('.reservations-list') : null;
    
    if (reservationsList) {
        reservationsList.prepend(reservationCard);
        
        // Cambiar a la pestaña de pendientes
        const pendingTabBtn = document.querySelector('.tab-btn[data-tab="pending"]');
        if (pendingTabBtn) {
            pendingTabBtn.click();
        }
        
        // Añadir eventos a los botones
        const modifyBtn = reservationCard.querySelector('.btn-outline');
        const cancelBtn = reservationCard.querySelector('.btn-danger');
        
        modifyBtn.addEventListener('click', function() {
            showNotification(`Modificando reserva de ${petName}`);
        });
        
        cancelBtn.addEventListener('click', function() {
            if (confirm(`¿Estás seguro de que deseas cancelar la reserva para ${petName} del ${day} de ${month}?`)) {
                reservationCard.classList.add('fade-out');
                setTimeout(() => {
                    reservationCard.remove();
                    showNotification('Reserva cancelada correctamente');
                }, 300);
            }
        });
    }
}