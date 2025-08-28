document.addEventListener('DOMContentLoaded', function() {
    // Inicializar funcionalidades para las nuevas pestañas
    // Cargar datos del usuario desde la base de datos
    const currentUserEmail = sessionStorage.getItem('currentUser');
    let userData = null;
    
    // Verificar si el módulo de base de datos está disponible
    if (typeof DB !== 'undefined') {
        DB.init().then(() => {
            console.log('Base de datos inicializada en perfil.js');
            
            // Obtener datos del usuario
            return DB.obtenerUsuarioPorEmail(currentUserEmail);
        }).then(usuario => {
            if (usuario) {
                userData = usuario;
                cargarDatosPerfil(userData);
            } else {
                console.error('Usuario no encontrado en la base de datos');
                showNotification('Error al cargar datos de perfil');
            }
        }).catch(error => {
            console.error('Error al cargar datos del usuario:', error);
            showNotification('Error al cargar datos de perfil');
        });
    } else {
        // Modo sin conexión (simulación)
        console.log('Cargando datos en modo sin conexión');
        
        // Obtener de localStorage
        const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
        userData = usuarios.find(u => u.email === currentUserEmail);
        
        if (userData) {
            cargarDatosPerfil(userData);
        } else {
            console.error('Usuario no encontrado en localStorage');
            showNotification('Error al cargar datos de perfil');
        }
    }
    // Funcionalidad para las pestañas
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase active de todos los botones y paneles
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Añadir clase active al botón clickeado
            button.classList.add('active');
            
            // Mostrar el panel correspondiente
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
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
    
    // Funcionalidad para cambiar avatar de mascota
    const changeAvatarBtn = document.querySelector('.change-avatar-btn');
    
    if (changeAvatarBtn) {
        changeAvatarBtn.addEventListener('click', () => {
            // Simulación de subida de imagen
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            
            fileInput.addEventListener('change', (event) => {
                const file = event.target.files[0];
                
    // Funcionalidad para métodos de pago
    const addPaymentBtn = document.querySelector('.add-payment-method');
    if (addPaymentBtn) {
        addPaymentBtn.addEventListener('click', () => {
            // Aquí iría la lógica para abrir un modal de añadir método de pago
            showNotification('Función de añadir método de pago en desarrollo');
            // Simulación de añadir un nuevo método de pago
            setTimeout(() => {
                const paymentList = document.querySelector('.payment-method-list');
                if (paymentList) {
                    const newPayment = document.createElement('div');
                    newPayment.className = 'payment-method-item';
                    newPayment.innerHTML = `
                        <div class="payment-method-icon"><i class="fab fa-cc-amex"></i></div>
                        <div class="payment-method-details">
                            <h4>American Express terminada en 1234</h4>
                            <p>Expira: 09/2026</p>
                        </div>
                        <div class="payment-method-actions">
                            <button class="btn btn-sm btn-outline"><i class="fas fa-pencil-alt"></i></button>
                            <button class="btn btn-sm btn-outline"><i class="fas fa-trash"></i></button>
                        </div>
                    `;
                    paymentList.appendChild(newPayment);
                    showNotification('Método de pago añadido correctamente');
                    
                    // Añadir eventos a los nuevos botones
                    const deleteBtn = newPayment.querySelector('.fa-trash').parentElement;
                    deleteBtn.addEventListener('click', function() {
                        newPayment.remove();
                        showNotification('Método de pago eliminado');
                    });
                }
            }, 1000);
        });
    }
    
    // Añadir eventos a los botones de eliminar método de pago existentes
    document.querySelectorAll('.payment-method-actions .fa-trash').forEach(icon => {
        const deleteBtn = icon.parentElement;
        deleteBtn.addEventListener('click', function() {
            const paymentItem = this.closest('.payment-method-item');
            paymentItem.remove();
            showNotification('Método de pago eliminado');
        });
    });
    
    // Funcionalidad para formularios de configuración
    const passwordForm = document.getElementById('password-form');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const currentPassword = document.getElementById('current-password').value;
            const newPassword = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            if (!currentPassword || !newPassword || !confirmPassword) {
                showNotification('Por favor, completa todos los campos');
                return;
            }
            
            if (newPassword !== confirmPassword) {
                showNotification('Las contraseñas no coinciden');
                return;
            }
            
            // Aquí iría la lógica para cambiar la contraseña
            showNotification('Contraseña actualizada correctamente');
            passwordForm.reset();
        });
    }
    
    const languageForm = document.getElementById('language-form');
    if (languageForm) {
        languageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const language = document.getElementById('language').value;
            const region = document.getElementById('region').value;
            
            // Aquí iría la lógica para cambiar el idioma y región
            showNotification(`Idioma cambiado a: ${document.getElementById('language').options[document.getElementById('language').selectedIndex].text}`);
        });
    }
    
    // Funcionalidad para botones de zona de peligro
    const dangerButtons = document.querySelectorAll('.danger-zone .btn-danger');
    dangerButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent.trim();
            if (confirm(`¿Estás seguro de que deseas ${action.toLowerCase()}? Esta acción no se puede deshacer.`)) {
                showNotification(`Acción "${action}" en proceso...`);
                // Aquí iría la lógica para desactivar o eliminar la cuenta
            }
        });
    });
                
    // Funcionalidad para editar información personal
    const editInfoBtn = document.querySelector('.edit-info-btn');
    if (editInfoBtn) {
        editInfoBtn.addEventListener('click', function() {
            const infoFields = document.querySelectorAll('.user-info-value');
            infoFields.forEach(field => {
                const currentValue = field.textContent;
                const fieldId = field.id;
                
                if (field.querySelector('input, select')) return; // Ya está en modo edición
                
                const input = document.createElement('input');
                input.type = fieldId === 'user-email' ? 'email' : 'text';
                input.value = currentValue;
                input.className = 'form-control form-control-sm';
                
                field.textContent = '';
                field.appendChild(input);
            });
            
            // Cambiar el botón de editar a guardar
            this.innerHTML = '<i class="fas fa-save"></i> Guardar cambios';
            this.classList.remove('edit-info-btn');
            this.classList.add('save-info-btn');
            
            // Añadir evento al nuevo botón de guardar
            this.removeEventListener('click', arguments.callee);
            this.addEventListener('click', saveUserInfo);
        });
    }
    
    function saveUserInfo() {
        const infoFields = document.querySelectorAll('.user-info-value');
        const updatedInfo = {};
        
        infoFields.forEach(field => {
            const input = field.querySelector('input');
            if (input) {
                const fieldId = field.id;
                const newValue = input.value;
                updatedInfo[fieldId] = newValue;
                
                // Actualizar el campo con el nuevo valor
                field.textContent = newValue;
            }
        });
        
        // Aquí iría la lógica para guardar los cambios en la base de datos
        console.log('Información actualizada:', updatedInfo);
        showNotification('Información personal actualizada correctamente');
        
        // Restaurar el botón a modo edición
        const saveBtn = document.querySelector('.save-info-btn');
        saveBtn.innerHTML = '<i class="fas fa-pencil-alt"></i> Editar información';
        saveBtn.classList.remove('save-info-btn');
        saveBtn.classList.add('edit-info-btn');
        
        // Restaurar eventos
        saveBtn.removeEventListener('click', saveUserInfo);
        saveBtn.addEventListener('click', function() {
            const editInfoBtn = document.querySelector('.edit-info-btn');
            if (editInfoBtn) {
                editInfoBtn.click();
            }
        });
    }
    
    // Funcionalidad para guardar preferencias
    const savePreferencesBtn = document.querySelector('.save-preferences-btn');
    if (savePreferencesBtn) {
        savePreferencesBtn.addEventListener('click', function() {
            const emailNotifications = document.getElementById('email-notifications').checked;
            const pushNotifications = document.getElementById('push-notifications').checked;
            const publicProfile = document.getElementById('public-profile').checked;
            
            const preferences = {
                emailNotifications,
                pushNotifications,
                publicProfile
            };
            
            // Aquí iría la lógica para guardar las preferencias en la base de datos
            console.log('Preferencias guardadas:', preferences);
            showNotification('Preferencias guardadas correctamente');
        });
    }
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        document.querySelector('.pet-avatar').src = e.target.result;
                        showNotification('Imagen de perfil actualizada correctamente');
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            fileInput.click();
        });
    }
    
    // Funcionalidad para la galería de fotos
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        const expandBtn = item.querySelector('.gallery-actions button:first-child');
        const deleteBtn = item.querySelector('.gallery-actions button:last-child');
        const img = item.querySelector('img');
        
        if (expandBtn) {
            expandBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openLightbox(img.src, item.querySelector('.gallery-caption').textContent);
            });
        }
        
        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (confirm('¿Estás seguro de que deseas eliminar esta foto?')) {
                    item.classList.add('fade-out');
                    setTimeout(() => {
                        item.remove();
                        showNotification('Foto eliminada correctamente');
                    }, 300);
                }
            });
        }
    });
    
    // Funcionalidad para añadir registro médico
    const addMedicalRecordBtn = document.querySelector('.medical-header .btn');
    
    if (addMedicalRecordBtn) {
        addMedicalRecordBtn.addEventListener('click', () => {
            openMedicalRecordModal();
        });
    }
    
    // Funcionalidad para subir fotos
    const uploadPhotosBtn = document.querySelector('.gallery-header .btn');
    
    if (uploadPhotosBtn) {
        uploadPhotosBtn.addEventListener('click', () => {
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.multiple = true;
            
            fileInput.addEventListener('change', (event) => {
                const files = event.target.files;
                if (files.length > 0) {
                    handleImageUpload(files);
                }
            });
            
            fileInput.click();
        });
    }
    
    // Funcionalidad para editar perfil de mascota
    const editProfileBtn = document.querySelector('.pet-actions .btn-primary');
    
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', () => {
            openEditProfileModal();
        });
    }
});

