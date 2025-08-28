document.addEventListener('DOMContentLoaded', function() {
    // Inicializar la base de datos
    let dbInitialized = false;
    
    // Verificar si el módulo de base de datos está disponible
    if (typeof DB !== 'undefined') {
        DB.init().then(() => {
            console.log('Base de datos inicializada en forms.js');
            dbInitialized = true;
        }).catch(error => {
            console.error('Error al inicializar la base de datos en forms.js:', error);
        });
    } else {
        console.warn('Módulo de base de datos no encontrado. Funcionando en modo sin conexión.');
    }
    // Selector de tipo de usuario (dueño o cuidador)
    const userTypeSelector = document.querySelectorAll('.user-type');
    const ownerFields = document.querySelector('.owner-fields');
    const caregiverFields = document.querySelector('.caregiver-fields');
    
    if (userTypeSelector.length > 0) {
        userTypeSelector.forEach(type => {
            type.addEventListener('click', function() {
                // Remover clase activa de todos los tipos
                userTypeSelector.forEach(t => t.classList.remove('active'));
                
                // Añadir clase activa al tipo seleccionado
                this.classList.add('active');
                
                // Mostrar campos según el tipo seleccionado
                const userType = this.getAttribute('data-type');
                
                if (userType === 'owner') {
                    if (ownerFields) ownerFields.style.display = 'block';
                    if (caregiverFields) caregiverFields.style.display = 'none';
                } else if (userType === 'caregiver') {
                    if (ownerFields) ownerFields.style.display = 'none';
                    if (caregiverFields) caregiverFields.style.display = 'block';
                }
            });
        });
    }
    
    // Mostrar/ocultar contraseña
    const togglePassword = document.querySelectorAll('.toggle-password');
    
    if (togglePassword.length > 0) {
        togglePassword.forEach(toggle => {
            toggle.addEventListener('click', function() {
                const passwordInput = this.previousElementSibling;
                
                // Cambiar tipo de input
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    this.classList.remove('fa-eye');
                    this.classList.add('fa-eye-slash');
                } else {
                    passwordInput.type = 'password';
                    this.classList.remove('fa-eye-slash');
                    this.classList.add('fa-eye');
                }
            });
        });
    }
    
    // Medidor de seguridad de contraseña
    const passwordInput = document.getElementById('password');
    const strengthMeter = document.querySelector('.strength-meter-fill');
    
    if (passwordInput && strengthMeter) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            const strength = calculatePasswordStrength(password);
            
            // Actualizar medidor de seguridad
            strengthMeter.setAttribute('data-strength', strength);
        });
    }
    
    // Función para calcular la seguridad de la contraseña
    function calculatePasswordStrength(password) {
        let strength = 0;
        
        // Longitud mínima
        if (password.length >= 8) strength += 1;
        
        // Contiene letras minúsculas y mayúsculas
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 1;
        
        // Contiene números
        if (/[0-9]/.test(password)) strength += 1;
        
        // Contiene caracteres especiales
        if (/[^a-zA-Z0-9]/.test(password)) strength += 1;
        
        return strength;
    }
    
    // Validación del formulario de registro
    const registrationForm = document.getElementById('registration-form');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validar campos
            let isValid = true;
            
            // Validar nombre
            const fullname = document.getElementById('fullname');
            if (fullname.value.trim() === '') {
                showError(fullname, 'El nombre es obligatorio');
                isValid = false;
            } else {
                showSuccess(fullname);
            }
            
            // Validar email
            const email = document.getElementById('email');
            if (email.value.trim() === '') {
                showError(email, 'El correo electrónico es obligatorio');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError(email, 'Ingresa un correo electrónico válido');
                isValid = false;
            } else {
                showSuccess(email);
            }
            
            // Validar teléfono
            const phone = document.getElementById('phone');
            if (phone.value.trim() === '') {
                showError(phone, 'El teléfono es obligatorio');
                isValid = false;
            } else {
                showSuccess(phone);
            }
            
            // Validar contraseña
            const password = document.getElementById('password');
            if (password.value === '') {
                showError(password, 'La contraseña es obligatoria');
                isValid = false;
            } else if (calculatePasswordStrength(password.value) < 3) {
                showError(password, 'La contraseña debe ser más segura');
                isValid = false;
            } else {
                showSuccess(password);
            }
            
            // Validar confirmación de contraseña
            const confirmPassword = document.getElementById('confirm-password');
            if (confirmPassword.value === '') {
                showError(confirmPassword, 'Confirma tu contraseña');
                isValid = false;
            } else if (confirmPassword.value !== password.value) {
                showError(confirmPassword, 'Las contraseñas no coinciden');
                isValid = false;
            } else {
                showSuccess(confirmPassword);
            }
            
            // Validar términos y condiciones
            const terms = document.querySelector('input[name="terms"]');
            if (!terms.checked) {
                showError(terms, 'Debes aceptar los términos y condiciones');
                isValid = false;
            }
            
            // Si todo es válido, enviar el formulario
            if (isValid) {
                const submitButton = registrationForm.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                
                submitButton.disabled = true;
                submitButton.textContent = 'Procesando...';
                
                // Obtener el tipo de usuario seleccionado
                const userType = document.querySelector('.user-type.active').getAttribute('data-type');
                
                // Crear objeto de usuario
                const usuario = {
                    fullname: fullname.value.trim(),
                    email: email.value.trim(),
                    phone: phone.value.trim(),
                    password: password.value,
                    tipo: userType,
                    fecha_registro: new Date().toISOString()
                };
                
                // Agregar campos específicos según el tipo de usuario
                if (userType === 'owner') {
                    const address = document.getElementById('address');
                    const hasPets = document.querySelector('input[name="has-pets"]:checked');
                    
                    if (address) usuario.address = address.value.trim();
                    if (hasPets) usuario.has_pets = hasPets.value === 'yes';
                } else if (userType === 'caregiver') {
                    const experience = document.getElementById('experience');
                    const services = Array.from(document.querySelectorAll('input[name="services"]:checked')).map(input => input.value);
                    const bio = document.getElementById('bio');
                    
                    if (experience) usuario.experience = experience.value.trim();
                    if (services.length > 0) usuario.services = services;
                    if (bio) usuario.bio = bio.value.trim();
                }
                
                // Guardar en la base de datos si está disponible
                if (dbInitialized && typeof DB !== 'undefined') {
                    DB.agregarUsuario(usuario)
                        .then(usuarioGuardado => {
                            console.log('Usuario registrado correctamente:', usuarioGuardado);
                            
                            // Guardar email en sessionStorage para mantener la sesión
                            sessionStorage.setItem('currentUser', usuario.email);
                            
                            // Redirigir a la página de perfil
                            setTimeout(() => {
                                try {
                                    window.location.href = 'perfil.html';
                                } catch (error) {
                                    console.error('Error al redirigir:', error);
                                    alert('Hubo un problema al crear la cuenta. Por favor, inténtalo de nuevo.');
                                    submitButton.disabled = false;
                                    submitButton.textContent = originalText;
                                }
                            }, 1000);
                        })
                        .catch(error => {
                            console.error('Error al registrar usuario:', error);
                            alert(error || 'Hubo un problema al crear la cuenta. Por favor, inténtalo de nuevo.');
                            submitButton.disabled = false;
                            submitButton.textContent = originalText;
                        });
                } else {
                    // Modo sin conexión (simulación)
                    console.log('Registro en modo sin conexión:', usuario);
                    
                    // Guardar en localStorage para simular persistencia
                    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
                    usuarios.push(usuario);
                    localStorage.setItem('usuarios', JSON.stringify(usuarios));
                    
                    // Guardar email en sessionStorage para mantener la sesión
                    sessionStorage.setItem('currentUser', usuario.email);
                    
                    setTimeout(() => {
                        try {
                            window.location.href = 'perfil.html';
                        } catch (error) {
                            console.error('Error al redirigir:', error);
                            alert('Hubo un problema al crear la cuenta. Por favor, inténtalo de nuevo.');
                            submitButton.disabled = false;
                            submitButton.textContent = originalText;
                        }
                    }, 1000);
                }
            }
        });
    }
    
    // Validación del formulario de inicio de sesión
    const loginForm = document.getElementById('login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validar campos
            let isValid = true;
            
            // Validar email
            const email = document.getElementById('email');
            if (email.value.trim() === '') {
                showError(email, 'El correo electrónico es obligatorio');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError(email, 'Ingresa un correo electrónico válido');
                isValid = false;
            } else {
                showSuccess(email);
            }
            
            // Validar contraseña
            const password = document.getElementById('password');
            if (password.value === '') {
                showError(password, 'La contraseña es obligatoria');
                isValid = false;
            } else {
                showSuccess(password);
            }
            
            // Si todo es válido, enviar el formulario
            if (isValid) {
                const submitButton = loginForm.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                
                submitButton.disabled = true;
                submitButton.textContent = 'Iniciando sesión...';
                
                const emailValue = email.value.trim();
                const passwordValue = password.value;
                
                // Verificar credenciales en la base de datos si está disponible
                if (dbInitialized && typeof DB !== 'undefined') {
                    DB.verificarCredenciales(emailValue, passwordValue)
                        .then(usuario => {
                            console.log('Inicio de sesión exitoso:', usuario);
                            
                            // Guardar email en sessionStorage para mantener la sesión
                            sessionStorage.setItem('currentUser', usuario.email);
                            
                            // Redirigir a la página de perfil
                            setTimeout(() => {
                                try {
                                    window.location.href = 'perfil.html';
                                } catch (error) {
                                    console.error('Error al redirigir:', error);
                                    alert('Hubo un problema al iniciar sesión. Por favor, inténtalo de nuevo.');
                                    submitButton.disabled = false;
                                    submitButton.textContent = originalText;
                                }
                            }, 1000);
                        })
                        .catch(error => {
                            console.error('Error al iniciar sesión:', error);
                            alert(error || 'Credenciales incorrectas. Por favor, inténtalo de nuevo.');
                            submitButton.disabled = false;
                            submitButton.textContent = originalText;
                        });
                } else {
                    // Modo sin conexión (simulación)
                    console.log('Inicio de sesión en modo sin conexión');
                    
                    // Verificar en localStorage para simular persistencia
                    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
                    const usuario = usuarios.find(u => u.email === emailValue && u.password === passwordValue);
                    
                    if (usuario) {
                        // Guardar email en sessionStorage para mantener la sesión
                        sessionStorage.setItem('currentUser', usuario.email);
                        
                        setTimeout(() => {
                            try {
                                window.location.href = 'perfil.html';
                            } catch (error) {
                                console.error('Error al redirigir:', error);
                                alert('Hubo un problema al iniciar sesión. Por favor, inténtalo de nuevo.');
                                submitButton.disabled = false;
                                submitButton.textContent = originalText;
                            }
                        }, 1000);
                    } else {
                        setTimeout(() => {
                            alert('Credenciales incorrectas. Por favor, inténtalo de nuevo.');
                            submitButton.disabled = false;
                            submitButton.textContent = originalText;
                        }, 1000);
                    }
                }
            }
        });
    }
    
    // Función para mostrar error en un campo
    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        formGroup.classList.add('error');
        formGroup.classList.remove('success');
        
        // Verificar si ya existe un mensaje de error
        let errorMessage = formGroup.querySelector('.error-message');
        
        if (!errorMessage) {
            errorMessage = document.createElement('div');
            errorMessage.className = 'error-message';
            formGroup.appendChild(errorMessage);
        }
        
        errorMessage.textContent = message;
    }
    
    // Función para mostrar éxito en un campo
    function showSuccess(input) {
        const formGroup = input.closest('.form-group');
        formGroup.classList.remove('error');
        formGroup.classList.add('success');
        
        // Eliminar mensaje de error si existe
        const errorMessage = formGroup.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }
    
    // Función para validar email
    function isValidEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
});