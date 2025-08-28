document.addEventListener('DOMContentLoaded', function() {
    // Inicializar la autenticación
    initAuth();
    
    // Inicializar la interfaz de usuario
    initUI();
    
    // Inicializar los filtros
    initFilters();
    
    // Cargar los cuidadores (simulado)
    loadCaregivers();
});

// Inicializar elementos de la interfaz de usuario
function initUI() {
    // Inicializar el menú de usuario
    const userMenuToggle = document.querySelector('.user-menu-toggle');
    const userDropdown = document.querySelector('.user-dropdown');
    
    if (userMenuToggle && userDropdown) {
        userMenuToggle.addEventListener('click', function() {
            userDropdown.classList.toggle('active');
        });
        
        // Cerrar el menú cuando se hace clic fuera
        document.addEventListener('click', function(event) {
            if (!userMenuToggle.contains(event.target) && !userDropdown.contains(event.target)) {
                userDropdown.classList.remove('active');
            }
        });
    }
    
    // Inicializar el menú móvil
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }
    
    // Inicializar botones de acción de cuidadores
    initCaregiverActions();
}

// Inicializar los filtros de búsqueda
function initFilters() {
    const filterForm = document.getElementById('filter-form');
    
    if (filterForm) {
        // Manejar el envío del formulario de filtros
        filterForm.addEventListener('submit', function(event) {
            event.preventDefault();
            applyFilters();
        });
        
        // Manejar el reseteo del formulario
        filterForm.addEventListener('reset', function() {
            setTimeout(() => {
                applyFilters();
            }, 10);
        });
        
        // Inicializar selectores
        const serviceType = document.getElementById('service-type');
        const petType = document.getElementById('pet-type');
        const sortBy = document.getElementById('sort-by');
        
        if (serviceType) {
            serviceType.addEventListener('change', applyFilters);
        }
        
        if (petType) {
            petType.addEventListener('change', applyFilters);
        }
        
        if (sortBy) {
            sortBy.addEventListener('change', applySorting);
        }
        
        // Inicializar filtros de valoración
        const ratingInputs = document.querySelectorAll('input[name="rating"]');
        ratingInputs.forEach(input => {
            input.addEventListener('change', applyFilters);
        });
        
        // Inicializar filtros de características
        const featureInputs = document.querySelectorAll('input[name="features"]');
        featureInputs.forEach(input => {
            input.addEventListener('change', applyFilters);
        });
    }
}

// Aplicar filtros a los resultados
function applyFilters() {
    // En una aplicación real, esto enviaría una solicitud al servidor
    // o filtraría los datos localmente
    
    // Simulamos un tiempo de carga
    showLoading();
    
    setTimeout(() => {
        // Obtener valores de los filtros
        const serviceType = document.getElementById('service-type').value;
        const petType = document.getElementById('pet-type').value;
        const location = document.getElementById('location').value;
        const startDate = document.getElementById('start-date').value;
        const endDate = document.getElementById('end-date').value;
        const rating = document.querySelector('input[name="rating"]:checked').value;
        
        // Obtener características seleccionadas
        const selectedFeatures = [];
        document.querySelectorAll('input[name="features"]:checked').forEach(input => {
            selectedFeatures.push(input.value);
        });
        
        console.log('Filtros aplicados:', {
            serviceType,
            petType,
            location,
            dateRange: { start: startDate, end: endDate },
            rating,
            features: selectedFeatures
        });
        
        // Actualizar el contador de resultados (simulado)
        const resultCount = Math.floor(Math.random() * 10) + 5; // Entre 5 y 14 resultados
        document.getElementById('result-count').textContent = resultCount;
        
        // En una aplicación real, aquí actualizaríamos la lista de cuidadores
        // basándonos en los filtros aplicados
        
        hideLoading();
        
        // Mostrar notificación
        showNotification('Filtros aplicados correctamente', 'success');
    }, 500);
}

// Aplicar ordenamiento a los resultados
function applySorting() {
    // En una aplicación real, esto ordenaría los resultados
    // según el criterio seleccionado
    
    const sortBy = document.getElementById('sort-by').value;
    console.log('Ordenando por:', sortBy);
    
    // Simulamos un tiempo de carga
    showLoading();
    
    setTimeout(() => {
        // En una aplicación real, aquí reordenaríamos la lista de cuidadores
        hideLoading();
        
        // Mostrar notificación
        showNotification('Resultados ordenados por ' + getSortName(sortBy), 'info');
    }, 300);
}

