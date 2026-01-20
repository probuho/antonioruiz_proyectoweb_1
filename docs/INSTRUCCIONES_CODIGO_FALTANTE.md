# 🔧 INSTRUCCIONES PASO A PASO - CÓDIGO FALTANTE

## ⚠️ IMPORTANTE: Solo falta agregar UNA función al archivo JavaScript

---

## 📝 PASO 1: Abrir el archivo JavaScript

1. Abre el archivo: `scripts/main.js`
2. Ve al **FINAL** del archivo (última línea)
3. Busca la última función (debería ser `send_to_ai_api_expanded`)

---

## 📝 PASO 2: Copiar y pegar el siguiente código

**COPIA TODO EL CÓDIGO DE ABAJO** (desde `/**` hasta el último `}`):

```javascript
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
```

---

## 📝 PASO 3: Pegar el código

1. **PEGA** el código copiado al FINAL del archivo `scripts/main.js`
2. Asegúrate de que esté DESPUÉS de la última función
3. Debe quedar algo así:

```javascript
        });
}

/**
 * Muestra dropdown para seleccionar módulo
 */
function show_module_selector_dropdown() {
    // ... (el código que pegaste)
}
```

---

## 📝 PASO 4: Guardar el archivo

1. Presiona `Ctrl + S` para guardar
2. Cierra el archivo

---

## ✅ PASO 5: Probar la implementación

1. Abre tu navegador
2. Presiona `Ctrl + Shift + R` (hard refresh)
3. Haz clic en el botón "expandir"
4. Haz clic en un módulo (SD1, SD2, SD3 o SD4)
5. Haz clic en el badge del módulo activo (ej: "SD1 - Ingeniería...")
6. Debería aparecer un dropdown con todos los módulos disponibles

---

## 🎯 ¿QUÉ HACE ESTA FUNCIÓN?

Esta función crea un menú dropdown que permite:
- ✅ Ver todos los módulos disponibles
- ✅ Cambiar entre módulos con un clic
- ✅ Mantener conversaciones separadas por módulo
- ✅ Cerrar automáticamente al hacer clic fuera

---

## 🐛 SI ALGO NO FUNCIONA

### Error: "show_module_selector_dropdown is not defined"
**Solución:** Asegúrate de que pegaste el código EXACTAMENTE como está arriba

### El dropdown no aparece
**Solución:** 
1. Verifica que pegaste el código al FINAL del archivo
2. Asegúrate de que no haya errores de sintaxis
3. Abre la consola del navegador (F12) y busca errores

### El dropdown aparece pero no cambia de módulo
**Solución:**
1. Verifica que la función `switch_module()` existe en el archivo
2. Revisa la consola del navegador para ver errores

---

## 📞 DESPUÉS DE AGREGAR EL CÓDIGO

Una vez agregado el código, **TODO ESTARÁ COMPLETO** y podrás:

1. ✅ Cambiar entre módulos con el dropdown
2. ✅ Mantener conversaciones separadas
3. ✅ Volver a la vista de módulos
4. ✅ Ver el footer con el sidebar activo
5. ✅ Usar el nombre único "ASISTENTE IA"

---

**¡Eso es todo!** Solo necesitas agregar esta función y la implementación estará 100% completa.
