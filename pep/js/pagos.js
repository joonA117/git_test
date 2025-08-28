document.addEventListener('DOMContentLoaded', function() {
    // Inicializar menús y navegación
    initMenus();
    
    // Inicializar tabs
    initTabs();
    
    // Inicializar funcionalidades de pagos
    initPaymentMethods();
    initTransactions();
    initBilling();
    
    // Inicializar modales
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
        
        // Botón para cerrar menú móvil
        const closeMenu = document.querySelector('.close-menu');
        if (closeMenu) {
            closeMenu.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        }
    }
}

/**
 * Inicializa las tabs de la página de pagos
 */
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase activa de todos los botones
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Añadir clase activa al botón clickeado
            this.classList.add('active');
            
            // Ocultar todos los contenidos
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Mostrar el contenido correspondiente
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

/**
 * Inicializa las funcionalidades de métodos de pago
 */
function initPaymentMethods() {
    // Botones para establecer método predeterminado
    const defaultButtons = document.querySelectorAll('.payment-method-actions .btn-icon[title="Establecer como predeterminada"]');
    defaultButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Obtener el método de pago actual
            const paymentMethod = this.closest('.payment-method-item');
            const paymentMethodName = paymentMethod.querySelector('h3').textContent;
            
            // Eliminar badge predeterminado de todos los métodos
            document.querySelectorAll('.default-badge').forEach(badge => badge.remove());
            
            // Actualizar botones
            document.querySelectorAll('.payment-method-actions .btn-icon[title="Establecer como predeterminada"]').forEach(btn => {
                btn.innerHTML = '<i class="far fa-star"></i>';
                btn.title = 'Establecer como predeterminada';
            });
            
            // Añadir badge al método seleccionado
            const infoDiv = paymentMethod.querySelector('.payment-method-info');
            const badge = document.createElement('span');
            badge.className = 'default-badge';
            badge.textContent = 'Predeterminada';
            infoDiv.appendChild(badge);
            
            // Eliminar el botón de establecer como predeterminada
            this.remove();
            
            // Mostrar notificación
            showNotification(`${paymentMethodName} establecida como método de pago predeterminado`, 'success');
        });
    });
    
    // Botones para editar método de pago
    const editButtons = document.querySelectorAll('.payment-method-actions .btn-icon[title="Editar"]');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const paymentMethod = this.closest('.payment-method-item');
            const paymentMethodName = paymentMethod.querySelector('h3').textContent;
            
            // Aquí se implementaría la lógica para editar el método de pago
            // Por ahora, solo mostramos una notificación
            showNotification(`Editando ${paymentMethodName}`, 'info');
            
            // Abrir modal de edición
            const modal = document.getElementById('payment-method-modal');
            const overlay = document.getElementById('overlay');
            const modalTitle = modal.querySelector('.modal-header h2');
            
            modalTitle.textContent = 'Editar Método de Pago';
            modal.classList.add('active');
            overlay.classList.add('active');
        });
    });
    
    // Botones para eliminar método de pago
    const deleteButtons = document.querySelectorAll('.payment-method-actions .btn-icon[title="Eliminar"]');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const paymentMethod = this.closest('.payment-method-item');
            const paymentMethodName = paymentMethod.querySelector('h3').textContent;
            
            // Confirmar eliminación
            if (confirm(`¿Estás seguro de que deseas eliminar ${paymentMethodName}?`)) {
                // Eliminar el método de pago con animación
                paymentMethod.style.opacity = '0';
                setTimeout(() => {
                    paymentMethod.style.height = '0';
                    paymentMethod.style.margin = '0';
                    paymentMethod.style.padding = '0';
                    paymentMethod.style.overflow = 'hidden';
                    
                    setTimeout(() => {
                        paymentMethod.remove();
                        
                        // Verificar si era el método predeterminado
                        const isDefault = paymentMethod.querySelector('.default-badge');
                        if (isDefault && document.querySelector('.payment-method-item')) {
                            // Establecer el primer método como predeterminado
                            const firstMethod = document.querySelector('.payment-method-item');
                            const firstMethodInfo = firstMethod.querySelector('.payment-method-info');
                            const badge = document.createElement('span');
                            badge.className = 'default-badge';
                            badge.textContent = 'Predeterminada';
                            firstMethodInfo.appendChild(badge);
                            
                            // Eliminar el botón de establecer como predeterminada
                            const defaultBtn = firstMethod.querySelector('.btn-icon[title="Establecer como predeterminada"]');
                            if (defaultBtn) defaultBtn.remove();
                        }
                    }, 300);
                }, 300);
                
                // Mostrar notificación
                showNotification(`${paymentMethodName} eliminado correctamente`, 'success');
            }
        });
    });
    
    // Botón para añadir método de pago
    const addPaymentMethodBtn = document.getElementById('add-payment-method');
    if (addPaymentMethodBtn) {
        addPaymentMethodBtn.addEventListener('click', function() {
            const modal = document.getElementById('payment-method-modal');
            const overlay = document.getElementById('overlay');
            const modalTitle = modal.querySelector('.modal-header h2');
            
            // Resetear formulario
            const cardForm = document.getElementById('card-form');
            if (cardForm) cardForm.reset();
            
            modalTitle.textContent = 'Añadir Método de Pago';
            modal.classList.add('active');
            overlay.classList.add('active');
        });
    }
}

