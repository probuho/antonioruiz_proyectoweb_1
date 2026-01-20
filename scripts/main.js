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

// Variables para vista expandida
let is_expanded = false;
const expand_button = null; // Se inicializará en initialize_app

// Sistema de conversaciones separadas por módulo
let active_module = 'general'; // 'general', 'sd1', 'sd2', 'sd3', 'sd4'
const module_conversations = {
    'general': [], // Chat general para preguntas no específicas
    'sd1': [],
    'sd2': [],
    'sd3': [],
    'sd4': []
};

// Nombres de módulos
const module_names = {
    'general': 'Chat General',
    'sd1': 'SD1 - Ingeniería de Instrucciones',
    'sd2': 'SD2 - Introducción a HTML5',
    'sd3': 'SD3 - Estilos con CSS3',
    'sd4': 'SD4 - JavaScript Avanzado'
};

// Cargar conversaciones desde localStorage
function load_conversations() {
    const saved = localStorage.getItem('module_conversations');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            Object.assign(module_conversations, parsed);
        } catch (e) {
            console.error('Error cargando conversaciones:', e);
        }
    }
}

// Guardar conversaciones en localStorage
function save_conversations() {
    try {
        localStorage.setItem('module_conversations', JSON.stringify(module_conversations));
    } catch (e) {
        console.error('Error guardando conversaciones:', e);
    }
}

// Cambiar módulo activo
function switch_module(module_id) {
    console.log('🔄 Cambiando a módulo:', module_id);
    active_module = module_id;

    // Actualizar badge del módulo activo
    update_active_module_badge();

    // Cargar conversación del módulo
    load_module_conversation(module_id);

    // Actualizar botones de acción según el tipo de chat
    if (typeof update_chat_action_buttons === 'function') {
        update_chat_action_buttons();
    }
}

// Actualizar badge del módulo activo
function update_active_module_badge() {
    const badge = document.getElementById('active-module-badge');
    if (badge) {
        badge.textContent = module_names[active_module];
        badge.setAttribute('data-module', active_module);
    }
}

// Cargar conversación del módulo en el chat expandido
function load_module_conversation(module_id) {
    const expanded_messages = document.getElementById('expanded-chat-messages-area');
    if (!expanded_messages) return;

    // Limpiar mensajes actuales
    expanded_messages.innerHTML = '';

    // Cargar mensajes del módulo
    const messages = module_conversations[module_id] || [];
    messages.forEach(msg => {
        add_message_to_expanded_chat(msg.text, msg.type, false); // false = no guardar de nuevo
    });

    // Scroll al final
    expanded_messages.scrollTop = expanded_messages.scrollHeight;
}

// Guardar mensaje en la conversación del módulo activo
function save_message_to_module(text, type) {
    if (!module_conversations[active_module]) {
        module_conversations[active_module] = [];
    }

    module_conversations[active_module].push({
        text: text,
        type: type,
        timestamp: new Date().toISOString()
    });

    save_conversations();
}

// ============================================
// Inicialización
// ============================================

/**
 * Inicializa la aplicación cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', function () {
    initialize_app();
});

/**
 * Configura los event listeners y muestra la hora actual
 */
function initialize_app() {
    // Cargar conversaciones guardadas
    load_conversations();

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
    user_input.addEventListener('keypress', function (event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handle_send_message();
        }
    });

    // Scroll automático al final del chat al cargar
    scroll_to_bottom();

    // Inicializar mini-toggle button (si existe)
    const miniToggle = document.getElementById('mini-toggle-button');
    const chatSection = document.querySelector('.chat-section');
    if (miniToggle && chatSection) {
        miniToggle.addEventListener('click', () => {
            const collapsed = chatSection.classList.toggle('mini-hidden');
            miniToggle.setAttribute('aria-expanded', String(!collapsed));
        });
    }

    // Comprobar estado del servidor periódicamente y actualizar LED
    checkServerHealth();
    setInterval(checkServerHealth, 5000);

    // Inicializar funcionalidad de expansión
    initialize_expand_view();

    // Agregar badges de módulos al chat modal
    setTimeout(() => add_module_badges_to_chat(), 200);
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
    // Removed 'message-user' to avoid existing main.css conflicts (specifically flex-direction: row-reverse)
    message_container.className = 'flex items-start justify-end space-x-4 opacity-0 translate-y-2 transition-all duration-300 ease-out';

    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const time_string = `${hours}:${minutes}`;

    message_container.innerHTML = `
        <div class="flex flex-col space-y-1 items-end max-w-[85%]">
            <div class="flex items-center space-x-2 mb-1">
                 <span class="text-xs text-indigo-300/70">${time_string}</span>
                 <span class="text-xs font-semibold text-indigo-300">Tú</span>
            </div>
            <div class="px-5 py-3 rounded-2xl rounded-tr-none bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg border border-indigo-500/30">
                <p class="text-sm leading-relaxed whitespace-pre-wrap">${escape_html(message)}</p>
            </div>
        </div>
        <div class="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-sm text-indigo-300">person</span>
        </div>
    `;

    const chat_messages = document.getElementById('chat-messages');
    if (chat_messages) {
        chat_messages.appendChild(message_container);
        scroll_to_bottom();
    }

    // Trigger animation
    setTimeout(() => {
        message_container.classList.remove('opacity-0', 'translate-y-2');
    }, 10);
}

