/**
 * Sistema de autenticación para PetGuardian
 * Este archivo maneja la verificación de sesión y redirección en todas las páginas
 */

document.addEventListener('DOMContentLoaded', function() {
    // Verificar si hay un usuario en sesión
    const currentUserEmail = sessionStorage.getItem('currentUser');
    const isAuthPage = window.location.pathname.includes('login.html') || 
                       window.location.pathname.includes('registro.html');
    const isIndexPage = window.location.pathname.endsWith('index.html') || 
                       window.location.pathname.endsWith('pep/') || 
                       window.location.pathname.endsWith('/');
    
    // Actualizar la interfaz según el estado de autenticación
    updateInterface(currentUserEmail);
    
    // Redirigir según el estado de autenticación y la página actual
    if (currentUserEmail) {
        // Usuario autenticado
        if (isAuthPage) {
            // Si está en página de login/registro, redirigir a perfil
            window.location.href = 'perfil.html';
        }
    } else {
        // Usuario no autenticado
        if (!isAuthPage && !isIndexPage) {
            // Si no está en página de autenticación ni en index, redirigir a login
            window.location.href = 'login.html';
        }
    }
    
    // Añadir evento para cerrar sesión
    document.addEventListener('click', function(event) {
        if (event.target.matches('.logout-btn') || event.target.closest('.logout-btn')) {
            cerrarSesion();
        }
    });
});

/**
 * Actualiza la interfaz según el estado de autenticación
 * @param {string} userEmail - Email del usuario autenticado o null
 */
function updateInterface(userEmail) {
    const authButtons = document.querySelector('.auth-buttons');
    const userMenu = document.querySelector('.user-menu');
    
    if (userEmail) {
        // Usuario autenticado
        if (authButtons) {
            authButtons.style.display = 'none';
        }
        
        // Verificar si el módulo de base de datos está disponible
        if (typeof DB !== 'undefined') {
            DB.init().then(() => {
                return DB.obtenerUsuarioPorEmail(userEmail);
            }).then(usuario => {
                if (usuario) {
                    actualizarMenuUsuario(usuario);
                }
            }).catch(error => {
                console.error('Error al cargar datos del usuario:', error);
            });
        } else {
            // Modo sin conexión (simulación)
            const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
            const usuario = usuarios.find(u => u.email === userEmail);
            
            if (usuario) {
                actualizarMenuUsuario(usuario);
            }
        }
        
        // Mostrar menú de usuario si existe
        if (userMenu) {
            userMenu.style.display = 'flex';
        }
        
        // Actualizar enlaces de navegación para usuarios autenticados
        actualizarNavegacion(true);
    } else {
        // Usuario no autenticado
        if (authButtons) {
            authButtons.style.display = 'flex';
        }
        
        if (userMenu) {
            userMenu.style.display = 'none';
        }
        
        // Actualizar enlaces de navegación para usuarios no autenticados
        actualizarNavegacion(false);
    }
}

/**
 * Actualiza el menú de usuario con los datos del usuario autenticado
 * @param {Object} usuario - Datos del usuario
 */
function actualizarMenuUsuario(usuario) {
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
}

/**
 * Actualiza los enlaces de navegación según el estado de autenticación
 * @param {boolean} isAuthenticated - Indica si el usuario está autenticado
 */
function actualizarNavegacion(isAuthenticated) {
    const mainNav = document.querySelector('.main-nav ul');
    
    if (mainNav) {
        if (isAuthenticated) {
            // Enlaces para usuarios autenticados
            mainNav.innerHTML = `
                <li><a href="index.html">Inicio</a></li>
                <li><a href="perfil.html">Mi Perfil</a></li>
                <li><a href="mis-mascotas.html">Mis Mascotas</a></li>
                <li><a href="reservas.html">Reservas</a></li>
                <li><a href="monitoreo.html">Dashboard</a></li>
                <li><a href="chat.html">Mensajes</a></li>
            `;
        } else {
            // Enlaces para usuarios no autenticados (en páginas públicas)
            const isIndexPage = window.location.pathname.endsWith('index.html') || 
                               window.location.pathname.endsWith('pep/') || 
                               window.location.pathname.endsWith('/');
            
            if (isIndexPage) {
                mainNav.innerHTML = `
                    <li><a href="#inicio">Inicio</a></li>
                    <li><a href="#servicios">Servicios</a></li>
                    <li><a href="#como-funciona">Cómo Funciona</a></li>
                    <li><a href="#testimonios">Testimonios</a></li>
                    <li><a href="#contacto">Contacto</a></li>
                `;
            }
        }
    }
}

/**
 * Cierra la sesión del usuario
 */
function cerrarSesion() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}