/**
 * Inicializa las funcionalidades de transacciones
 */
function initTransactions() {
    // Filtro de transacciones
    const transactionFilter = document.getElementById('transaction-filter');
    if (transactionFilter) {
        transactionFilter.addEventListener('change', function() {
            filterTransactions(this.value);
        });
    }
    
    // Aplicar filtro por fecha
    const applyFilterBtn = document.getElementById('apply-filter');
    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', function() {
            const dateFrom = document.getElementById('date-from').value;
            const dateTo = document.getElementById('date-to').value;
            
            if (!dateFrom && !dateTo) {
                showNotification('Por favor, selecciona al menos una fecha', 'warning');
                return;
            }
            
            // Aquí se implementaría la lógica para filtrar por fecha
            // Por ahora, solo mostramos una notificación
            showNotification(`Filtrando transacciones desde ${dateFrom || 'inicio'} hasta ${dateTo || 'hoy'}`, 'info');
        });
    }
    
    // Ver detalles de transacción
    const viewDetailsButtons = document.querySelectorAll('.transaction-actions .btn-icon[title="Ver detalles"]');
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const transactionItem = this.closest('.transaction-item');
            const transactionId = transactionItem.querySelector('.transaction-id').textContent;
            const transactionStatus = transactionItem.querySelector('.transaction-amount').classList.contains('completed') ? 'completed' : 
                                     transactionItem.querySelector('.transaction-amount').classList.contains('pending') ? 'pending' : 'refunded';
            
            // Abrir modal de detalles
            const modal = document.getElementById('transaction-details-modal');
            const overlay = document.getElementById('overlay');
            
            // Actualizar estado en el modal
            const statusDiv = modal.querySelector('.transaction-status');
            statusDiv.className = 'transaction-status ' + transactionStatus;
            
            if (transactionStatus === 'completed') {
                statusDiv.innerHTML = '<i class="fas fa-check-circle"></i><h3>Pago Completado</h3><p>15 de junio de 2023, 14:30</p>';
            } else if (transactionStatus === 'pending') {
                statusDiv.innerHTML = '<i class="fas fa-clock"></i><h3>Pago Pendiente</h3><p>10 de junio de 2023, 09:15</p>';
            } else {
                statusDiv.innerHTML = '<i class="fas fa-undo"></i><h3>Pago Reembolsado</h3><p>5 de junio de 2023, 11:45</p>';
            }
            
            modal.classList.add('active');
            overlay.classList.add('active');
        });
    });
    
    // Descargar factura
    const downloadInvoiceButtons = document.querySelectorAll('.transaction-actions .btn-icon[title="Descargar factura"]');
    downloadInvoiceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const transactionItem = this.closest('.transaction-item');
            const transactionId = transactionItem.querySelector('.transaction-id').textContent.split(': ')[1];
            
            // Aquí se implementaría la lógica para descargar la factura
            // Por ahora, solo mostramos una notificación
            showNotification(`Descargando factura ${transactionId}`, 'info');
        });
    });
    
    // Paginación
    const paginationButtons = document.querySelectorAll('.pagination-btn');
    paginationButtons.forEach(button => {
        if (!button.disabled) {
            button.addEventListener('click', function() {
                // Remover clase activa de todos los botones
                paginationButtons.forEach(btn => btn.classList.remove('active'));
                
                // Añadir clase activa al botón clickeado
                this.classList.add('active');
                
                // Aquí se implementaría la lógica para cargar la página correspondiente
                // Por ahora, solo mostramos una notificación
                const page = this.textContent;
                showNotification(`Cargando página ${page}`, 'info');
            });
        }
    });
}