/**
 * Agrega un mensaje de la IA al chat
 * @param {string} message - Respuesta de la IA
 */
function add_ai_message(message) {
    hide_loading_indicator();

    const message_container = document.createElement('div');
    // Removed 'message-ai' to avoid existing main.css conflicts
    message_container.className = 'flex items-start space-x-4 opacity-0 translate-y-2 transition-all duration-300 ease-out';

    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const time_string = `${hours}:${minutes}`;

    message_container.innerHTML = `
        <div class="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-sm text-emerald-400">smart_toy</span>
        </div>
        <div class="flex flex-col space-y-1 max-w-[85%]">
            <div class="flex items-center space-x-2 mb-1">
                <span class="text-xs font-semibold text-emerald-400">UNETI AI</span>
                <span class="text-xs text-slate-500">${time_string}</span>
            </div>
            <div class="px-5 py-3 rounded-2xl rounded-tl-none bg-slate-800/80 border border-slate-700/50 text-slate-200 shadow-lg backdrop-blur-sm">
                <p class="text-sm leading-relaxed whitespace-pre-wrap">${escape_html(message)}</p>
            </div>
        </div>
    `;

    const chat_messages = document.getElementById('chat-messages');
    if (chat_messages) {
        chat_messages.appendChild(message_container);
        scroll_to_bottom();
    }

    // Trigger animation
    setTimeout(() => {
        message_container.classList.remove('opacity-0', 'translate-y-2');
    }, 10);
}

/**
 * Muestra un mensaje de error al usuario
 * @param {string} error_message - Mensaje de error a mostrar
 */
