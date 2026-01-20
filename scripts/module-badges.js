// ============================================
// Badges de Módulos en Chat Modal
// ============================================

/**
 * Agrega badges de módulos al mensaje de bienvenida del chat modal
 */
function add_module_badges_to_chat() {
    // Encontrar el mensaje de bienvenida
    const welcomeMessage = document.querySelector('.message-ai .message-bubble');
    if (!welcomeMessage) return;

    // Verificar si ya existen los badges
    if (welcomeMessage.querySelector('.module-badges-container')) return;

    // Crear contenedor de badges
    const badgesContainer = document.createElement('div');
    badgesContainer.className = 'module-badges-container';
    badgesContainer.innerHTML = `
        <p class="module-badges-label">Selecciona un módulo:</p>
        <div class="module-badges">
            <button class="module-badge-btn" data-module="sd1" title="Ingeniería de Instrucciones">
                <span class="badge-icon">🔧</span>
                <span class="badge-text">SD1</span>
            </button>
            <button class="module-badge-btn" data-module="sd2" title="Introducción a HTML5">
                <span class="badge-icon">📄</span>
                <span class="badge-text">SD2</span>
            </button>
            <button class="module-badge-btn" data-module="sd3" title="Estilos con CSS3">
                <span class="badge-icon">🎨</span>
                <span class="badge-text">SD3</span>
            </button>
            <button class="module-badge-btn" data-module="sd4" title="JavaScript Avanzado">
                <span class="badge-icon">⚡</span>
                <span class="badge-text">SD4</span>
            </button>
        </div>
    `;

    // Agregar al mensaje de bienvenida
    welcomeMessage.appendChild(badgesContainer);

    // Agregar event listeners a los badges
    const badgeButtons = badgesContainer.querySelectorAll('.module-badge-btn');
    badgeButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const moduleId = this.getAttribute('data-module');
            handle_module_badge_click(moduleId);
        });
    });
}

/**
 * Maneja el clic en un badge de módulo del chat modal
 */
function handle_module_badge_click(moduleId) {
    console.log(`📌 Badge de módulo clickeado: ${moduleId}`);

    // Cambiar al módulo seleccionado
    switch_module(moduleId);

    // Abrir vista expandida en modo chat
    if (!is_expanded) {
        toggle_expand_view();
    }

    // Activar modo chat
    activate_chat_mode();

    // Enviar mensaje automático según el módulo
    const moduleMessages = {
        'sd1': '¿Qué es la ingeniería de instrucciones y cómo se aplica en el desarrollo web?',
        'sd2': '¿Cuáles son los fundamentos de HTML5 para el desarrollo frontend?',
        'sd3': '¿Cómo puedo crear diseños modernos y responsivos con CSS3?',
        'sd4': '¿Qué conceptos avanzados de JavaScript debo dominar?'
    };

    const message = moduleMessages[moduleId];
    if (message) {
        setTimeout(() => {
            send_expanded_chat_message(message);
        }, 300);
    }
}

// ============================================
// Botones de Acción por Tipo de Chat
// ============================================

/**
 * Agrega botones de acción al área de chat según el módulo activo
 */
function update_chat_action_buttons() {
    const chatArea = document.getElementById('expanded-chat-area');
    if (!chatArea) return;

    // Buscar o crear contenedor de botones de acción
    let actionsContainer = chatArea.querySelector('.chat-actions-toolbar');

    if (!actionsContainer) {
        actionsContainer = document.createElement('div');
        actionsContainer.className = 'chat-actions-toolbar';

        // Insertar antes del área de mensajes
        const messagesArea = chatArea.querySelector('.expanded-chat-messages');
        if (messagesArea) {
            chatArea.insertBefore(actionsContainer, messagesArea);
        }
    }

    // Clear existing buttons
    actionsContainer.innerHTML = '';

    if (active_module === 'general') {
        // Botones para chat general
        actionsContainer.innerHTML = `
            <div class="chat-actions-left">
                <span class="chat-type-label">📝 Chat General</span>
            </div>
            <div class="chat-actions-right">
                <button class="chat-action-btn" id="save-chat-btn" title="Guardar conversación">
                    <span class="material-symbols-outlined">save</span>
                    <span class="btn-text">Guardar</span>
                </button>
                <button class="chat-action-btn" id="archive-chat-btn" title="Archivar conversación">
                    <span class="material-symbols-outlined">archive</span>
                    <span class="btn-text">Archivar</span>
                </button>
                <button class="chat-action-btn btn-danger" id="delete-chat-btn" title="Eliminar conversación">
                    <span class="material-symbols-outlined">delete</span>
                    <span class="btn-text">Eliminar</span>
                </button>
            </div>
        `;

        // Event listeners para chat general
        setTimeout(() => {
            document.getElementById('save-chat-btn')?.addEventListener('click', save_general_chat);
            document.getElementById('archive-chat-btn')?.addEventListener('click', archive_general_chat);
            document.getElementById('delete-chat-btn')?.addEventListener('click', delete_general_chat);
        }, 100);

    } else {
        // Botones para chats de módulos
        const moduleName = module_names[active_module];
        actionsContainer.innerHTML = `
            <div class="chat-actions-left">
                <span class="chat-type-label">📚 ${moduleName}</span>
            </div>
            <div class="chat-actions-right">
                <button class="chat-action-btn" id="copy-chat-btn" title="Copiar conversación">
                    <span class="material-symbols-outlined">content_copy</span>
                    <span class="btn-text">Copiar</span>
                </button>
                <button class="chat-action-btn" id="restart-chat-btn" title="Reiniciar conversación">
                    <span class="material-symbols-outlined">refresh</span>
                    <span class="btn-text">Reiniciar</span>
                </button>
            </div>
        `;

        // Event listeners para chats de módulos
        setTimeout(() => {
            document.getElementById('copy-chat-btn')?.addEventListener('click', copy_module_chat);
            document.getElementById('restart-chat-btn')?.addEventListener('click', () => restart_module_chat(active_module));
        }, 100);
    }
}

