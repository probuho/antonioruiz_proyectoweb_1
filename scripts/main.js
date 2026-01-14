/**
 * main.js
 * 
 * Lógica principal de la aplicación web de chatbot con IA
 * Proyecto: IA UNETI - Unidad Curricular Inteligencia Artificial
 * 
 * Este archivo maneja:
 * - Interacción del usuario con la interfaz
 * - Envío de preguntas a la API de IA
 * - Visualización de respuestas
 * - Manejo de errores
 */

// ============================================
// Variables Globales
// ============================================

const chat_messages = document.getElementById('chat-messages');
const user_input = document.getElementById('user-input');
const send_button = document.getElementById('send-button');
const current_time_element = document.getElementById('current-time');

// ============================================
// Inicialización
// ============================================

/**
 * Inicializa la aplicación cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', function() {
    initialize_app();
});

/**
 * Configura los event listeners y muestra la hora actual
 */
function initialize_app() {
    // Mostrar hora actual en el mensaje de bienvenida
    update_current_time();

    // Quitar skeleton loading inicial si existe (mejora percepción de carga)
    const sk = document.getElementById('skeleton-wrapper');
    if (sk) {
        // Pequeña espera para dar sensación de transición suave
        setTimeout(() => sk.remove(), 150);
    }

    const sk_inline = document.getElementById('skeleton-chat-inline');
    if (sk_inline) {
        setTimeout(() => sk_inline.remove(), 150);
    }
    
    // Event listener para el botón de enviar
    send_button.addEventListener('click', handle_send_message);
    
    // Event listener para Enter en el input
    user_input.addEventListener('keypress', function(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handle_send_message();
        }
    });
    
    // Scroll automático al final del chat al cargar
    scroll_to_bottom();
}

/**
 * Actualiza la hora actual en el mensaje de bienvenida
 */
function update_current_time() {
    if (current_time_element) {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        current_time_element.textContent = `${hours}:${minutes}`;
    }
}

// ============================================
// Manejo de Mensajes
// ============================================

/**
 * Maneja el envío de un mensaje del usuario
 */
function handle_send_message() {
    const question = user_input.value.trim();
    
    // Validar que la pregunta no esté vacía
    if (!validate_input(question)) {
        return;
    }
    
    // Agregar mensaje del usuario al chat
    add_user_message(question);
    
    // Limpiar el input
    user_input.value = '';
    
    // Mostrar indicador de carga
    show_loading_indicator();
    
    // Enviar pregunta a la API de IA
    // NOTA: Esta función debe ser implementada después de conocer
    // qué API de IA se utilizará y sus credenciales
    send_to_ai_api(question);
}

/**
 * Valida la entrada del usuario
 * @param {string} input - Texto ingresado por el usuario
 * @returns {boolean} - True si la entrada es válida
 */
function validate_input(input) {
    if (!input || input.length === 0) {
        show_error_message('Por favor, escribe una pregunta antes de enviar.');
        return false;
    }
    
    if (input.length > 1000) {
        show_error_message('La pregunta es demasiado larga. Por favor, acórtala a menos de 1000 caracteres.');
        return false;
    }
    
    return true;
}

/**
 * Agrega un mensaje del usuario al chat
 * @param {string} message - Mensaje del usuario
 */
function add_user_message(message) {
    const message_container = document.createElement('div');
    message_container.className = 'message message-user';
    
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const time_string = `${hours}:${minutes}`;
    
    message_container.innerHTML = `
        <div class="message-content">
            <div class="message-bubble message-bubble-user">
                <p>${escape_html(message)}</p>
            </div>
            <span class="message-meta">Tú • ${time_string}</span>
        </div>
    `;
    
    chat_messages.appendChild(message_container);
    scroll_to_bottom();
}

/**
 * Agrega un mensaje de la IA al chat
 * @param {string} message - Respuesta de la IA
 */
function add_ai_message(message) {
    hide_loading_indicator();
    
    const message_container = document.createElement('div');
    message_container.className = 'message message-ai';
    
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const time_string = `${hours}:${minutes}`;
    
    message_container.innerHTML = `
        <div class="message-avatar">
            <span class="material-symbols-outlined">smart_toy</span>
        </div>
        <div class="message-content">
            <span class="message-meta">Asistente IA • ${time_string}</span>
            <div class="message-bubble message-bubble-ai">
                <p>${escape_html(message)}</p>
            </div>
        </div>
    `;
    
    chat_messages.appendChild(message_container);
    scroll_to_bottom();
}

/**
 * Muestra un mensaje de error al usuario
 * @param {string} error_message - Mensaje de error a mostrar
 */
function show_error_message(error_message) {
    hide_loading_indicator();
    
    const message_container = document.createElement('div');
    message_container.className = 'message message-ai';
    
    message_container.innerHTML = `
        <div class="message-avatar">
            <span class="material-symbols-outlined">error</span>
        </div>
        <div class="message-content">
            <div class="message-bubble message-bubble-ai" style="background: rgba(220, 38, 38, 0.3); border-color: rgba(220, 38, 38, 0.5);">
                <p style="color: #fca5a5;">⚠️ ${escape_html(error_message)}</p>
            </div>
        </div>
    `;
    
    chat_messages.appendChild(message_container);
    scroll_to_bottom();
}