/**
 * Inicializa las funcionalidades de facturación
 */
function initBilling() {
    // Botón para editar información de facturación
    const editBillingBtn = document.getElementById('edit-billing-info');
    if (editBillingBtn) {
        editBillingBtn.addEventListener('click', function() {
            const modal = document.getElementById('edit-billing-modal');
            const overlay = document.getElementById('overlay');
            
            modal.classList.add('active');
            overlay.classList.add('active');
        });
    }
    
    // Guardar cambios en información de facturación
    const saveBillingBtn = document.getElementById('save-billing-info');
    if (saveBillingBtn) {
        saveBillingBtn.addEventListener('click', function() {
            // Aquí se implementaría la lógica para guardar los cambios
            // Por ahora, solo cerramos el modal y mostramos una notificación
            const modal = document.getElementById('edit-billing-modal');
            const overlay = document.getElementById('overlay');
            
            modal.classList.remove('active');
            overlay.classList.remove('active');
            
            showNotification('Información de facturación actualizada correctamente', 'success');
            
            // Actualizar la información mostrada
            updateBillingInfo();
        });
    }
    
    // Cancelar edición de información de facturación
    const cancelBillingBtn = document.getElementById('cancel-billing-edit');
    if (cancelBillingBtn) {
        cancelBillingBtn.addEventListener('click', function() {
            const modal = document.getElementById('edit-billing-modal');
            const overlay = document.getElementById('overlay');
            
            modal.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
    
    // Toggles de preferencias de facturación
    const preferencesToggles = document.querySelectorAll('.billing-preferences .toggle input');
    preferencesToggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const preferenceTitle = this.closest('.preference-item').querySelector('h4').textContent;
            const status = this.checked ? 'activada' : 'desactivada';
            
            // Aquí se implementaría la lógica para guardar la preferencia
            // Por ahora, solo mostramos una notificación
            showNotification(`Preferencia "${preferenceTitle}" ${status}`, 'info');
        });
    });
}

/**
 * Inicializa los modales
 */
function initModals() {
    const overlay = document.getElementById('overlay');
    const closeButtons = document.querySelectorAll('.close-modal');
    
    // Cerrar modales al hacer clic en el botón de cerrar
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('active');
            overlay.classList.remove('active');
        });
    });
    
    // Cerrar modales al hacer clic en el overlay
    if (overlay) {
        overlay.addEventListener('click', function() {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
            });
            overlay.classList.remove('active');
        });
    }
    
    // Inicializar modal de método de pago
    initPaymentMethodModal();
    
    // Inicializar modal de detalles de transacción
    initTransactionDetailsModal();
}

/**
 * Inicializa el modal de método de pago
 */