// Función para mostrar notificaciones
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Añadir al DOM
    document.body.appendChild(notification);
    
    // Mostrar con animación
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Función para cargar los datos del perfil
function cargarDatosPerfil(usuario) {
    // Actualizar nombre de usuario en el header
    const userNameElements = document.querySelectorAll('.user-name');
    userNameElements.forEach(element => {
        element.textContent = usuario.fullname;
    });
    
    // Actualizar avatar si existe
    if (usuario.avatar) {
        const avatarElements = document.querySelectorAll('.user-avatar');
        avatarElements.forEach(element => {
            element.src = usuario.avatar;
        });
    }
    
    // Actualizar información del perfil
    const profileNameElement = document.querySelector('.profile-name');
    if (profileNameElement) {
        profileNameElement.textContent = usuario.fullname;
    }
    
    const profileEmailElement = document.querySelector('.profile-email');
    if (profileEmailElement) {
        profileEmailElement.textContent = usuario.email;
    }
    
    const profilePhoneElement = document.querySelector('.profile-phone');
    if (profilePhoneElement) {
        profilePhoneElement.textContent = usuario.phone || 'No especificado';
    }
    
    // Actualizar información específica según el tipo de usuario
    if (usuario.tipo === 'owner') {
        // Mostrar sección de mascotas
        const petSections = document.querySelectorAll('.pet-section');
        petSections.forEach(section => {
            section.style.display = 'block';
        });
        
        // Mostrar dirección si existe
        const addressElement = document.querySelector('.profile-address');
        if (addressElement && usuario.address) {
            addressElement.textContent = usuario.address;
        }
    } else if (usuario.tipo === 'caregiver') {
        // Mostrar sección de cuidador
        const caregiverSections = document.querySelectorAll('.caregiver-section');
        caregiverSections.forEach(section => {
            section.style.display = 'block';
        });
        
        // Mostrar experiencia si existe
        const experienceElement = document.querySelector('.profile-experience');
        if (experienceElement && usuario.experience) {
            experienceElement.textContent = usuario.experience;
        }
        
        // Mostrar servicios si existen
        const servicesElement = document.querySelector('.profile-services');
        if (servicesElement && usuario.services && usuario.services.length > 0) {
            servicesElement.innerHTML = usuario.services.map(service => `<span class="service-tag">${service}</span>`).join('');
        }
        
        // Mostrar bio si existe
        const bioElement = document.querySelector('.profile-bio');
        if (bioElement && usuario.bio) {
            bioElement.textContent = usuario.bio;
        }
    }
    
    // Mostrar notificación de bienvenida
    showNotification(`¡Bienvenido/a, ${usuario.fullname}!`);
}

