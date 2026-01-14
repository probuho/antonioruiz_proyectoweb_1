# AGENTS Guidelines for This Repository

Este repositorio contiene una aplicación web simple desarrollada con HTML5, CSS3 y JavaScript vanilla. El proyecto integra una API de Inteligencia Artificial para crear un chatbot/FAQ que responde preguntas automáticamente. Este archivo proporciona las directrices y reglas que cualquier agente de IA debe seguir al trabajar en este proyecto.

## Descripción del Proyecto

Este es un proyecto académico para la Unidad Curricular "Inteligencia Artificial" de la UNETI. El objetivo es crear una aplicación web simple que demuestre la integración básica de IA en el desarrollo frontend, aplicando principios de ingeniería de instrucciones.

### Objetivo Principal

Crear una aplicación web que:
- Permita a los usuarios escribir preguntas en una interfaz simple
- Envíe esas preguntas a una API de IA preentrenada
- Muestre las respuestas generadas por la IA
- Maneje errores básicos de manera elegante

### Caso de Uso

Chatbot/FAQ que mejora la interacción del usuario proporcionando respuestas instantáneas y precisas a consultas frecuentes.

## Estructura Técnica del Proyecto

### Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (vanilla, sin frameworks)
- **IA**: API preentrenada para procesamiento de lenguaje natural (NLP)
  - Opciones sugeridas: Dialogflow de Google o Microsoft LUIS
- **Herramientas de Desarrollo**: Visual Studio Code
- **Servidor**: Servidor local (XAMPP) o hosting en la nube (Netlify/Vercel)

### Estructura de Archivos Esperada

```
antonioruiz_proyectoweb_1/
├── AGENTS.md (este archivo)
├── index.html (página principal)
├── styles/
│   └── main.css (estilos CSS3)
├── scripts/
│   └── main.js (lógica de la aplicación)
└── README.md (documentación del proyecto)
```

## Reglas No Negociables

**Estas reglas son ABSOLUTAS y deben seguirse en TODO momento:**

1. **NO MENTIR**: Nunca inventar información técnica, URLs de APIs, credenciales o funcionalidades que no existen.

2. **NO INVENTAR**: No crear código, estructuras o soluciones que no estén basadas en información real y verificable.

3. **NO ESPECULAR**: No asumir cómo funcionan las APIs o tecnologías sin información confirmada.

4. **NO ALUCINAR**: No generar código de APIs, endpoints o servicios que no existen o no están documentado o contenidos fuera del documento IA-UNETI.md.

5. **EVITAR SUPUESTOS**: Si se requiere información adicional (como claves de API, endpoints específicos, documentación técnica), el agente DEBE preguntar al usuario. No hay límite de preguntas permitidas.

6. **INDAGAR SIEMPRE**: Cuando falte información crítica para el desarrollo, el agente debe solicitarla explícitamente al usuario antes de proceder.

7. **Utilizar pnpm**: en todo momento en caso de necesitar utilizar alguna libreria, el agente no puede utilizar npm, debe utilizar pnpm
## Convenciones de Código

### Nomenclatura (Snake Case)

- **Archivos**: Usar snake_case para nombres de archivos
  - Ejemplo: `main_script.js`, `api_handler.js`, `error_handler.js`

- **Variables y funciones**: Usar snake_case en JavaScript
  - Ejemplo: `user_question`, `api_response`, `handle_api_error()`

- **Clases CSS**: Usar snake_case o kebab-case (preferible kebab-case para CSS)
  - Ejemplo: `.chat-container`, `.user-input`, `.response-area`

### Clean Code

- **Código claro y legible**: Cada función debe tener un propósito único y bien definido
- **Comentarios descriptivos**: Explicar el "por qué" cuando el código no es autoexplicativo
- **Organización modular**: Separar la lógica en funciones reutilizables
- **Manejo de errores**: Implementar try-catch y validaciones apropiadas
- **Sin código muerto**: Eliminar comentarios y código no utilizado

### Convenciones UX/UI