function show_error_message(error_message) {
    hide_loading_indicator();

    const message_container = document.createElement('div');
    message_container.className = 'flex items-start space-x-4 opacity-0 translate-y-2 transition-all duration-300 ease-out';

    message_container.innerHTML = `
        <div class="w-8 h-8 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-sm text-red-400">error</span>
        </div>
        <div class="flex flex-col space-y-1 max-w-[85%]">
             <div class="flex items-center space-x-2 mb-1">
                <span class="text-xs font-semibold text-red-400">Error</span>
            </div>
            <div class="px-5 py-3 rounded-2xl rounded-tl-none bg-red-900/20 border border-red-500/20 text-red-200 shadow-lg backdrop-blur-sm">
                 <p class="text-sm leading-relaxed whitespace-pre-wrap flex items-center gap-2">
                    ${escape_html(error_message)}
                 </p>
            </div>
        </div>
    `;

    const chat_messages = document.getElementById('chat-messages');
    if (chat_messages) {
        chat_messages.appendChild(message_container);
        scroll_to_bottom();
    }

    // Trigger animation
    setTimeout(() => {
        message_container.classList.remove('opacity-0', 'translate-y-2');
    }, 10);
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
    loading_message.className = 'flex items-start space-x-4';
    loading_message.id = 'typing-indicator-message';

    loading_message.innerHTML = `
        <div class="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-sm text-emerald-400">smart_toy</span>
        </div>
        <div class="px-5 py-4 rounded-2xl rounded-tl-none bg-slate-800/80 border border-slate-700/50 text-slate-200 shadow-lg backdrop-blur-sm flex items-center space-x-1">
            <div class="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style="animation-delay: 0s"></div>
            <div class="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
            <div class="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
        </div>
    `;

    const chat_messages = document.getElementById('chat-messages');
    if (chat_messages) {
        chat_messages.appendChild(loading_message);
        scroll_to_bottom();
    }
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
// Monitor de estado del servidor
// ============================================

function applyStatusClass(el, cls) {
    if (!el) return;
    el.classList.remove('status-led-green', 'status-led-red', 'status-led-orange');
    if (cls) el.classList.add(cls);
}

function updateServerStatus(state) {
    // state: 'ok' | 'problem' | 'down'
    const avatarDot = document.querySelector('.chat-status-dot');
    const smallDot = document.querySelector('.status-dot-small');
    const miniLed = document.getElementById('mini-led');
    const statusTextEl = document.querySelector('.chat-status');

    function setStatusText(el, text) {
        if (!el) return;
        for (const n of Array.from(el.childNodes)) {
            if (n.nodeType === 3) { // text node
                n.textContent = ' ' + text;
                return;
            }
        }
        el.appendChild(document.createTextNode(' ' + text));
    }

    if (state === 'ok') {
        applyStatusClass(avatarDot, 'status-led-green');
        applyStatusClass(smallDot, 'status-led-green');
        applyStatusClass(miniLed, 'status-led-green');
        setStatusText(statusTextEl, 'En línea');
    } else if (state === 'problem') {
        applyStatusClass(avatarDot, 'status-led-orange');
        applyStatusClass(smallDot, 'status-led-orange');
        applyStatusClass(miniLed, 'status-led-orange');
        setStatusText(statusTextEl, 'Problemas (puede responder con fallos)');
    } else {
        applyStatusClass(avatarDot, 'status-led-red');
        applyStatusClass(smallDot, 'status-led-red');
        applyStatusClass(miniLed, 'status-led-red');
        setStatusText(statusTextEl, 'No disponible');
    }
}

async function checkServerHealth() {
    const url = 'http://localhost:3001/api/health';
    try {
        const resp = await fetch(url, { cache: 'no-store' });
        if (!resp.ok) {
            // server reachable but returned error
            updateServerStatus('problem');
            return;
        }
        const body = await resp.json();
        if (body && body.ok) {
            updateServerStatus('ok');
        } else {
            updateServerStatus('problem');
        }
    } catch (err) {
        // network error or server not reachable
        updateServerStatus('down');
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
    // IMPORTANTE: Detectar si estamos en chat general o módulo específico
    // Chat General (general) = Gemini AI (cualquier pregunta)
    // Módulos (sd1-sd4) = Dialogflow (preguntas del curso)

    if (active_module === 'general') {
        // Usar Gemini para chat general (conversacional abierto)
        send_to_gemini_api(question);
    } else {
        // Usar Dialogflow para módulos específicos del curso
        send_to_dialogflow_api(question);
    }
}

/**
 * Envía la pregunta a Gemini AI (para chat general abierto)
 * @param {string} question - Pregunta del usuario
 */
function send_to_gemini_api(question) {
    const api_url = "http://localhost:3001/api/chat-general";

    // Construir historial de conversación del módulo general para contexto
    const history = (module_conversations['general'] || []).map(msg => ({
        role: msg.type,
        text: msg.text
    }));

    fetch(api_url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            text: question,
            history: history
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
            const source = String(data?.source || "gemini");

            if (!reply) {
                add_ai_message('No recibí respuesta del servidor. Por favor, intenta de nuevo.');
                return;
            }

            // Mostrar respuesta con indicador de fuente
            if (source === 'fallback') {
                add_ai_message(reply);
            } else {
                add_ai_message(reply + ' 🤖 (OpenRouter AI)');
            }

            // Guardar en conversación
            save_message_to_module(question, 'user');
            save_message_to_module(reply, 'ai');
        })
        .catch((error) => {
            handle_api_error(error);
        });
}

/**
 * Envía la pregunta a Dialogflow (para módulos específicos del curso)
 * @param {string} question - Pregunta del usuario
 */
function send_to_dialogflow_api(question) {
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

// ============================================
// Vista Expandida (Fullscreen)
// ============================================

/**
 * Inicializa la funcionalidad de vista expandida
 */
function initialize_expand_view() {
    // 1. Intentar encontrar el botón existente por ID (Prioridad Alta)
    let expand_btn = document.getElementById('expand-chat-button');

    if (expand_btn) {
        // Si el botón ya existe (ej. hardcoded en HTML), solo asignamos el evento
        expand_btn.addEventListener('click', toggle_expand_view);
    } else {
        // 2. Fallback: Si no existe, intentar crearlo dinámicamente si existe el container antiguo
        const chat_header = document.querySelector('.chat-header');
        if (chat_header) {
            expand_btn = document.createElement('button');
            expand_btn.id = 'expand-chat-button';
            expand_btn.className = 'icon-button';
            expand_btn.setAttribute('aria-label', 'Expandir chat');
            expand_btn.innerHTML = '<span class="material-symbols-outlined">open_in_full</span>';

            // Insertar antes del botón de más opciones si existe
            const more_button = chat_header.querySelector('.icon-button[aria-label="Más opciones"]');
            if (more_button) {
                chat_header.insertBefore(expand_btn, more_button);
            } else {
                chat_header.appendChild(expand_btn);
            }

            expand_btn.addEventListener('click', toggle_expand_view);
        }
    }

    // 3. Crear la estructura de la vista expandida (overlay) si no existe
    create_expanded_view_structure();
}

/**
 * Crea la estructura HTML de la vista expandida
 */
function create_expanded_view_structure() {
    // Verificar si ya existe
    if (document.getElementById('expanded-view-overlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'expanded-view-overlay';
    overlay.className = 'expanded-view-overlay';
    overlay.innerHTML = `
        <div class="expanded-view-container">
            <!-- Header expandido -->
            <header class="expanded-header">
                <div class="expanded-header-content">
                    <div class="expanded-header-left">
                        <div class="expanded-avatar-container">
                            <div class="expanded-avatar">
                                <span class="material-symbols-outlined">smart_toy</span>
                            </div>
                            <div class="expanded-status-dot"></div>
                        </div>
                        <div class="expanded-header-text">
                            <h1 class="expanded-title">ASISTENTE IA</h1>
                            <div class="expanded-subtitle">
                                <span class="expanded-status-indicator"></span>
                                <span class="expanded-status-text">Sistema Académico UNETI</span>
                            </div>
                        </div>
                    </div>
                    <div class="expanded-header-right">
                        <!-- Badge selector de módulo activo -->
                        <div class="expanded-module-selector">
                            <span class="module-selector-label">Módulo:</span>
                            <button id="active-module-badge" class="active-module-badge" data-module="principal">
                                Chat Principal
                            </button>
                        </div>
                        
                        <!-- Botón volver a módulos (solo visible en modo chat) -->
                        <button id="back-to-modules-button" class="back-to-modules-button" aria-label="Volver a módulos" style="display: none;">
                            <span class="material-symbols-outlined">grid_view</span>
                            <span class="back-button-text">Módulos</span>
                        </button>
                        
                        <div class="expanded-course-badge">
                            <span class="expanded-badge-text">ID CURSO: IA-2025</span>
                        </div>
                        <button id="close-expanded-button" class="expanded-close-button" aria-label="Cerrar vista expandida">
                            <span class="material-symbols-outlined">close_fullscreen</span>
                        </button>
                    </div>
                </div>
            </header>

            <!-- Contenido principal -->
            <main class="expanded-main">
                <div class="expanded-content-wrapper">
                    <!-- Título principal -->
                    <div class="expanded-hero">
                        <h2 class="expanded-hero-title">
                            ¿Cómo puedo ayudarte hoy?
                        </h2>
                        <p class="expanded-hero-subtitle">
                            Haz cualquier pregunta sobre cualquier tema, o explora los módulos del curso de IA.
                        </p>
                    </div>

                    <!-- Campo de búsqueda grande -->
                    <div class="expanded-search-container">
                        <button class="expanded-attach-button" aria-label="Adjuntar archivo">
                            <span class="material-symbols-outlined">attach_file</span>
                        </button>
                        <input 
                            type="text" 
                            id="expanded-input" 
                            class="expanded-input" 
                            placeholder="Pregunta lo que quieras - ciencia, historia, programación, lo que sea..."
                            aria-label="Campo de búsqueda expandido"
                        >
                        <div class="expanded-input-actions">
                            <button class="expanded-mic-button" aria-label="Entrada por voz">
                                <span class="material-symbols-outlined">mic</span>
                            </button>
                            <button id="expanded-send-button" class="expanded-send-button" aria-label="Enviar mensaje">
                                <span class="expanded-send-text">Enviar</span>
                                <span class="material-symbols-outlined">send</span>
                            </button>
                        </div>
                    </div>

                    <!-- Separador -->
                    <div class="expanded-separator">
                        <div class="expanded-separator-line"></div>
                        <span class="expanded-separator-text">MÓDULOS DE APRENDIZAJE SUGERIDOS</span>
                        <div class="expanded-separator-line"></div>
                    </div>

                    <!-- Tarjetas de módulos -->
                    <div class="expanded-modules-grid">
                        <!-- SD1: Ingeniería de Instrucciones -->
                        <button class="module-card" data-module="sd1" data-intent="ingenieria_instrucciones">
                            <div class="module-icon module-icon-blue">
                                <span class="material-symbols-outlined">engineering</span>
                            </div>
                            <div class="module-content">
                                <span class="module-badge">SD1</span>
                                <h3 class="module-title">Ingeniería de Instrucciones</h3>
                                <p class="module-description">Principios de IA, aplicaciones prácticas y fundamentos de ingeniería de instrucciones.</p>
                            </div>
                            <div class="module-footer">
                                <span class="module-action">INICIAR</span>
                                <span class="material-symbols-outlined">arrow_forward</span>
                            </div>
                        </button>

                        <!-- SD2: HTML5 -->
                        <button class="module-card" data-module="sd2" data-intent="html5_intro">
                            <div class="module-icon module-icon-orange">
                                <span class="material-symbols-outlined">html</span>
                            </div>
                            <div class="module-content">
                                <span class="module-badge module-badge-orange">SD2</span>
                                <h3 class="module-title">Introducción a HTML5</h3>
                                <p class="module-description">Estructuras semánticas, accesibilidad y mejores prácticas en HTML5.</p>
                            </div>
                            <div class="module-footer">
                                <span class="module-action">INICIAR</span>
                                <span class="material-symbols-outlined">arrow_forward</span>
                            </div>
                        </button>

                        <!-- SD3: CSS3 -->
                        <button class="module-card" data-module="sd3" data-intent="css3_estilos">
                            <div class="module-icon module-icon-cyan">
                                <span class="material-symbols-outlined">css</span>
                            </div>
                            <div class="module-content">
                                <span class="module-badge module-badge-cyan">SD3</span>
                                <h3 class="module-title">Estilos con CSS3</h3>
                                <p class="module-description">Diseño responsivo, animaciones y efectos glassmorphism modernos.</p>
                            </div>
                            <div class="module-footer">
                                <span class="module-action">INICIAR</span>
                                <span class="material-symbols-outlined">arrow_forward</span>
                            </div>
                        </button>

                        <!-- SD4: JavaScript -->
                        <button class="module-card" data-module="sd4" data-intent="javascript_avanzado">
                            <div class="module-icon module-icon-yellow">
                                <span class="material-symbols-outlined">javascript</span>
                            </div>
                            <div class="module-content">
                                <span class="module-badge module-badge-yellow">SD4</span>
                                <h3 class="module-title">JavaScript Avanzado</h3>
                                <p class="module-description">Manipulación del DOM, eventos y conceptos avanzados de JavaScript.</p>
                            </div>
                            <div class="module-footer">
                                <span class="module-action">INICIAR</span>
                                <span class="material-symbols-outlined">arrow_forward</span>
                            </div>
                        </button>
                    </div>

                    <!-- Historial de chat (sidebar) -->
                    <div class="expanded-chat-history" id="expanded-chat-history">
                        <div class="expanded-history-header">
                            <h3 class="expanded-history-title">Historial de Conversación</h3>
                            <button class="expanded-history-toggle" id="toggle-history-button" aria-label="Mostrar/Ocultar historial">
                                <span class="material-symbols-outlined">history</span>
                            </button>
                        </div>
                        <div class="expanded-history-messages" id="expanded-history-messages">
                            <!-- Los mensajes se copiarán aquí dinámicamente -->
                        </div>
                    </div>

                    <!-- Área de chat expandida (oculta por defecto) -->
                    <div class="expanded-chat-area" id="expanded-chat-area">
                        <div class="expanded-chat-messages" id="expanded-chat-messages-area">
                            <!-- Los mensajes se copiarán aquí -->
                        </div>
                        <div class="expanded-chat-input-area">
                            <input 
                                type="text" 
                                id="expanded-chat-input" 
                                placeholder="Escribe tu mensaje..."
                                aria-label="Campo de entrada de chat expandido"
                            >
                            <button id="expanded-chat-send" aria-label="Enviar mensaje">
                                <span class="material-symbols-outlined">send</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <!-- Botón toggle del sidebar -->
            <button class="sidebar-toggle" id="sidebar-toggle" aria-label="Mostrar/Ocultar módulos">
                <span class="material-symbols-outlined">chevron_left</span>
            </button>

            <!-- Footer -->
            <footer class="expanded-footer">
                <div class="expanded-footer-content">
                    <p class="expanded-footer-text">PLATAFORMA ACADÉMICA UNETI • Propiedad Intelectual © 2025</p>
                    <div class="expanded-footer-badges">
                        <span class="expanded-footer-badge">
                            <span class="material-symbols-outlined">verified</span>
                            CURRÍCULO VERIFICADO
                        </span>
                        <span class="expanded-footer-badge">
                            <span class="material-symbols-outlined">bolt</span>
                            MOTOR NEURONAL ACTIVO
                        </span>
                    </div>
                </div>
            </footer>

            <!-- Elementos decorativos -->
            <div class="expanded-blur-1"></div>
            <div class="expanded-blur-2"></div>
        </div>
    `;

    document.body.appendChild(overlay);

    // Event listeners para la vista expandida
    setup_expanded_view_listeners();
}

/**
 * Configura los event listeners de la vista expandida
 */
function setup_expanded_view_listeners() {
    // Botón de cerrar
    const close_button = document.getElementById('close-expanded-button');
    if (close_button) {
        close_button.addEventListener('click', toggle_expand_view);
    }

    // Botón de enviar en vista expandida
    const expanded_send = document.getElementById('expanded-send-button');
    const expanded_input = document.getElementById('expanded-input');
    if (expanded_send && expanded_input) {
        expanded_send.addEventListener('click', () => {
            handle_expanded_send();
        });
        expanded_input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handle_expanded_send();
            }
        });
    }

    // Tarjetas de módulos
    const module_cards = document.querySelectorAll('.module-card');
    module_cards.forEach(card => {
        card.addEventListener('click', () => {
            handle_module_click(card);
        });
    });

    // Toggle del historial
    const toggle_history = document.getElementById('toggle-history-button');
    const history_panel = document.getElementById('expanded-chat-history');
    if (toggle_history && history_panel) {
        toggle_history.addEventListener('click', () => {
            history_panel.classList.toggle('history-visible');
        });
    }

    // Botón de enviar en chat expandido
    const expanded_chat_send = document.getElementById('expanded-chat-send');
    const expanded_chat_input = document.getElementById('expanded-chat-input');
    if (expanded_chat_send && expanded_chat_input) {
        expanded_chat_send.addEventListener('click', () => {
            send_expanded_chat_message();
        });
        expanded_chat_input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                send_expanded_chat_message();
            }
        });
    }

    // Toggle del sidebar de módulos
    const sidebar_toggle = document.getElementById('sidebar-toggle');
    const container = document.querySelector('.expanded-view-container');
    if (sidebar_toggle && container) {
        sidebar_toggle.addEventListener('click', () => {
            container.classList.toggle('sidebar-collapsed');
        });
    }

    // Botón volver a módulos
    const back_to_modules = document.getElementById('back-to-modules-button');
    if (back_to_modules) {
        back_to_modules.addEventListener('click', () => {
            deactivate_chat_mode();
        });
    }

    // Badge selector de módulo (mostrar dropdown al hacer clic)
    const module_badge = document.getElementById('active-module-badge');
    if (module_badge) {
        module_badge.addEventListener('click', () => {
            show_module_selector_dropdown();
        });
    }
}