// La función de cerrar sesión ahora se maneja en auth.js

// Función para mostrar notificaciones
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Añadir al DOM
    document.body.appendChild(notification);
    
    // Mostrar con animación
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Función para abrir lightbox de imagen
function openLightbox(src, caption) {
    // Crear elementos del lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    
    const lightboxContent = document.createElement('div');
    lightboxContent.className = 'lightbox-content';
    
    const img = document.createElement('img');
    img.src = src;
    
    const captionElement = document.createElement('div');
    captionElement.className = 'lightbox-caption';
    captionElement.textContent = caption;
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'lightbox-close';
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    
    // Construir estructura
    lightboxContent.appendChild(img);
    lightboxContent.appendChild(captionElement);
    lightboxContent.appendChild(closeBtn);
    lightbox.appendChild(lightboxContent);
    
    // Añadir al DOM
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    
    // Mostrar con animación
    setTimeout(() => {
        lightbox.classList.add('show');
    }, 10);
    
    // Eventos
    closeBtn.addEventListener('click', () => {
        closeLightbox(lightbox);
    });
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox(lightbox);
        }
    });
    
    // Añadir estilos dinámicamente si no existen
    if (!document.getElementById('lightbox-styles')) {
        const style = document.createElement('style');
        style.id = 'lightbox-styles';
        style.textContent = `
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                opacity: 0;
                transition: opacity 0.3s;
            }
            
            .lightbox.show {
                opacity: 1;
            }
            
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
                transform: scale(0.9);
                transition: transform 0.3s;
            }
            
            .lightbox.show .lightbox-content {
                transform: scale(1);
            }
            
            .lightbox-content img {
                max-width: 100%;
                max-height: 80vh;
                display: block;
                border-radius: 5px;
            }
            
            .lightbox-caption {
                color: white;
                text-align: center;
                padding: 10px;
                font-size: 1rem;
            }
            
            .lightbox-close {
                position: absolute;
                top: -40px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                padding: 5px;
            }
            
            .notification {
                position: fixed;
                bottom: 20px;
                right: 20px;
                background-color: #4CAF50;
                color: white;
                padding: 15px 25px;
                border-radius: 5px;
                box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
                transform: translateY(100px);
                opacity: 0;
                transition: transform 0.3s, opacity 0.3s;
                z-index: 1000;
            }
            
            .notification.show {
                transform: translateY(0);
                opacity: 1;
            }
            
            .fade-out {
                opacity: 0;
                transform: scale(0.8);
                transition: opacity 0.3s, transform 0.3s;
            }
        `;
        document.head.appendChild(style);
    }
}

