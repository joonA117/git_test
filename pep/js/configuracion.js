document.addEventListener('DOMContentLoaded', function() {
    // Inicializar menús y navegación
    initMenus();
    initConfigNavigation();
    
    // Inicializar funcionalidades de cada sección
    initAccountSettings();
    initNotificationSettings();
    initPrivacySettings();
    initPaymentMethods();
    initPreferences();
    initSecuritySettings();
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
 * Inicializa la navegación entre secciones de configuración
 */
function initConfigNavigation() {
    const navItems = document.querySelectorAll('.config-nav li');
    const sections = document.querySelectorAll('.config-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remover clase activa de todos los elementos
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Añadir clase activa al elemento seleccionado
            this.classList.add('active');
            
            // Mostrar la sección correspondiente
            const targetSection = document.getElementById(this.dataset.section);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
    
    // Activar la primera sección por defecto
    if (navItems.length > 0 && sections.length > 0) {
        navItems[0].classList.add('active');
        sections[0].classList.add('active');
    }
}

/**
 * Inicializa las funcionalidades de la sección de cuenta
 */
function initAccountSettings() {
    // Cambio de foto de perfil
    const photoInput = document.getElementById('photo-upload');
    const currentPhoto = document.querySelector('.current-photo img');
    
    if (photoInput && currentPhoto) {
        photoInput.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    currentPhoto.src = e.target.result;
                    showNotification('Foto de perfil actualizada correctamente', 'success');
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Eliminar foto
    const removePhotoBtn = document.getElementById('remove-photo');
    if (removePhotoBtn && currentPhoto) {
        removePhotoBtn.addEventListener('click', function() {
            currentPhoto.src = 'img/default-avatar.jpg';
            showNotification('Foto de perfil eliminada', 'info');
        });
    }
    
    // Formulario de información personal
    const personalInfoForm = document.getElementById('personal-info-form');
    if (personalInfoForm) {
        personalInfoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulación de guardado de datos
            showNotification('Información personal actualizada correctamente', 'success');
        });
    }
    
    // Botones de zona de peligro
    const deactivateBtn = document.getElementById('deactivate-account');
    const deleteBtn = document.getElementById('delete-account');
    
    if (deactivateBtn) {
        deactivateBtn.addEventListener('click', function() {
            if (confirm('¿Estás seguro de que quieres desactivar tu cuenta? Podrás reactivarla más tarde.')) {
                showNotification('Cuenta desactivada temporalmente', 'warning');
            }
        });
    }
    
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function() {
            if (confirm('¿Estás COMPLETAMENTE seguro de que quieres eliminar tu cuenta? Esta acción NO se puede deshacer.')) {
                showNotification('Cuenta eliminada permanentemente', 'error');
                // Redirigir al inicio después de un tiempo
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 3000);
            }
        });
    }
}

/**
 * Inicializa las funcionalidades de la sección de notificaciones
 */
function initNotificationSettings() {
    const notificationToggles = document.querySelectorAll('.notification-toggle');
    const notificationForm = document.getElementById('notification-form');
    
    if (notificationForm) {
        notificationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulación de guardado de preferencias
            showNotification('Preferencias de notificaciones actualizadas', 'success');
        });
    }
    
    // Manejar cambios en los toggles para mostrar feedback inmediato
    notificationToggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const notificationType = this.dataset.notification;
            const isEnabled = this.checked;
            
            showNotification(
                `Notificaciones ${notificationType} ${isEnabled ? 'activadas' : 'desactivadas'}`,
                'info'
            );
        });
    });
}

/**
 * Inicializa las funcionalidades de la sección de privacidad
 */
function initPrivacySettings() {
    const privacyToggles = document.querySelectorAll('.privacy-toggle');
    const privacyForm = document.getElementById('privacy-form');
    
    if (privacyForm) {
        privacyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulación de guardado de preferencias
            showNotification('Configuración de privacidad actualizada', 'success');
        });
    }
    
    // Manejar cambios en los toggles para mostrar feedback inmediato
    privacyToggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const privacyType = this.dataset.privacy;
            const isEnabled = this.checked;
            
            showNotification(
                `Configuración de ${privacyType} ${isEnabled ? 'activada' : 'desactivada'}`,
                'info'
            );
        });
    });
}

/**
 * Inicializa las funcionalidades de la sección de métodos de pago
 */
