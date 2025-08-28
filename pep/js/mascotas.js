document.addEventListener('DOMContentLoaded', function() {
    // Funcionalidad para el modal de añadir mascota
    const addPetBtn = document.getElementById('add-pet-btn');
    const addPetCards = document.querySelectorAll('.add-pet-card button');
    const addPetModal = document.getElementById('add-pet-modal');
    const modalClose = document.querySelector('.modal-close');
    const modalCancel = document.querySelector('.modal-cancel');
    const addPetForm = document.getElementById('add-pet-form');
    
    // Función para abrir el modal
    function openAddPetModal() {
        addPetModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    // Función para cerrar el modal
    function closeAddPetModal() {
        addPetModal.classList.remove('show');
        document.body.style.overflow = '';
        // Resetear el formulario
        addPetForm.reset();
        document.querySelector('.file-preview').innerHTML = '';
    }
    
    // Eventos para abrir el modal
    if (addPetBtn) {
        addPetBtn.addEventListener('click', openAddPetModal);
    }
    
    addPetCards.forEach(card => {
        card.addEventListener('click', openAddPetModal);
    });
    
    // Eventos para cerrar el modal
    if (modalClose) {
        modalClose.addEventListener('click', closeAddPetModal);
    }
    
    if (modalCancel) {
        modalCancel.addEventListener('click', closeAddPetModal);
    }
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(event) {
        if (event.target === addPetModal) {
            closeAddPetModal();
        }
    });
    
    // Funcionalidad para previsualizar la imagen
    const petPhotoInput = document.getElementById('pet-photo');
    const filePreview = document.querySelector('.file-preview');
    
    if (petPhotoInput) {
        petPhotoInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    filePreview.innerHTML = `
                        <div class="preview-container">
                            <img src="${e.target.result}" alt="Vista previa" class="preview-image">
                            <button type="button" class="remove-preview"><i class="fas fa-times"></i></button>
                        </div>
                    `;
                    
                    // Evento para eliminar la vista previa
                    document.querySelector('.remove-preview').addEventListener('click', function() {
                        filePreview.innerHTML = '';
                        petPhotoInput.value = '';
                    });
                };
                
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Manejar envío del formulario
    if (addPetForm) {
        addPetForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores del formulario
            const petName = document.getElementById('pet-name').value;
            const petSpecies = document.getElementById('pet-species').value;
            const petBreed = document.getElementById('pet-breed').value;
            const petBirthdate = document.getElementById('pet-birthdate').value;
            const petGender = document.querySelector('input[name="pet-gender"]:checked').value;
            
            // Aquí se enviarían los datos al servidor
            // Por ahora, simulamos la adición de una nueva mascota
            addNewPet(petName, petSpecies, petBreed, petBirthdate, petGender);
            
            // Cerrar modal
            closeAddPetModal();
            
            // Mostrar notificación
            showNotification(`¡${petName} ha sido añadido a tus mascotas!`);
        });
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
    
    // Eventos para los botones de las tarjetas de cuidado
    const careDetailsBtns = document.querySelectorAll('.care-card-footer .btn-outline');
    const careRepeatBtns = document.querySelectorAll('.care-card-footer .btn-primary');
    const careModifyBtns = document.querySelectorAll('.upcoming-care .btn-outline');
    const careCancelBtns = document.querySelectorAll('.upcoming-care .btn-danger');
    
    careDetailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const careCard = this.closest('.care-card');
            const petName = careCard.querySelector('.care-pet-info h4').textContent;
            const careType = careCard.querySelector('.care-pet-info p').textContent;
            
            // Aquí se mostraría un modal con los detalles del cuidado
            alert(`Detalles del cuidado para ${petName}: ${careType}`);
        });
    });
    
    careRepeatBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const careCard = this.closest('.care-card');
            const petName = careCard.querySelector('.care-pet-info h4').textContent;
            const careType = careCard.querySelector('.care-pet-info p').textContent;
            
            // Aquí se redireccionaría a la página de reservas con los datos prellenados
            showNotification(`Repitiendo reserva para ${petName}: ${careType}`);
        });
    });
    
    careModifyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const careCard = this.closest('.care-card');
            const petName = careCard.querySelector('.care-pet-info h4').textContent;
            const careDate = careCard.querySelector('.care-date .day').textContent + 
                            ' ' + careCard.querySelector('.care-date .month').textContent;
            
            // Aquí se mostraría un modal para modificar la reserva
            alert(`Modificar reserva para ${petName} del ${careDate}`);
        });
    });
    
    careCancelBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const careCard = this.closest('.care-card');
            const petName = careCard.querySelector('.care-pet-info h4').textContent;
            const careDate = careCard.querySelector('.care-date .day').textContent + 
                            ' ' + careCard.querySelector('.care-date .month').textContent;
            
            if (confirm(`¿Estás seguro de que deseas cancelar la reserva para ${petName} del ${careDate}?`)) {
                // Aquí se enviaría la solicitud de cancelación al servidor
                careCard.classList.add('fade-out');
                setTimeout(() => {
                    careCard.remove();
                    showNotification(`Reserva cancelada correctamente`);
                }, 300);
            }
        });
    });
    
    // Añadir estilos dinámicamente si no existen
    if (!document.getElementById('mascotas-styles')) {
        const style = document.createElement('style');
        style.id = 'mascotas-styles';
        style.textContent = `
            /* Estilos para las tarjetas de mascotas */
            .pets-container {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                gap: 20px;
                margin-bottom: 40px;
            }
            
            .pet-card {
                background-color: #fff;
                border-radius: 10px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
                overflow: hidden;
                transition: transform 0.3s, box-shadow 0.3s;
            }
            
            .pet-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            }
            
            .pet-card-header {
                position: relative;
                height: 150px;
                overflow: hidden;
            }
            
            .pet-card-header img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            
            .pet-status {
                position: absolute;
                top: 10px;
                right: 10px;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                border: 2px solid white;
            }
            
            .pet-status.active {
                background-color: #4CAF50;
            }
            
            .pet-status.inactive {
                background-color: #F44336;
            }
            
            .pet-card-body {
                padding: 15px;
            }
            
            .pet-card-body h3 {
                margin: 0 0 10px;
                color: #333;
            }
            
            .pet-card-body p {
                margin: 5px 0;
                color: #666;
                display: flex;
                align-items: center;
                font-size: 0.9rem;
            }
            
            .pet-card-body p i {
                margin-right: 8px;
                color: #4CAF50;
            }
            
            .pet-tags {
                margin-top: 10px;
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
            }
            
            .tag {
                display: inline-block;
                background-color: #e8f5e9;
                color: #4CAF50;
                padding: 3px 8px;
                border-radius: 20px;
                font-size: 0.75rem;
            }
            
            .pet-card-footer {
                padding: 15px;
                border-top: 1px solid #eee;
                display: flex;
                justify-content: space-between;
            }
            
            .btn-sm {
                padding: 6px 12px;
                font-size: 0.85rem;
            }
            
            /* Estilos para la tarjeta de añadir mascota */
            .add-pet-card {
                border: 2px dashed #ddd;
                display: flex;
                align-items: center;
                justify-content: center;
                background-color: #f9f9f9;
                cursor: pointer;
                transition: all 0.3s;
            }
            
            .add-pet-card:hover {
                border-color: #4CAF50;
                background-color: #f0f9f0;
            }
            
            .add-pet-content {
                text-align: center;
                padding: 30px 20px;
            }
            
            .add-pet-icon {
                font-size: 3rem;
                color: #4CAF50;
                margin-bottom: 15px;
            }
            
            .add-pet-content h3 {
                margin: 0 0 10px;
                color: #333;
            }
            
            .add-pet-content p {
                color: #666;
                margin-bottom: 15px;
            }
            
            /* Estilos para la sección de cuidados */
            .section-divider {
                margin: 40px 0 20px;
                border-bottom: 1px solid #eee;
                padding-bottom: 10px;
            }
            
            .section-divider h2 {
                margin: 0;
                color: #333;
                font-size: 1.5rem;
            }
            
            .recent-care,
            .upcoming-care {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                gap: 20px;
                margin-bottom: 40px;
            }
            
            .care-card {
                background-color: #fff;
                border-radius: 10px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
                overflow: hidden;
                transition: transform 0.3s, box-shadow 0.3s;
            }
            
            .care-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            }
            
            .care-card-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 15px;
                background-color: #f9f9f9;
                border-bottom: 1px solid #eee;
            }
            
            .care-date {
                display: flex;
                flex-direction: column;
                align-items: center;
                background-color: #4CAF50;
                color: white;
                border-radius: 5px;
                padding: 5px 10px;
                min-width: 50px;
            }
            
            .care-date.upcoming {
                background-color: #2196F3;
            }
            
            .care-date .day {
                font-size: 1.2rem;
                font-weight: 700;
            }
            
            .care-date .month {
                font-size: 0.8rem;
                text-transform: uppercase;
            }
            
            .care-status {
                font-size: 0.85rem;
                padding: 3px 8px;
                border-radius: 20px;
            }
            
            .care-status.completed {
                background-color: #e8f5e9;
                color: #4CAF50;
            }
            
            .care-status.scheduled {
                background-color: #e3f2fd;
                color: #2196F3;
            }
            
            .care-card-body {
                padding: 15px;
            }
            
            .care-pet-info,
            .care-provider-info {
                display: flex;
                align-items: center;
                margin-bottom: 10px;
            }
            
            .care-provider-info {
                margin-bottom: 0;
                padding-top: 10px;
                border-top: 1px dashed #eee;
            }
            
            .pet-avatar-small,
            .caregiver-avatar-small {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                object-fit: cover;
                margin-right: 10px;
            }
            
            .care-pet-info h4,
            .care-provider-info h4 {
                margin: 0 0 5px;
                color: #333;
                font-size: 1rem;
            }
            
            .care-pet-info p {
                margin: 0;
                color: #666;
                font-size: 0.85rem;
            }
            
            .rating {
                display: flex;
                align-items: center;
                color: #FFC107;
                font-size: 0.85rem;
            }
            
            .rating span {
                color: #666;
                margin-left: 5px;
            }
            
            .care-time {
                color: #666;
                font-size: 0.85rem;
            }
            
            .care-card-footer {
                padding: 15px;
                border-top: 1px solid #eee;
                display: flex;
                justify-content: space-between;
            }
            
            .btn-danger {
                background-color: #F44336;
                color: white;
            }
            
            .btn-danger:hover {
                background-color: #D32F2F;
            }
            
            /* Estilos para el modal */
            .modal {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.5);
                z-index: 1000;
                overflow-y: auto;
                padding: 20px;
                box-sizing: border-box;
            }
            
            .modal.show {
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-content {
                background-color: white;
                border-radius: 10px;
                width: 100%;
                max-width: 600px;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
                animation: modalFadeIn 0.3s;
            }
            
            @keyframes modalFadeIn {
                from {
                    opacity: 0;
                    transform: scale(0.9);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 15px 20px;
                border-bottom: 1px solid #eee;
            }
            
            .modal-header h3 {
                margin: 0;
                color: #333;
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                color: #777;
            }
            
            .modal-body {
                padding: 20px;
            }
            
            /* Estilos para la carga de archivos */
            .file-upload {
                position: relative;
                margin-bottom: 10px;
            }
            
            .file-upload input[type="file"] {
                position: absolute;
                width: 0.1px;
                height: 0.1px;
                opacity: 0;
                overflow: hidden;
                z-index: -1;
            }
            
            .file-upload-label {
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 10px 15px;
                background-color: #f5f5f5;
                border: 1px dashed #ddd;
                border-radius: 5px;
                cursor: pointer;
                transition: all 0.3s;
            }
            
            .file-upload-label:hover {
                background-color: #e8f5e9;
                border-color: #4CAF50;
            }
            
            .file-upload-label i {
                margin-right: 8px;
                font-size: 1.2rem;
                color: #4CAF50;
            }
            
            .file-preview {
                margin-top: 10px;
            }
            
            .preview-container {
                position: relative;
                display: inline-block;
            }
            
            .preview-image {
                max-width: 100%;
                max-height: 150px;
                border-radius: 5px;
            }
            
            .remove-preview {
                position: absolute;
                top: -10px;
                right: -10px;
                width: 24px;
                height: 24px;
                border-radius: 50%;
                background-color: #F44336;
                color: white;
                border: none;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
            }
            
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
            
            /* Responsive */
            @media (max-width: 768px) {
                .pets-container,
                .recent-care,
                .upcoming-care {
                    grid-template-columns: repeat(auto-fill, minmax(100%, 1fr));
                }
            }
        `;
        document.head.appendChild(style);
    }
});