/**
 * Alterna entre vista normal y expandida
 */
function toggle_expand_view() {
    is_expanded = !is_expanded;
    const overlay = document.getElementById('expanded-view-overlay');
    const expand_btn = document.getElementById('expand-chat-button');

    if (is_expanded) {
        // Mostrar vista expandida
        overlay.classList.add('expanded-view-active');
        document.body.style.overflow = 'hidden';

        // Cambiar icono del botón
        if (expand_btn) {
            const icon = expand_btn.querySelector('.material-symbols-outlined');
            if (icon) icon.textContent = 'close_fullscreen';
        }

        // Copiar historial de mensajes
        copy_chat_history();
    } else {
        // Ocultar vista expandida
        overlay.classList.remove('expanded-view-active');
        document.body.style.overflow = '';

        // Cambiar icono del botón
        if (expand_btn) {
            const icon = expand_btn.querySelector('.material-symbols-outlined');
            if (icon) icon.textContent = 'open_in_full';
        }
    }
}

/**
 * Copia el historial de mensajes a la vista expandida
 */
function copy_chat_history() {
    const history_container = document.getElementById('expanded-history-messages');
    const original_messages = document.getElementById('chat-messages');

    if (!history_container || !original_messages) return;

    // Clonar los mensajes
    history_container.innerHTML = original_messages.innerHTML;
}

