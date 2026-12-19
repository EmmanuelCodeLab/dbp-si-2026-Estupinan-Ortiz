// Coordenadas aproximadas del campus UTM en Portoviejo
const UTM = [-1.0447, -80.4559];

// Elementos HTML
const info = document.getElementById('info');
const estado = document.getElementById('estado');
const boton = document.getElementById('ubicar');

const coordenadas = document.getElementById('coordenadas');
const precision = document.getElementById('precision');
const distancia = document.getElementById('distancia');

// 1. Crear el mapa centrado en la UTM
const mapa = L.map('mapa').setView(UTM, 15);

// Cargar mapa de OpenStreetMap
const capa = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

L.tileLayer(capa, {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(mapa);

// Marcador de la UTM
L.marker(UTM)
    .addTo(mapa)
    .bindPopup('Universidad Técnica de Manabí');

// Variables para los marcadores
let marcadorUsuario = null;
let circuloPrecision = null;


// 2. Obtener ubicación del usuario
boton.addEventListener('click', () => {

    if (!('geolocation' in navigator)) {

        info.textContent = 'Geolocalización no disponible.';

        return;
    }

    boton.disabled = true;

    info.textContent = 'Obteniendo ubicación...';

    const opciones = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
        mostrarPosicion,
        mostrarError,
        opciones
    );

});


// 3. Mostrar posición del usuario
function mostrarPosicion(pos) {

    const {
        latitude,
        longitude,
        accuracy
    } = pos.coords;

    const yo = [latitude, longitude];

    // Mostrar coordenadas
    coordenadas.textContent =
        `Latitud: ${latitude.toFixed(6)} | Longitud: ${longitude.toFixed(6)}`;

    // Mostrar precisión
    precision.textContent =
        `Precisión: ${Math.round(accuracy)} metros`;

    // Eliminar marcadores anteriores
    if (marcadorUsuario) {
        mapa.removeLayer(marcadorUsuario);
    }

    if (circuloPrecision) {
        mapa.removeLayer(circuloPrecision);
    }

    // Crear marcador del usuario
    marcadorUsuario = L.marker(yo)
        .addTo(mapa)
        .bindPopup('Usted está aquí')
        .openPopup();

    // Crear círculo de precisión
    circuloPrecision = L.circle(yo, {
        radius: accuracy,
        color: '#2563eb',
        fillColor: '#60a5fa',
        fillOpacity: 0.2
    }).addTo(mapa);

    // Centrar mapa en el usuario
    mapa.setView(yo, 16);

    // Calcular distancia a la UTM
    const metros = mapa.distance(yo, UTM);

    const km = (metros / 1000).toFixed(2);

    distancia.textContent =
        `Distancia a la UTM: ${km} km`;

    info.textContent =
        'Ubicación obtenida correctamente.';

    boton.disabled = false;

}


// 4. Mostrar errores de geolocalización
function mostrarError(err) {

    const mensajes = {

        1: 'Permiso denegado por el usuario.',

        2: 'Ubicación no disponible.',

        3: 'Se agotó el tiempo de espera.'

    };

    info.textContent =
        mensajes[err.code] || 'No se pudo obtener la ubicación.';

    boton.disabled = false;

}


// 5. Estado de conexión a Internet
function actualizarConexion() {

    const enLinea = navigator.onLine;

    estado.textContent = enLinea
        ? 'En línea'
        : 'Sin conexión';

    estado.className = enLinea
        ? 'online'
        : 'offline';

}


// Detectar cuando se conecta Internet
window.addEventListener('online', actualizarConexion);

// Detectar cuando se pierde Internet
window.addEventListener('offline', actualizarConexion);

// Comprobar conexión al iniciar
actualizarConexion();