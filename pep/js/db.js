// Configuración de la base de datos usando IndexedDB para almacenamiento local

const DB_NAME = 'petguardianDB';
const DB_VERSION = 1;
let db;

// Inicializar la base de datos
function initDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        
        request.onerror = (event) => {
            console.error('Error al abrir la base de datos:', event.target.error);
            reject('Error al abrir la base de datos');
        };
        
        request.onsuccess = (event) => {
            db = event.target.result;
            console.log('Base de datos inicializada correctamente');
            resolve(db);
        };
        
        // Crear las tablas si no existen
        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            
            // Tabla de usuarios
            if (!db.objectStoreNames.contains('usuarios')) {
                const usuariosStore = db.createObjectStore('usuarios', { keyPath: 'email' });
                usuariosStore.createIndex('por_tipo', 'tipo', { unique: false });
                console.log('Tabla de usuarios creada');
            }
            
            // Tabla de mascotas
            if (!db.objectStoreNames.contains('mascotas')) {
                const mascotasStore = db.createObjectStore('mascotas', { keyPath: 'id', autoIncrement: true });
                mascotasStore.createIndex('por_dueno', 'dueno_email', { unique: false });
                console.log('Tabla de mascotas creada');
            }
            
            // Tabla de reservas
            if (!db.objectStoreNames.contains('reservas')) {
                const reservasStore = db.createObjectStore('reservas', { keyPath: 'id', autoIncrement: true });
                reservasStore.createIndex('por_dueno', 'dueno_email', { unique: false });
                reservasStore.createIndex('por_cuidador', 'cuidador_email', { unique: false });
                console.log('Tabla de reservas creada');
            }
        };
    });
}

// Agregar un nuevo usuario
function agregarUsuario(usuario) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['usuarios'], 'readwrite');
        const store = transaction.objectStore('usuarios');
        
        // Verificar si el usuario ya existe
        const getRequest = store.get(usuario.email);
        
        getRequest.onsuccess = (event) => {
            if (event.target.result) {
                reject('El correo electrónico ya está registrado');
            } else {
                // Agregar el nuevo usuario
                const addRequest = store.add(usuario);
                
                addRequest.onsuccess = () => {
                    console.log('Usuario agregado correctamente');
                    resolve(usuario);
                };
                
                addRequest.onerror = (event) => {
                    console.error('Error al agregar usuario:', event.target.error);
                    reject('Error al agregar usuario');
                };
            }
        };
        
        getRequest.onerror = (event) => {
            console.error('Error al verificar usuario:', event.target.error);
            reject('Error al verificar usuario');
        };
    });
}

// Verificar credenciales de usuario
function verificarCredenciales(email, password) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['usuarios'], 'readonly');
        const store = transaction.objectStore('usuarios');
        const request = store.get(email);
        
        request.onsuccess = (event) => {
            const usuario = event.target.result;
            
            if (usuario && usuario.password === password) {
                // Eliminar la contraseña antes de devolver el objeto usuario
                const { password, ...usuarioSinPassword } = usuario;
                resolve(usuarioSinPassword);
            } else {
                reject('Credenciales incorrectas');
            }
        };
        
        request.onerror = (event) => {
            console.error('Error al verificar credenciales:', event.target.error);
            reject('Error al verificar credenciales');
        };
    });
}

// Obtener usuario por email
function obtenerUsuario(email) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['usuarios'], 'readonly');
        const store = transaction.objectStore('usuarios');
        const request = store.get(email);
        
        request.onsuccess = (event) => {
            const usuario = event.target.result;
            
            if (usuario) {
                // Eliminar la contraseña antes de devolver el objeto usuario
                const { password, ...usuarioSinPassword } = usuario;
                resolve(usuarioSinPassword);
            } else {
                reject('Usuario no encontrado');
            }
        };
        
        request.onerror = (event) => {
            console.error('Error al obtener usuario:', event.target.error);
            reject('Error al obtener usuario');
        };
    });
}

// Obtener todos los cuidadores
function obtenerCuidadores() {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['usuarios'], 'readonly');
        const store = transaction.objectStore('usuarios');
        const index = store.index('por_tipo');
        const request = index.getAll('cuidador');
        
        request.onsuccess = (event) => {
            const cuidadores = event.target.result;
            // Eliminar las contraseñas antes de devolver los objetos
            const cuidadoresSinPassword = cuidadores.map(cuidador => {
                const { password, ...cuidadorSinPassword } = cuidador;
                return cuidadorSinPassword;
            });
            resolve(cuidadoresSinPassword);
        };
        
        request.onerror = (event) => {
            console.error('Error al obtener cuidadores:', event.target.error);
            reject('Error al obtener cuidadores');
        };
    });
}

// Exportar funciones
const DB = {
    init: initDB,
    agregarUsuario,
    verificarCredenciales,
    obtenerUsuario,
    obtenerCuidadores
};

// Inicializar la base de datos al cargar el script
initDB().catch(error => console.error('Error al inicializar la base de datos:', error));