/**
 * Maneja el envío de mensajes desde la vista expandida
 */
function handle_expanded_send() {
    const expanded_input = document.getElementById('expanded-input');
    if (!expanded_input) return;

    const question = expanded_input.value.trim();

    if (!validate_input(question)) {
        return;
    }

    // Activar modo chat en vista expandida (no cerrar la vista)
    activate_chat_mode();

    // Enviar mensaje al chat expandido (no al chat normal)
    send_expanded_chat_message(question);

    // Limpiar input expandido
    expanded_input.value = '';
}

/**
 * Maneja el clic en una tarjeta de módulo
 * @param {HTMLElement} card - Tarjeta de módulo clickeada
 */
function handle_module_click(card) {
    const module_id = card.getAttribute('data-module');
    const intent_name = card.getAttribute('data-intent');

    // Mensajes predefinidos para cada módulo según IA-UNETI.md
    const module_messages = {
        'sd1': '¿Qué es la ingeniería de instrucciones y cómo se aplica en el desarrollo web?',
        'sd2': '¿Cuáles son los fundamentos de HTML5 para el desarrollo frontend?',
        'sd3': '¿Cómo se utilizan los estilos CSS3 en aplicaciones web modernas?',
        'sd4': '¿Qué conceptos avanzados de JavaScript son importantes para el desarrollo web?'
    };

    const message = module_messages[module_id] || '¿Puedes ayudarme con este módulo?';

    // Cambiar al módulo correspondiente
    switch_module(module_id);

    // Activar modo chat en lugar de cerrar
    activate_chat_mode();

    // Agregar pequeño delay para que la animación se vea bien
    setTimeout(() => {
        // Enviar mensaje al chat expandido
        send_expanded_chat_message(message);
    }, 300);
}