- **Diseño responsivo**: La aplicación debe funcionar en diferentes tamaños de pantalla
- **Feedback visual**: Mostrar estados de carga, éxito y error claramente
- **Accesibilidad**: Usar etiquetas semánticas HTML5 y atributos ARIA cuando sea necesario
- **Experiencia de usuario fluida**: Interfaz intuitiva y fácil de usar
- **Mensajes de error amigables**: Los errores deben comunicarse de manera clara al usuario

## Instrucciones de Desarrollo

### Configuración Inicial

1. **Estructura de archivos**: Crear la estructura de carpetas según se especifica arriba
2. **HTML5 semántico**: Usar etiquetas semánticas (`<header>`, `<main>`, `<section>`, etc.)
3. **CSS3 organizado**: Separar estilos en archivos CSS dedicados
4. **JavaScript modular**: Organizar el código JavaScript en funciones lógicas

### Integración de API de IA

**IMPORTANTE**: Antes de implementar la integración con la API de IA:

1. **Preguntar al usuario**:
   - ¿Qué API de IA se utilizará? (Dialogflow, LUIS, otra)
   - ¿Tiene las credenciales/claves de API?
   - ¿Tiene acceso a la documentación de la API?

2. **No asumir**:
   - No inventar endpoints de API
   - No crear claves de API ficticias
   - No especular sobre la estructura de respuestas de la API

3. **Implementación**:
   - Usar Fetch API o XMLHttpRequest para las solicitudes
   - Manejar respuestas asíncronas correctamente
   - Implementar manejo de errores robusto

### Flujo de la Aplicación

1. **Interfaz de Usuario**:
   - Campo de entrada para preguntas del usuario
   - Botón para enviar la pregunta
   - Área para mostrar respuestas de la IA
   - Indicadores de estado (cargando, error, éxito)

2. **Lógica de la Aplicación**:
   - Capturar la entrada del usuario
   - Validar la entrada antes de enviar
   - Enviar la pregunta a la API de IA
   - Procesar la respuesta de la API
   - Mostrar la respuesta en la interfaz
   - Manejar errores (timeout, red, API, etc.)

3. **Manejo de Errores**:
   - Errores de red (sin conexión, timeout)
   - Errores de API (respuestas inválidas, errores de autenticación)
   - Errores de validación (entrada vacía, formato incorrecto)
   - Mostrar mensajes de error claros y útiles al usuario

### Pruebas

- Probar la aplicación en diferentes navegadores
- Verificar que la interfaz es responsiva
- Probar el manejo de errores (desconectar internet, enviar solicitudes inválidas)
- Validar que los mensajes de error son claros

### Despliegue

- Preparar la aplicación para despliegue en servidor local (XAMPP) o en la nube (Netlify/Vercel)
- Asegurar que todas las rutas de archivos son relativas
- Verificar que no hay referencias a localhost o rutas absolutas en producción

## Ingeniería de Instrucciones

Este proyecto debe demostrar comprensión de ingeniería de instrucciones:

- **Código claro y organizado**: Fácil de leer y entender
- **Mantenibilidad**: Otros desarrolladores pueden modificar el código fácilmente
- **Escalabilidad**: El código puede extenderse con nuevas funcionalidades
- **Optimización**: El código es eficiente y no tiene redundancias
- **Documentación**: El código está bien comentado donde sea necesario

## Comandos Útiles

Para probar la aplicación localmente:

- **Servidor local simple**: Usar un servidor HTTP simple con Node.js: `npx http-server`
- **XAMPP**: Colocar los archivos en la carpeta `htdocs` y acceder vía `http://localhost/nombre_proyecto`
- **Netlify/Vercel**: Arrastrar la carpeta del proyecto a la plataforma

## Notas Importantes

- Este es un proyecto académico, por lo que el código debe ser educativo y bien documentado
- La prioridad es la claridad y la comprensión, no necesariamente la optimización extrema
- El proyecto debe funcionar sin dependencias externas complejas (solo la API de IA)
- Todas las decisiones técnicas deben estar justificadas y documentadas

---

**Recuerda**: Si necesitas información adicional en cualquier momento del desarrollo, pregunta al usuario. Es mejor hacer muchas preguntas que asumir información incorrecta.