function initPaymentMethods() {
    // Añadir nuevo método de pago
    const addPaymentForm = document.getElementById('add-payment-form');
    const paymentMethodsList = document.querySelector('.payment-methods');
    
    if (addPaymentForm && paymentMethodsList) {
        addPaymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const cardNumber = document.getElementById('card-number').value;
            const cardName = document.getElementById('card-name').value;
            const cardType = document.getElementById('card-type').value;
            const expiry = document.getElementById('card-expiry').value;
            
            // Validar datos
            if (!cardNumber || !cardName || !cardType || !expiry) {
                showNotification('Por favor, completa todos los campos', 'error');
                return;
            }
            
            // Crear nuevo elemento de método de pago
            const newPayment = document.createElement('div');
            newPayment.className = 'payment-method';
            newPayment.innerHTML = `
                <div class="payment-info">
                    <div class="card-icon ${cardType.toLowerCase()}"></div>
                    <div class="card-details">
                        <h4>${cardType} terminada en ${cardNumber.slice(-4)}</h4>
                        <p>${cardName} | Expira: ${expiry}</p>
                    </div>
                </div>
                <div class="payment-actions">
                    <button type="button" class="btn-icon edit-payment" title="Editar método de pago">
                        <i class="fas fa-pencil-alt"></i>
                    </button>
                    <button type="button" class="btn-icon delete-payment" title="Eliminar método de pago">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `;
            
            // Añadir a la lista
            paymentMethodsList.appendChild(newPayment);
            
            // Limpiar formulario
            addPaymentForm.reset();
            
            // Mostrar notificación
            showNotification('Método de pago añadido correctamente', 'success');
            
            // Añadir eventos a los botones
            initPaymentItemEvents(newPayment);
        });
    }
    
    // Inicializar eventos para métodos de pago existentes
    const existingPayments = document.querySelectorAll('.payment-method');
    existingPayments.forEach(payment => {
        initPaymentItemEvents(payment);
    });
    
    // Formulario de facturación
    const billingForm = document.getElementById('billing-form');
    if (billingForm) {
        billingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Información de facturación actualizada', 'success');
        });
    }
}

/**
 * Inicializa eventos para un elemento de método de pago
 */
function initPaymentItemEvents(paymentElement) {
    const deleteBtn = paymentElement.querySelector('.delete-payment');
    const editBtn = paymentElement.querySelector('.edit-payment');
    
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function() {
            if (confirm('¿Estás seguro de que quieres eliminar este método de pago?')) {
                paymentElement.remove();
                showNotification('Método de pago eliminado', 'info');
            }
        });
    }
    
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            // Aquí se podría implementar la lógica para editar
            // Por ahora solo mostramos una notificación
            showNotification('Función de edición en desarrollo', 'warning');
        });
    }
}

/**
 * Inicializa las funcionalidades de la sección de preferencias
 */
function initPreferences() {
    // Cambio de idioma y región
    const languageForm = document.getElementById('language-form');
    if (languageForm) {
        languageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const language = document.getElementById('language').value;
            const region = document.getElementById('region').value;
            
            showNotification(`Idioma cambiado a ${language} (${region})`, 'success');
        });
    }
    
    // Cambio de tema
    const themeOptions = document.querySelectorAll('input[name="theme"]');
    themeOptions.forEach(option => {
        option.addEventListener('change', function() {
            const theme = this.value;
            document.body.className = ''; // Eliminar temas anteriores
            document.body.classList.add(`theme-${theme}`);
            
            showNotification(`Tema cambiado a ${theme}`, 'info');
        });
    });
}

/**
 * Inicializa las funcionalidades de la sección de seguridad
 */
function initSecuritySettings() {
    // Cambio de contraseña
    const passwordForm = document.getElementById('password-form');
    const passwordInput = document.getElementById('new-password');
    const strengthBar = document.querySelector('.strength-level');
    const strengthText = document.querySelector('.strength-text');
    
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const currentPassword = document.getElementById('current-password').value;
            const newPassword = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            // Validaciones básicas
            if (!currentPassword || !newPassword || !confirmPassword) {
                showNotification('Por favor, completa todos los campos', 'error');
                return;
            }
            
            if (newPassword !== confirmPassword) {
                showNotification('Las contraseñas no coinciden', 'error');
                return;
            }
            
            // Simulación de cambio exitoso
            showNotification('Contraseña actualizada correctamente', 'success');
            passwordForm.reset();
            strengthBar.style.width = '0%';
            strengthText.textContent = '';
        });
    }
    
    // Medidor de fortaleza de contraseña
    if (passwordInput && strengthBar && strengthText) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            let message = '';
            
            if (password.length > 6) strength += 20;
            if (password.length > 10) strength += 20;
            if (/[A-Z]/.test(password)) strength += 20;
            if (/[0-9]/.test(password)) strength += 20;
            if (/[^A-Za-z0-9]/.test(password)) strength += 20;
            
            strengthBar.style.width = `${strength}%`;
            
            if (strength <= 40) {
                strengthBar.style.backgroundColor = '#F44336'; // Rojo
                message = 'Débil';
            } else if (strength <= 80) {
                strengthBar.style.backgroundColor = '#FFC107'; // Amarillo
                message = 'Moderada';
            } else {
                strengthBar.style.backgroundColor = '#4CAF50'; // Verde
                message = 'Fuerte';
            }
            
            strengthText.textContent = message;
        });
    }
    
    // Autenticación de dos factores
    const twoFactorToggle = document.getElementById('two-factor-toggle');
    const twoFactorSection = document.querySelector('.two-factor-section');
    
    if (twoFactorToggle && twoFactorSection) {
        twoFactorToggle.addEventListener('change', function() {
            if (this.checked) {
                twoFactorSection.style.display = 'block';
                showNotification('Autenticación de dos factores activada', 'success');
            } else {
                twoFactorSection.style.display = 'none';
                showNotification('Autenticación de dos factores desactivada', 'warning');
            }
        });
    }
    
    // Cerrar sesiones activas
    const sessionButtons = document.querySelectorAll('.close-session');
    sessionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sessionItem = this.closest('.session-item');
            if (sessionItem) {
                if (sessionItem.classList.contains('current')) {
                    showNotification('No puedes cerrar tu sesión actual desde aquí', 'error');
                } else {
                    sessionItem.remove();
                    showNotification('Sesión cerrada correctamente', 'success');
                }
            }
        });
    });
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