/**
 * Activa el modo chat en la vista expandida
 */
function activate_chat_mode() {
    console.log('🔄 Activando modo chat...');
    const container = document.querySelector('.expanded-view-container');

    if (!container) {
        console.error('❌ No se encontró .expanded-view-container');
        return;
    }

    console.log('✅ Contenedor encontrado:', container);

    // Agregar clase para activar modo chat
    container.classList.add('chat-active');
    console.log('✅ Clase chat-active agregada');
    console.log('📋 Clases del contenedor:', container.className);

    // Mostrar botón "Volver a módulos"
    const back_button = document.getElementById('back-to-modules-button');
    if (back_button) {
        back_button.style.display = 'flex';
    }

    // Copiar historial de mensajes al área de chat expandida
    copy_chat_to_expanded();

    // Actualizar botones de acción según el tipo de chat
    if (typeof update_chat_action_buttons === 'function') {
        update_chat_action_buttons();
    }

    console.log('✅ Modo chat activado');
}

/**
 * Desactiva el modo chat en la vista expandida
 */
function deactivate_chat_mode() {
    const container = document.querySelector('.expanded-view-container');
    if (!container) return;

    container.classList.remove('chat-active');

    // Ocultar botón "Volver a módulos"
    const back_button = document.getElementById('back-to-modules-button');
    if (back_button) {
        back_button.style.display = 'none';
    }
}

/**
 * Copia los mensajes del chat al área expandida
 */
function copy_chat_to_expanded() {
    const expanded_messages = document.getElementById('expanded-chat-messages-area');
    const original_messages = document.getElementById('chat-messages');

    if (!expanded_messages || !original_messages) return;

    // Clonar los mensajes
    expanded_messages.innerHTML = original_messages.innerHTML;

    // Scroll al final
    expanded_messages.scrollTop = expanded_messages.scrollHeight;
}