// Función para cerrar lightbox
function closeLightbox(lightbox) {
    lightbox.classList.remove('show');
    setTimeout(() => {
        lightbox.remove();
        document.body.style.overflow = '';
    }, 300);
}

// Función para manejar la subida de imágenes
function handleImageUpload(files) {
    const galleryGrid = document.querySelector('.gallery-grid');
    
    if (!galleryGrid) return;
    
    const currentDate = new Date();
    const dateString = currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
    
    // Convertir FileList a Array para poder iterar
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            // Crear nuevo elemento de galería
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            
            galleryItem.innerHTML = `
                <img src="${e.target.result}" alt="Nueva foto">
                <div class="gallery-overlay">
                    <div class="gallery-actions">
                        <button><i class="fas fa-expand"></i></button>
                        <button><i class="fas fa-trash"></i></button>
                    </div>
                    <div class="gallery-caption">Nueva foto - ${dateString}</div>
                </div>
            `;
            
            // Añadir al grid con animación
            galleryItem.style.opacity = '0';
            galleryItem.style.transform = 'scale(0.8)';
            galleryGrid.prepend(galleryItem);
            
            // Forzar reflow para que la animación funcione
            galleryItem.offsetHeight;
            
            // Mostrar con animación
            galleryItem.style.transition = 'opacity 0.3s, transform 0.3s';
            galleryItem.style.opacity = '1';
            galleryItem.style.transform = 'scale(1)';
            
            // Añadir eventos a los botones
            const expandBtn = galleryItem.querySelector('.gallery-actions button:first-child');
            const deleteBtn = galleryItem.querySelector('.gallery-actions button:last-child');
            const img = galleryItem.querySelector('img');
            
            expandBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openLightbox(img.src, galleryItem.querySelector('.gallery-caption').textContent);
            });
            
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (confirm('¿Estás seguro de que deseas eliminar esta foto?')) {
                    galleryItem.classList.add('fade-out');
                    setTimeout(() => {
                        galleryItem.remove();
                        showNotification('Foto eliminada correctamente');
                    }, 300);
                }
            });
        };
        
        reader.readAsDataURL(file);
    });
    
    showNotification(`${files.length} foto(s) subida(s) correctamente`);
}