function initPaymentMethodModal() {
    // Tabs de método de pago
    const methodTabButtons = document.querySelectorAll('.method-tab-btn');
    const methodForms = document.querySelectorAll('.payment-method-form');
    
    methodTabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase activa de todos los botones
            methodTabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Añadir clase activa al botón clickeado
            this.classList.add('active');
            
            // Ocultar todos los formularios
            methodForms.forEach(form => form.classList.remove('active'));
            
            // Mostrar el formulario correspondiente
            const methodId = this.getAttribute('data-method');
            document.getElementById(`${methodId}-form`).classList.add('active');
        });
    });
    
    // Formateo de número de tarjeta
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            // Eliminar espacios y caracteres no numéricos
            let value = this.value.replace(/\s+/g, '').replace(/\D/g, '');
            
            // Añadir espacios cada 4 dígitos
            if (value.length > 0) {
                value = value.match(new RegExp('.{1,4}', 'g')).join(' ');
            }
            
            // Actualizar valor
            this.value = value;
            
            // Detectar tipo de tarjeta
            detectCardType(value.replace(/\s+/g, ''));
        });
    }
    
    // Formateo de fecha de expiración
    const expiryDateInput = document.getElementById('expiry-date');
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function(e) {
            // Eliminar caracteres no numéricos
            let value = this.value.replace(/\D/g, '');
            
            // Formatear como MM/AA
            if (value.length > 0) {
                if (value.length > 2) {
                    value = value.substring(0, 2) + '/' + value.substring(2, 4);
                }
            }
            
            // Actualizar valor
            this.value = value;
        });
    }
    
    // Guardar método de pago
    const savePaymentMethodBtn = document.getElementById('save-payment-method');
    if (savePaymentMethodBtn) {
        savePaymentMethodBtn.addEventListener('click', function() {
            const activeForm = document.querySelector('.payment-method-form.active');
            
            if (activeForm.id === 'card-form') {
                // Validar formulario de tarjeta
                const cardNumber = document.getElementById('card-number').value;
                const cardName = document.getElementById('card-name').value;
                const expiryDate = document.getElementById('expiry-date').value;
                const cvv = document.getElementById('cvv').value;
                
                if (!cardNumber || !cardName || !expiryDate || !cvv) {
                    showNotification('Por favor, completa todos los campos', 'error');
                    return;
                }
                
                // Aquí se implementaría la lógica para guardar la tarjeta
                // Por ahora, solo cerramos el modal y mostramos una notificación
                const modal = document.getElementById('payment-method-modal');
                const overlay = document.getElementById('overlay');
                
                modal.classList.remove('active');
                overlay.classList.remove('active');
                
                showNotification('Tarjeta añadida correctamente', 'success');
                
                // Simular la adición de la tarjeta a la lista
                addCardToList(cardNumber, expiryDate);
            } else {
                // Formulario de PayPal
                showNotification('Esta funcionalidad no está disponible en la demostración', 'info');
            }
        });
    }
    
    // Cancelar añadir método de pago
    const cancelPaymentMethodBtn = document.getElementById('cancel-payment-method');
    if (cancelPaymentMethodBtn) {
        cancelPaymentMethodBtn.addEventListener('click', function() {
            const modal = document.getElementById('payment-method-modal');
            const overlay = document.getElementById('overlay');
            
            modal.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
    
    // Botón de PayPal
    const paypalBtn = document.querySelector('.paypal-btn');
    if (paypalBtn) {
        paypalBtn.addEventListener('click', function() {
            // Aquí se implementaría la redirección a PayPal
            // Por ahora, solo mostramos una notificación
            showNotification('Redirigiendo a PayPal...', 'info');
        });
    }
}

/**
 * Inicializa el modal de detalles de transacción
 */
function initTransactionDetailsModal() {
    // Botón para descargar factura
    const downloadInvoiceBtn = document.getElementById('download-invoice');
    if (downloadInvoiceBtn) {
        downloadInvoiceBtn.addEventListener('click', function() {
            // Aquí se implementaría la lógica para descargar la factura
            // Por ahora, solo mostramos una notificación
            showNotification('Descargando factura...', 'info');
        });
    }
    
    // Botón para cerrar detalles
    const closeDetailsBtn = document.getElementById('close-details');
    if (closeDetailsBtn) {
        closeDetailsBtn.addEventListener('click', function() {
            const modal = document.getElementById('transaction-details-modal');
            const overlay = document.getElementById('overlay');
            
            modal.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
}

/**
 * Filtra las transacciones según el criterio seleccionado
 * @param {string} filter - Criterio de filtrado
 */
function filterTransactions(filter) {
    const transactionItems = document.querySelectorAll('.transaction-item');
    
    transactionItems.forEach(item => {
        const status = item.querySelector('.transaction-amount').classList;
        
        if (filter === 'all') {
            item.style.display = 'flex';
        } else if (filter === 'completed' && status.contains('completed')) {
            item.style.display = 'flex';
        } else if (filter === 'pending' && status.contains('pending')) {
            item.style.display = 'flex';
        } else if (filter === 'refunded' && status.contains('refunded')) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
    
    showNotification(`Mostrando transacciones: ${getFilterName(filter)}`, 'info');
}

/**
 * Obtiene el nombre del filtro para mostrar en notificaciones
 * @param {string} filter - Código del filtro
 * @returns {string} - Nombre del filtro
 */
function getFilterName(filter) {
    switch (filter) {
        case 'all': return 'Todas';
        case 'completed': return 'Completadas';
        case 'pending': return 'Pendientes';
        case 'refunded': return 'Reembolsadas';
        default: return filter;
    }
}

/**
 * Detecta el tipo de tarjeta según el número
 * @param {string} number - Número de tarjeta
 */
function detectCardType(number) {
    const cardTypeIcon = document.querySelector('.card-type-icon');
    
    if (!cardTypeIcon) return;
    
    // Limpiar clases anteriores
    cardTypeIcon.className = 'card-type-icon';
    
    // Detectar tipo de tarjeta
    if (/^4/.test(number)) {
        cardTypeIcon.style.backgroundImage = 'url("../img/visa.svg")';
    } else if (/^5[1-5]/.test(number)) {
        cardTypeIcon.style.backgroundImage = 'url("../img/mastercard.svg")';
    } else if (/^3[47]/.test(number)) {
        cardTypeIcon.style.backgroundImage = 'url("../img/amex.svg")';
    } else {
        cardTypeIcon.style.backgroundImage = '';
    }
}

/**
 * Añade una tarjeta a la lista de métodos de pago
 * @param {string} cardNumber - Número de tarjeta
 * @param {string} expiryDate - Fecha de expiración
 */
function addCardToList(cardNumber, expiryDate) {
    const paymentMethodsList = document.querySelector('.payment-methods-list');
    
    if (!paymentMethodsList) return;
    
    // Obtener los últimos 4 dígitos
    const lastDigits = cardNumber.replace(/\s+/g, '').slice(-4);
    
    // Determinar el tipo de tarjeta
    let cardType = 'visa';
    if (/^5[1-5]/.test(cardNumber.replace(/\s+/g, ''))) {
        cardType = 'mastercard';
    } else if (/^3[47]/.test(cardNumber.replace(/\s+/g, ''))) {
        cardType = 'amex';
    }
    
    // Crear elemento de método de pago
    const paymentMethodItem = document.createElement('div');
    paymentMethodItem.className = 'payment-method-item';
    paymentMethodItem.innerHTML = `
        <div class="payment-method-icon ${cardType}"></div>
        <div class="payment-method-info">
            <h3>${cardType.charAt(0).toUpperCase() + cardType.slice(1)} terminada en ${lastDigits}</h3>
            <p>Expira: ${expiryDate}</p>
        </div>
        <div class="payment-method-actions">
            <button class="btn-icon" title="Establecer como predeterminada"><i class="far fa-star"></i></button>
            <button class="btn-icon" title="Editar"><i class="fas fa-edit"></i></button>
            <button class="btn-icon" title="Eliminar"><i class="fas fa-trash"></i></button>
        </div>
    `;
    
    // Añadir a la lista con animación
    paymentMethodItem.style.opacity = '0';
    paymentMethodsList.appendChild(paymentMethodItem);
    
    setTimeout(() => {
        paymentMethodItem.style.opacity = '1';
    }, 10);
    
    // Añadir eventos a los botones
    const defaultButton = paymentMethodItem.querySelector('.btn-icon[title="Establecer como predeterminada"]');
    const editButton = paymentMethodItem.querySelector('.btn-icon[title="Editar"]');
    const deleteButton = paymentMethodItem.querySelector('.btn-icon[title="Eliminar"]');
    
    if (defaultButton) {
        defaultButton.addEventListener('click', function() {
            // Obtener el método de pago actual
            const paymentMethod = this.closest('.payment-method-item');
            const paymentMethodName = paymentMethod.querySelector('h3').textContent;
            
            // Eliminar badge predeterminado de todos los métodos
            document.querySelectorAll('.default-badge').forEach(badge => badge.remove());
            
            // Actualizar botones
            document.querySelectorAll('.payment-method-actions .btn-icon[title="Establecer como predeterminada"]').forEach(btn => {
                btn.innerHTML = '<i class="far fa-star"></i>';
                btn.title = 'Establecer como predeterminada';
            });
            
            // Añadir badge al método seleccionado
            const infoDiv = paymentMethod.querySelector('.payment-method-info');
            const badge = document.createElement('span');
            badge.className = 'default-badge';
            badge.textContent = 'Predeterminada';
            infoDiv.appendChild(badge);
            
            // Eliminar el botón de establecer como predeterminada
            this.remove();
            
            // Mostrar notificación
            showNotification(`${paymentMethodName} establecida como método de pago predeterminado`, 'success');
        });
    }
    
    if (editButton) {
        editButton.addEventListener('click', function() {
            const paymentMethod = this.closest('.payment-method-item');
            const paymentMethodName = paymentMethod.querySelector('h3').textContent;
            
            // Aquí se implementaría la lógica para editar el método de pago
            // Por ahora, solo mostramos una notificación
            showNotification(`Editando ${paymentMethodName}`, 'info');
            
            // Abrir modal de edición
            const modal = document.getElementById('payment-method-modal');
            const overlay = document.getElementById('overlay');
            const modalTitle = modal.querySelector('.modal-header h2');
            
            modalTitle.textContent = 'Editar Método de Pago';
            modal.classList.add('active');
            overlay.classList.add('active');
        });
    }
    
    if (deleteButton) {
        deleteButton.addEventListener('click', function() {
            const paymentMethod = this.closest('.payment-method-item');
            const paymentMethodName = paymentMethod.querySelector('h3').textContent;
            
            // Confirmar eliminación
            if (confirm(`¿Estás seguro de que deseas eliminar ${paymentMethodName}?`)) {
                // Eliminar el método de pago con animación
                paymentMethod.style.opacity = '0';
                setTimeout(() => {
                    paymentMethod.style.height = '0';
                    paymentMethod.style.margin = '0';
                    paymentMethod.style.padding = '0';
                    paymentMethod.style.overflow = 'hidden';
                    
                    setTimeout(() => {
                        paymentMethod.remove();
                        
                        // Verificar si era el método predeterminado
                        const isDefault = paymentMethod.querySelector('.default-badge');
                        if (isDefault && document.querySelector('.payment-method-item')) {
                            // Establecer el primer método como predeterminado
                            const firstMethod = document.querySelector('.payment-method-item');
                            const firstMethodInfo = firstMethod.querySelector('.payment-method-info');
                            const badge = document.createElement('span');
                            badge.className = 'default-badge';
                            badge.textContent = 'Predeterminada';
                            firstMethodInfo.appendChild(badge);
                            
                            // Eliminar el botón de establecer como predeterminada
                            const defaultBtn = firstMethod.querySelector('.btn-icon[title="Establecer como predeterminada"]');
                            if (defaultBtn) defaultBtn.remove();
                        }
                    }, 300);
                }, 300);
                
                // Mostrar notificación
                showNotification(`${paymentMethodName} eliminado correctamente`, 'success');
            }
        });
    }
}

/**
 * Actualiza la información de facturación mostrada
 */
function updateBillingInfo() {
    // Obtener valores del formulario
    const name = document.getElementById('billing-name').value;
    const dni = document.getElementById('billing-dni').value;
    const email = document.getElementById('billing-email').value;
    const phone = document.getElementById('billing-phone').value;
    const address = document.getElementById('billing-address').value;
    const city = document.getElementById('billing-city').value;
    const postal = document.getElementById('billing-postal').value;
    const country = document.getElementById('billing-country');
    const countryText = country.options[country.selectedIndex].text;
    
    // Actualizar valores mostrados
    document.querySelector('.billing-field:nth-child(1) .field-value').textContent = name;
    document.querySelector('.billing-field:nth-child(2) .field-value').textContent = dni;
    document.querySelector('.billing-field:nth-child(3) .field-value').textContent = email;
    document.querySelector('.billing-field:nth-child(4) .field-value').textContent = phone;
    
    document.querySelector('.billing-section:nth-child(2) .billing-field:nth-child(1) .field-value').textContent = address;
    document.querySelector('.billing-section:nth-child(2) .billing-field:nth-child(2) .field-value').textContent = city;
    document.querySelector('.billing-section:nth-child(2) .billing-field:nth-child(3) .field-value').textContent = postal;
    document.querySelector('.billing-section:nth-child(2) .billing-field:nth-child(4) .field-value').textContent = countryText;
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