// Obtener el nombre legible del criterio de ordenación
function getSortName(sortValue) {
    const sortNames = {
        'relevance': 'relevancia',
        'rating-desc': 'mayor valoración',
        'price-asc': 'precio (menor a mayor)',
        'price-desc': 'precio (mayor a menor)',
        'distance': 'distancia'
    };
    
    return sortNames[sortValue] || sortValue;
}

// Cargar los cuidadores (simulado)
function loadCaregivers() {
    // En una aplicación real, esto cargaría los datos desde una API
    // Por ahora, usamos los datos estáticos del HTML
    
    // Inicializar la paginación
    initPagination();
}

// Inicializar la paginación
function initPagination() {
    const paginationButtons = document.querySelectorAll('.pagination-btn');
    
    paginationButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Eliminar la clase activa de todos los botones
            paginationButtons.forEach(btn => btn.classList.remove('active'));
            
            // Añadir la clase activa al botón clicado
            this.classList.add('active');
            
            // En una aplicación real, aquí cargaríamos la página correspondiente
            const page = this.textContent;
            
            if (page !== '') {
                console.log('Cambiando a la página:', page);
                
                // Simulamos un tiempo de carga
                showLoading();
                
                setTimeout(() => {
                    // En una aplicación real, aquí actualizaríamos la lista de cuidadores
                    // con los de la página seleccionada
                    hideLoading();
                }, 500);
            }
        });
    });
}

// Inicializar botones de acción de cuidadores
function initCaregiverActions() {
    // Botones de reserva
    const reserveButtons = document.querySelectorAll('.caregiver-actions .btn-primary');
    
    reserveButtons.forEach(button => {
        button.addEventListener('click', function() {
            const caregiverCard = this.closest('.caregiver-card');
            const caregiverName = caregiverCard.querySelector('h3').textContent;
            
            // En una aplicación real, aquí redirigimos a la página de reserva
            // o abrimos un modal para completar la reserva
            console.log('Reservando con:', caregiverName);
            
            // Mostrar notificación
            showNotification(`Iniciando reserva con ${caregiverName}`, 'success');
            
            // Redirigir a la página de reservas (simulado)
            setTimeout(() => {
                // window.location.href = 'reservas.html?new=true&caregiver=' + encodeURIComponent(caregiverName);
                showNotification('Esta funcionalidad estará disponible próximamente', 'info');
            }, 1000);
        });
    });
    
    // Botones de ver perfil
    const profileButtons = document.querySelectorAll('.caregiver-actions .btn-outline');
    
    profileButtons.forEach(button => {
        button.addEventListener('click', function() {
            const caregiverCard = this.closest('.caregiver-card');
            const caregiverName = caregiverCard.querySelector('h3').textContent;
            
            // En una aplicación real, aquí redirigimos al perfil del cuidador
            console.log('Viendo perfil de:', caregiverName);
            
            // Mostrar notificación
            showNotification(`Esta funcionalidad estará disponible próximamente`, 'info');
        });
    });
}

// Mostrar indicador de carga
function showLoading() {
    // Verificar si ya existe un indicador de carga
    let loader = document.querySelector('.search-loader');
    
    if (!loader) {
        // Crear el indicador de carga
        loader = document.createElement('div');
        loader.className = 'search-loader';
        loader.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        // Añadir estilos inline para el loader
        loader.style.position = 'fixed';
        loader.style.top = '50%';
        loader.style.left = '50%';
        loader.style.transform = 'translate(-50%, -50%)';
        loader.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        loader.style.color = 'white';
        loader.style.padding = '20px';
        loader.style.borderRadius = '10px';
        loader.style.zIndex = '1000';
        
        // Añadir al DOM
        document.body.appendChild(loader);
    }
}

// Ocultar indicador de carga
function hideLoading() {
    const loader = document.querySelector('.search-loader');
    
    if (loader) {
        loader.remove();
    }
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    // Crear el elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Añadir estilos inline para la notificación
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.padding = '10px 20px';
    notification.style.borderRadius = '5px';
    notification.style.zIndex = '1000';
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.3s ease';
    
    // Estilos según el tipo
    switch (type) {
        case 'success':
            notification.style.backgroundColor = '#4CAF50';
            notification.style.color = 'white';
            break;
        case 'error':
            notification.style.backgroundColor = '#F44336';
            notification.style.color = 'white';
            break;
        case 'warning':
            notification.style.backgroundColor = '#FFC107';
            notification.style.color = 'black';
            break;
        default: // info
            notification.style.backgroundColor = '#2196F3';
            notification.style.color = 'white';
    }
    
    // Añadir al DOM
    document.body.appendChild(notification);
    
    // Mostrar con animación
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 10);
    
    // Ocultar después de un tiempo
    setTimeout(() => {
        notification.style.opacity = '0';
        
        // Eliminar del DOM después de la animación
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}