// Función para abrir modal de registro médico
function openMedicalRecordModal() {
    // Crear elementos del modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    modalContent.innerHTML = `
        <div class="modal-header">
            <h3>Añadir Registro Médico</h3>
            <button class="modal-close"><i class="fas fa-times"></i></button>
        </div>
        <div class="modal-body">
            <form id="medical-record-form">
                <div class="form-group">
                    <label for="record-type">Tipo de Registro</label>
                    <select id="record-type" required>
                        <option value="">Seleccionar tipo</option>
                        <option value="consulta">Consulta</option>
                        <option value="vacuna">Vacuna</option>
                        <option value="desparasitacion">Desparasitación</option>
                        <option value="cirugia">Cirugía</option>
                        <option value="otro">Otro</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="record-date">Fecha</label>
                    <input type="date" id="record-date" required>
                </div>
                <div class="form-group">
                    <label for="record-title">Título</label>
                    <input type="text" id="record-title" placeholder="Ej: Revisión anual" required>
                </div>
                <div class="form-group">
                    <label for="record-description">Descripción</label>
                    <textarea id="record-description" rows="4" placeholder="Detalles del registro médico"></textarea>
                </div>
                <div class="form-group">
                    <label for="record-vet">Veterinario</label>
                    <input type="text" id="record-vet" placeholder="Nombre del veterinario">
                </div>
                <div class="form-group">
                    <label for="record-next-date">Próxima cita (opcional)</label>
                    <input type="date" id="record-next-date">
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline modal-cancel">Cancelar</button>
                    <button type="submit" class="btn btn-primary">Guardar</button>
                </div>
            </form>
        </div>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Mostrar con animación
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Añadir estilos dinámicamente si no existen
    if (!document.getElementById('modal-styles')) {
        const style = document.createElement('style');
        style.id = 'modal-styles';
        style.textContent = `
            .modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                opacity: 0;
                transition: opacity 0.3s;
            }
            
            .modal.show {
                opacity: 1;
            }
            
            .modal-content {
                background-color: white;
                border-radius: 8px;
                width: 90%;
                max-width: 600px;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
                transform: scale(0.9);
                transition: transform 0.3s;
            }
            
            .modal.show .modal-content {
                transform: scale(1);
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
            
            .form-group {
                margin-bottom: 20px;
            }
            
            .form-group label {
                display: block;
                margin-bottom: 8px;
                font-weight: 500;
                color: #555;
            }
            
            .form-group input,
            .form-group select,
            .form-group textarea {
                width: 100%;
                padding: 10px;
                border: 1px solid #ddd;
                border-radius: 5px;
                font-family: inherit;
                font-size: 1rem;
            }
            
            .form-group textarea {
                resize: vertical;
            }
            
            .form-actions {
                display: flex;
                justify-content: flex-end;
                gap: 10px;
                margin-top: 20px;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Eventos
    const closeBtn = modal.querySelector('.modal-close');
    const cancelBtn = modal.querySelector('.modal-cancel');
    const form = modal.querySelector('#medical-record-form');
    
    closeBtn.addEventListener('click', () => {
        closeModal(modal);
    });
    
    cancelBtn.addEventListener('click', () => {
        closeModal(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obtener valores del formulario
        const type = document.getElementById('record-type').value;
        const date = document.getElementById('record-date').value;
        const title = document.getElementById('record-title').value;
        const description = document.getElementById('record-description').value;
        
        // Aquí se procesaría el envío del formulario a un servidor
        // Por ahora, simulamos la adición del registro
        addMedicalRecord(type, date, title, description);
        
        closeModal(modal);
        showNotification('Registro médico añadido correctamente');
    });
}

// Función para cerrar modal
function closeModal(modal) {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.remove();
        document.body.style.overflow = '';
    }, 300);
}

// Función para añadir registro médico
function addMedicalRecord(type, date, title, description) {
    const timeline = document.querySelector('#medical .timeline');
    
    if (!timeline) return;
    
    // Formatear fecha
    const formattedDate = new Date(date).toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    
    // Crear nuevo elemento de timeline
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item';
    
    timelineItem.innerHTML = `
        <div class="timeline-date">${formattedDate.split('/').slice(0, 2).join('/')}</div>
        <div class="timeline-content">
            <h4>${title}</h4>
            <p>${description}</p>
        </div>
    `;
    
    // Añadir al timeline con animación
    timelineItem.style.opacity = '0';
    timelineItem.style.transform = 'translateY(20px)';
    timeline.prepend(timelineItem);
    
    // Forzar reflow para que la animación funcione
    timelineItem.offsetHeight;
    
    // Mostrar con animación
    timelineItem.style.transition = 'opacity 0.3s, transform 0.3s';
    timelineItem.style.opacity = '1';
    timelineItem.style.transform = 'translateY(0)';
}

// Función para abrir modal de edición de perfil
function openEditProfileModal() {
    // Crear elementos del modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    modalContent.innerHTML = `
        <div class="modal-header">
            <h3>Editar Perfil de Mascota</h3>
            <button class="modal-close"><i class="fas fa-times"></i></button>
        </div>
        <div class="modal-body">
            <form id="edit-profile-form">
                <div class="form-group">
                    <label for="pet-name">Nombre</label>
                    <input type="text" id="pet-name" value="Max" required>
                </div>
                <div class="form-group">
                    <label for="pet-species">Especie</label>
                    <select id="pet-species" required>
                        <option value="perro" selected>Perro</option>
                        <option value="gato">Gato</option>
                        <option value="ave">Ave</option>
                        <option value="roedor">Roedor</option>
                        <option value="otro">Otro</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="pet-breed">Raza</label>
                    <input type="text" id="pet-breed" value="Labrador Retriever">
                </div>
                <div class="form-group">
                    <label for="pet-birthdate">Fecha de nacimiento</label>
                    <input type="date" id="pet-birthdate" value="2020-06-15" required>
                </div>
                <div class="form-group">
                    <label for="pet-gender">Sexo</label>
                    <select id="pet-gender" required>
                        <option value="macho" selected>Macho</option>
                        <option value="hembra">Hembra</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="pet-color">Color</label>
                    <input type="text" id="pet-color" value="Dorado">
                </div>
                <div class="form-group">
                    <label for="pet-weight">Peso (kg)</label>
                    <input type="number" id="pet-weight" value="28" step="0.1">
                </div>
                <div class="form-group">
                    <label for="pet-microchip">Microchip</label>
                    <input type="text" id="pet-microchip" value="123456789">
                </div>
                <div class="form-group">
                    <label for="pet-temperament">Temperamento</label>
                    <input type="text" id="pet-temperament" value="Amigable, juguetón, sociable">
                </div>
                <div class="form-group">
                    <label>Etiquetas</label>
                    <div class="tags-input">
                        <div class="tags-container">
                            <span class="tag">Amigable <button class="tag-remove">×</button></span>
                            <span class="tag">Juguetón <button class="tag-remove">×</button></span>
                            <span class="tag">Entrenado <button class="tag-remove">×</button></span>
                        </div>
                        <input type="text" id="tag-input" placeholder="Añadir etiqueta y presionar Enter">
                    </div>
                </div>
                <div class="form-group">
                    <label for="pet-notes">Notas adicionales</label>
                    <textarea id="pet-notes" rows="4">Max es un perro muy activo que disfruta de largos paseos y jugar a buscar la pelota. Es muy sociable con otros perros y personas. Está entrenado para hacer sus necesidades fuera de casa y conoce comandos básicos como sentarse, quedarse y dar la pata.

Le encanta nadar y es importante que tenga acceso a agua fresca en todo momento, especialmente después del ejercicio.</textarea>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline modal-cancel">Cancelar</button>
                    <button type="submit" class="btn btn-primary">Guardar Cambios</button>
                </div>
            </form>
        </div>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Mostrar con animación
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Añadir estilos adicionales para tags si no existen
    if (!document.getElementById('tags-styles')) {
        const style = document.createElement('style');
        style.id = 'tags-styles';
        style.textContent = `
            .tags-input {
                border: 1px solid #ddd;
                border-radius: 5px;
                padding: 5px;
                background-color: #fff;
            }
            
            .tags-container {
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
                margin-bottom: 5px;
            }
            
            .tag {
                display: inline-flex;
                align-items: center;
                background-color: #e8f5e9;
                color: #4CAF50;
                padding: 5px 10px;
                border-radius: 20px;
                font-size: 0.85rem;
            }
            
            .tag-remove {
                background: none;
                border: none;
                color: #4CAF50;
                margin-left: 5px;
                cursor: pointer;
                font-size: 1.2rem;
                line-height: 1;
                padding: 0 2px;
            }
            
            #tag-input {
                border: none;
                outline: none;
                padding: 5px;
                width: 100%;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Eventos
    const closeBtn = modal.querySelector('.modal-close');
    const cancelBtn = modal.querySelector('.modal-cancel');
    const form = modal.querySelector('#edit-profile-form');
    
    closeBtn.addEventListener('click', () => {
        closeModal(modal);
    });
    
    cancelBtn.addEventListener('click', () => {
        closeModal(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Funcionalidad para etiquetas
    const tagInput = modal.querySelector('#tag-input');
    const tagsContainer = modal.querySelector('.tags-container');
    
    tagInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && tagInput.value.trim() !== '') {
            e.preventDefault();
            
            // Crear nueva etiqueta
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.innerHTML = `${tagInput.value.trim()} <button class="tag-remove">×</button>`;
            
            // Añadir evento para eliminar
            tag.querySelector('.tag-remove').addEventListener('click', () => {
                tag.remove();
            });
            
            // Añadir al contenedor
            tagsContainer.appendChild(tag);
            
            // Limpiar input
            tagInput.value = '';
        }
    });
    
    // Añadir eventos a los botones de eliminar etiquetas existentes
    modal.querySelectorAll('.tag-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.parentElement.remove();
        });
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obtener valores del formulario
        const name = document.getElementById('pet-name').value;
        const species = document.getElementById('pet-species').value;
        const breed = document.getElementById('pet-breed').value;
        
        // Aquí se procesaría el envío del formulario a un servidor
        // Por ahora, simulamos la actualización del perfil
        updatePetProfile(name, species, breed);
        
        closeModal(modal);
        showNotification('Perfil actualizado correctamente');
    });
}

// Función para actualizar perfil de mascota
function updatePetProfile(name, species, breed) {
    // Actualizar nombre
    document.querySelector('.pet-info h2').textContent = name;
    
    // Actualizar especie y raza
    const speciesText = species.charAt(0).toUpperCase() + species.slice(1);
    document.querySelector('.pet-info p:first-of-type').innerHTML = 
        `<i class="fas fa-${species === 'perro' ? 'dog' : species === 'gato' ? 'cat' : 'paw'}"></i> ${speciesText} - ${breed}`;
    
    // Actualizar información básica
    document.querySelector('#info .info-item:nth-child(1) .info-value').textContent = name;
    document.querySelector('#info .info-item:nth-child(2) .info-value').textContent = speciesText;
    document.querySelector('#info .info-item:nth-child(3) .info-value').textContent = breed;
}