// ============================================
// Acciones de Chat General
// ============================================

/**
 * Guarda una copia de la conversación general
 */
function save_general_chat() {
    const conversation = module_conversations['general'];
    if (!conversation || conversation.length === 0) {
        alert('No hay mensajes para guardar.');
        return;
    }

    // Crear archivo de texto con la conversación
    const text = conversation.map(msg => {
        const type = msg.type === 'user' ? 'Tú' : 'Asistente IA';
        return `[${type}]: ${msg.text}`;
    }).join('\n\n');

    // Descargar como archivo
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chat-general-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    console.log('✅ Chat general guardado');
}

/**
 * Archiva la conversación general
 */
function archive_general_chat() {
    const conversation = module_conversations['general'];
    if (!conversation || conversation.length === 0) {
        alert('No hay mensajes para archivar.');
        return;
    }

    // Guardar en un array de chats archivados
    let archived = JSON.parse(localStorage.getItem('archived_chats') || '[]');
    archived.push({
        type: 'general',
        messages: conversation,
        archived_at: new Date().toISOString()
    });
    localStorage.setItem('archived_chats', JSON.stringify(archived));

    // Limpiar el chat actual
    module_conversations['general'] = [];
    save_conversations();
    load_module_conversation('general');

    alert('Chat archivado correctamente.');
    console.log('📦 Chat general archivado');
}

/**
 * Elimina la conversación general
 */
function delete_general_chat() {
    if (!confirm('¿Estás seguro de que quieres eliminar esta conversación? Esta acción no se puede deshacer.')) {
        return;
    }

    module_conversations['general'] = [];
    save_conversations();
    load_module_conversation('general');

    alert('Conversación eliminada.');
    console.log('🗑️ Chat general eliminado');
}

// ============================================
// Acciones de Chat de Módulos
// ============================================

/**
 * Copia la conversación del módulo al portapapeles
 */
function copy_module_chat() {
    const conversation = module_conversations[active_module];
    if (!conversation || conversation.length === 0) {
        alert('No hay mensajes para copiar.');
        return;
    }

    const text = conversation.map(msg => {
        const type = msg.type === 'user' ? 'Tú' : 'Asistente IA';
        return `[${type}]: ${msg.text}`;
    }).join('\n\n');

    // Copiar al portapapeles
    navigator.clipboard.writeText(text).then(() => {
        alert('Conversación copiada al portapapeles.');
        console.log('📋 Chat copiado al portapapeles');
    }).catch(err => {
        console.error('Error copiando al portapapeles:', err);
        alert('Error al copiar. Intenta de nuevo.');
    });
}

/**
 * Reinicia la conversación del módulo actual
 */
function restart_module_chat(moduleId) {
    if (!confirm(`¿Reiniciar la conversación del módulo ${module_names[moduleId]}? Esto limpiará todos los mensajes.`)) {
        return;
    }

    module_conversations[moduleId] = [];
    save_conversations();
    load_module_conversation(moduleId);

    alert('Conversación reiniciada.');
    console.log(`🔄 Chat del módulo ${moduleId} reiniciado`);
}

console.log('✅ Módulo de badges y acciones cargado');