// Función para añadir una nueva mascota
function addNewPet(name, species, breed, birthdate, gender) {
    // Crear elemento para la nueva mascota
    const petCard = document.createElement('div');
    petCard.className = 'pet-card';
    
    // Determinar el icono según la especie
    let speciesIcon = 'paw';
    if (species === 'perro') speciesIcon = 'dog';
    if (species === 'gato') speciesIcon = 'cat';
    if (species === 'ave') speciesIcon = 'crow';
    if (species === 'roedor') speciesIcon = 'rabbit';
    if (species === 'reptil') speciesIcon = 'dragon';
    
    // Calcular la edad
    const birthDate = new Date(birthdate);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    // Crear el HTML para la tarjeta
    petCard.innerHTML = `
        <div class="pet-card-header">
            <img src="img/default-pet.jpg" alt="${name}" class="pet-avatar">
            <div class="pet-status active" title="Activo"></div>
        </div>
        <div class="pet-card-body">
            <h3>${name}</h3>
            <p><i class="fas fa-${speciesIcon}"></i> ${breed}</p>
            <p><i class="fas fa-birthday-cake"></i> ${age} ${age === 1 ? 'año' : 'años'}</p>
            <div class="pet-tags">
                <span class="tag">Nuevo</span>
            </div>
        </div>
        <div class="pet-card-footer">
            <a href="#" class="btn btn-outline btn-sm">Ver Perfil</a>
            <button class="btn btn-primary btn-sm">Agendar Cuidado</button>
        </div>
    `;
    
    // Añadir la tarjeta al contenedor antes de la tarjeta de añadir mascota
    const petsContainer = document.querySelector('.pets-container');
    const addPetCard = document.querySelector('.add-pet-card');
    
    if (petsContainer && addPetCard) {
        // Añadir con animación
        petCard.style.opacity = '0';
        petCard.style.transform = 'scale(0.9)';
        petsContainer.insertBefore(petCard, addPetCard);
        
        // Forzar reflow para que la animación funcione
        petCard.offsetHeight;
        
        // Mostrar con animación
        petCard.style.transition = 'opacity 0.3s, transform 0.3s';
        petCard.style.opacity = '1';
        petCard.style.transform = 'scale(1)';
        
        // Añadir evento para el botón de agendar cuidado
        const scheduleBtn = petCard.querySelector('.btn-primary');
        scheduleBtn.addEventListener('click', function() {
            showNotification(`Agendando cuidado para ${name}`);
        });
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