/**
 * Envía un mensaje desde el chat expandido
 * @param {string} message - Mensaje a enviar (opcional, si no se pasa, toma del input)
 */
function send_expanded_chat_message(message = null) {
    const expanded_input = document.getElementById('expanded-chat-input');
    if (!expanded_input) return;

    const question = message || expanded_input.value.trim();

    if (!validate_input(question)) {
        return;
    }

    // Agregar mensaje del usuario al chat expandido
    add_message_to_expanded_chat(question, 'user');

    // Limpiar input
    expanded_input.value = '';

    // Mostrar indicador de carga
    add_loading_to_expanded_chat();

    // Enviar a la API
    send_to_ai_api_expanded(question);
}

/**
 * Agrega un mensaje al chat expandido
 * @param {string} message - Mensaje a agregar
 * @param {string} type - Tipo de mensaje ('user' o 'ai')
 * @param {boolean} save_to_module - Si debe guardar en el módulo activo (default: true)
 */
function add_message_to_expanded_chat(message, type, save_to_module = true) {
    const expanded_messages = document.getElementById('expanded-chat-messages-area');
    if (!expanded_messages) return;

    const message_container = document.createElement('div');
    message_container.className = `message message-${type}`;

    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const time_string = `${hours}:${minutes}`;

    if (type === 'user') {
        message_container.innerHTML = `
            <div class="message-content">
                <div class="message-bubble message-bubble-user">
                    <p>${escape_html(message)}</p>
                </div>
                <span class="message-meta">Tú • ${time_string}</span>
            </div>
        `;
    } else {
        message_container.innerHTML = `
            <div class="message-avatar">
                <span class="material-symbols-outlined">smart_toy</span>
            </div>
            <div class="message-content">
                <span class="message-meta">ASISTENTE IA • ${time_string}</span>
                <div class="message-bubble message-bubble-ai">
                    <p>${escape_html(message)}</p>
                </div>
            </div>
        `;
    }

    expanded_messages.appendChild(message_container);
    expanded_messages.scrollTop = expanded_messages.scrollHeight;

    // Guardar en el módulo activo si save_to_module es true
    if (save_to_module) {
        save_message_to_module(message, type);
    }

    // NO sincronizar con chat normal - cada módulo es independiente
}

/**
 * Agrega indicador de carga al chat expandido
 */
function add_loading_to_expanded_chat() {
    const expanded_messages = document.getElementById('expanded-chat-messages-area');
    if (!expanded_messages) return;

    const loading_message = document.createElement('div');
    loading_message.className = 'message message-ai';
    loading_message.id = 'expanded-typing-indicator';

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

    expanded_messages.appendChild(loading_message);
    expanded_messages.scrollTop = expanded_messages.scrollHeight;
}

/**
 * Remueve indicador de carga del chat expandido
 */
function remove_loading_from_expanded_chat() {
    const typing_message = document.getElementById('expanded-typing-indicator');
    if (typing_message) {
        typing_message.remove();
    }
}

/**
 * Envía mensaje a la API desde el chat expandido
 * @param {string} question - Pregunta del usuario
 */
function send_to_ai_api_expanded(question) {
    // Detectar si estamos en chat general o módulo específico
    if (active_module === 'general') {
        send_to_gemini_api_expanded(question);
    } else {
        send_to_dialogflow_api_expanded(question);
    }
}

/**
 * Envía pregunta a Gemini desde chat expandido
 */
function send_to_gemini_api_expanded(question) {
    const api_url = "http://localhost:3001/api/chat-general";

    // Construir historial de conversación para contexto
    const history = (module_conversations['general'] || []).map(msg => ({
        role: msg.type,
        text: msg.text
    }));

    fetch(api_url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            text: question,
            history: history
        }),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Error de API: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            remove_loading_from_expanded_chat();

            const reply = String(data?.reply || "").trim();
            const source = String(data?.source || "gemini");

            if (!reply) {
                add_message_to_expanded_chat('No recibí respuesta del servidor. Por favor, intenta de nuevo.', 'ai');
                return;
            }

            // Mostrar respuesta
            if (source === 'fallback') {
                add_message_to_expanded_chat(reply, 'ai');
            } else {
                add_message_to_expanded_chat(reply + ' 🤖 (OpenRouter AI)', 'ai');
            }
        })
        .catch((error) => {
            remove_loading_from_expanded_chat();
            console.error('Error al comunicarse con Gemini AI:', error);
            add_message_to_expanded_chat('Lo siento, ocurrió un error al procesar tu pregunta.', 'ai');
        });
}

/**
 * Envía pregunta a Dialogflow desde chat expandido
 */