// ============================================
// Indicadores de Estado
// ============================================

/**
 * Muestra el indicador de carga (IA escribiendo)
 */
function show_loading_indicator() {
    // Crear y agregar el indicador de carga al área de mensajes
    const loading_message = document.createElement('div');
    loading_message.className = 'message message-ai';
    loading_message.id = 'typing-indicator-message';
    
    loading_message.innerHTML = `
        <div class="message-avatar">
            <span class="material-symbols-outlined">smart_toy</span>
        </div>
        <div class="message-bubble message-bubble-ai typing-indicator">
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        </div>
    `;
    
    chat_messages.appendChild(loading_message);
    scroll_to_bottom();
}

/**
 * Oculta el indicador de carga
 */
function hide_loading_indicator() {
    // Remover el indicador de carga del chat
    const typing_message = document.getElementById('typing-indicator-message');
    if (typing_message) {
        typing_message.remove();
    }
}

// ============================================
// Integración con API de IA
// ============================================

/**
 * Envía la pregunta del usuario a la API de IA
 * 
 * IMPORTANTE: Esta función debe ser implementada después de:
 * 1. Conocer qué API de IA se utilizará (Dialogflow, LUIS, etc.)
 * 2. Obtener las credenciales/claves de API
 * 3. Revisar la documentación de la API para conocer:
 *    - El endpoint correcto
 *    - El formato de la solicitud
 *    - El formato de la respuesta
 *    - Los headers requeridos
 *    - El método de autenticación
 * 
 * @param {string} question - Pregunta del usuario
 */
function send_to_ai_api(question) {
    // IMPORTANTE:
    // No llamamos a Dialogflow directamente desde el navegador porque eso
    // expondría credenciales. En su lugar, llamamos a nuestro backend Node.

    const api_url = "http://localhost:3001/api/chat";

    // Reusar una session_id para que Dialogflow mantenga contexto.
    // Se guarda en el navegador y se reutiliza en cada mensaje.
    const saved_session_id = localStorage.getItem("dialogflow_session_id");
    const session_id =
        saved_session_id || `web_${Date.now()}_${Math.floor(Math.random() * 100000)}`;

    fetch(api_url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            text: question,
            session_id: session_id,
        }),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Error de API: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            const reply = String(data?.reply || "").trim();
            const returned_session_id = String(data?.session_id || "").trim();
            const confidence = Number(data?.confidence || 0)
            const intent = String(data?.intent || "")

            if (returned_session_id) {
                localStorage.setItem("dialogflow_session_id", returned_session_id);
            }

            // Umbral de confianza configurable
            const threshold = 0.45

            if (!reply || confidence < threshold) {
                // Fallback a KB local
                fetch('http://localhost:3001/api/kb-search', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ q: question, limit: 3 })
                })
                .then(r => r.json())
                .then(results => {
                    if (Array.isArray(results) && results.length > 0) {
                        const best = results[0]
                        add_ai_message(`(KB) ${best.snippet}`)
                        return
                    }
                    // Si no hay resultados en KB, mostrar fallback de Dialogflow o mensaje de error
                    if (reply) add_ai_message(reply + ' (respuesta automática)')
                    else add_ai_message('No encontré una respuesta adecuada. Intenta reformular la pregunta.')
                })
                .catch(err => {
                    console.error('Error buscando en KB:', err)
                    if (reply) add_ai_message(reply + ' (respuesta automática)')
                    else show_error_message('No encontré una respuesta adecuada y la búsqueda local falló.')
                })
                return
            }

            add_ai_message(reply + ` (Dialogflow — intent: ${intent}, conf: ${confidence.toFixed(2)})`);
        })
        .catch((error) => {
            handle_api_error(error);
        });
}

/**
 * Maneja errores de la API de IA
 * @param {Error} error - Objeto de error
 */
function handle_api_error(error) {
    console.error('Error al comunicarse con la API de IA:', error);
    
    let error_message = 'Lo siento, ocurrió un error al procesar tu pregunta.';
    
    // Personalizar mensaje según el tipo de error
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        error_message = 'Error de conexión. Por favor, verifica tu conexión a internet e intenta nuevamente.';
    } else if (error.message.includes('401') || error.message.includes('403')) {
        error_message = 'Error de autenticación con la API. Por favor, contacta al administrador.';
    } else if (error.message.includes('429')) {
        error_message = 'Demasiadas solicitudes. Por favor, espera un momento e intenta nuevamente.';
    } else if (error.message.includes('500')) {
        error_message = 'Error del servidor. Por favor, intenta nuevamente más tarde.';
    }
    
    show_error_message(error_message);
}

// ============================================
// Utilidades
// ============================================

/**
 * Hace scroll automático al final del chat
 */
function scroll_to_bottom() {
    if (chat_messages) {
        chat_messages.scrollTop = chat_messages.scrollHeight;
    }
}

/**
 * Escapa caracteres HTML para prevenir XSS
 * @param {string} text - Texto a escapar
 * @returns {string} - Texto escapado
 */
function escape_html(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