function send_to_dialogflow_api_expanded(question) {
    const api_url = "http://localhost:3001/api/chat";
    const saved_session_id = localStorage.getItem("dialogflow_session_id");
    const session_id = saved_session_id || `web_${Date.now()}_${Math.floor(Math.random() * 100000)}`;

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
            remove_loading_from_expanded_chat();

            const reply = String(data?.reply || "").trim();
            const returned_session_id = String(data?.session_id || "").trim();
            const confidence = Number(data?.confidence || 0);
            const intent = String(data?.intent || "");

            if (returned_session_id) {
                localStorage.setItem("dialogflow_session_id", returned_session_id);
            }

            const threshold = 0.45;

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
                            const best = results[0];
                            add_message_to_expanded_chat(`(KB) ${best.snippet}`, 'ai');
                            return;
                        }
                        if (reply) add_message_to_expanded_chat(reply + ' (respuesta automática)', 'ai');
                        else add_message_to_expanded_chat('No encontré una respuesta adecuada. Intenta reformular la pregunta.', 'ai');
                    })
                    .catch(err => {
                        console.error('Error buscando en KB:', err);
                        if (reply) add_message_to_expanded_chat(reply + ' (respuesta automática)', 'ai');
                        else add_message_to_expanded_chat('No encontré una respuesta adecuada y la búsqueda local falló.', 'ai');
                    });
                return;
            }

            add_message_to_expanded_chat(reply + ` (Dialogflow — intent: ${intent}, conf: ${confidence.toFixed(2)})`, 'ai');
        })
        .catch((error) => {
            remove_loading_from_expanded_chat();
            console.error('Error al comunicarse con la API de IA:', error);
            add_message_to_expanded_chat('Lo siento, ocurrió un error al procesar tu pregunta.', 'ai');
        });
}

/**
 * Muestra dropdown para seleccionar módulo
 */
function show_module_selector_dropdown() {
    // Remover dropdown existente si hay
    const existing = document.getElementById('module-selector-dropdown');
    if (existing) {
        existing.remove();
        return;
    }

    const badge = document.getElementById('active-module-badge');
    if (!badge) return;

    // Crear dropdown
    const dropdown = document.createElement('div');
    dropdown.id = 'module-selector-dropdown';
    dropdown.className = 'module-selector-dropdown';

    dropdown.innerHTML = `
        <div class="dropdown-item" data-module="principal">
            <span class="material-symbols-outlined">chat</span>
            <span>Chat Principal</span>
        </div>
        <div class="dropdown-item" data-module="sd1">
            <span class="material-symbols-outlined">engineering</span>
            <span>SD1 - Ingeniería de Instrucciones</span>
        </div>
        <div class="dropdown-item" data-module="sd2">
            <span class="material-symbols-outlined">html</span>
            <span>SD2 - Introducción a HTML5</span>
        </div>
        <div class="dropdown-item" data-module="sd3">
            <span class="material-symbols-outlined">palette</span>
            <span>SD3 - Estilos con CSS3</span>
        </div>
        <div class="dropdown-item" data-module="sd4">
            <span class="material-symbols-outlined">code</span>
            <span>SD4 - JavaScript Avanzado</span>
        </div>
    `;

    // Posicionar dropdown
    badge.parentElement.style.position = 'relative';
    badge.parentElement.appendChild(dropdown);

    // Event listeners para items
    dropdown.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', () => {
            const module_id = item.getAttribute('data-module');
            switch_module(module_id);
            dropdown.remove();
        });
    });

    // Cerrar al hacer clic fuera
    setTimeout(() => {
        document.addEventListener('click', function close_dropdown(e) {
            if (!dropdown.contains(e.target) && e.target !== badge) {
                dropdown.remove();
                document.removeEventListener('click', close_dropdown);
            }
        });
    }, 100);
}

// ============================================
// Event Listeners para Badges del Chat Modal
// ============================================

// Esperar a que el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup_modal_badges);
} else {
    setup_modal_badges();
}

function setup_modal_badges() {
    // Agregar event listeners a todos los badges de módulos
    const modal_badges = document.querySelectorAll('.module-badge-btn');

    modal_badges.forEach(badge => {
        badge.addEventListener('click', function () {
            const module_id = this.getAttribute('data-module');

            // Si es SD4, mostrar mensaje de "en construcción"
            if (module_id === 'sd4') {
                add_ai_message('📚 Sesión Didáctica 4: JavaScript Avanzado\n\n🚧 Este contenido se encuentra en desarrollo.\n\nLa UNETI aún no ha publicado oficialmente el material didáctico para esta sesión.\n\nMientras tanto, puedes explorar:\n• SD1: Ingeniería de Instrucciones\n• SD2: Introducción a HTML5\n• SD3: Estilos con CSS3\n\nO preguntarme sobre JavaScript en el Chat General. 💬');
                return;
            }

            // Cambiar al módulo seleccionado
            switch_module(module_id);

            // Mostrar mensaje confirmando el cambio
            const module_names = {
                'sd1': 'SD1: Ingeniería de Instrucciones',
                'sd2': 'SD2: Introducción a HTML5',
                'sd3': 'SD3: Estilos con CSS3'
            };

            if (module_names[module_id]) {
                add_ai_message(`✅ Módulo activado: ${module_names[module_id]}\n\n¿En qué puedo ayudarte con este tema?`);
            }
        });
    });
}
