# Contexto del proyecto e indexación

_Exported on 1/14/2026 at 09:55:01 GMT-4 from Cursor (2.3.35)_

---

**User**

@Inteligencia artificial UNETI eneste directorio tenemos un archivo llamado @IA-UNETI.md en el esta todo el contexto que necesitas para este proyecto pero antes de hacer codigo quiero que consumas el repositorio que esta en la carpeta C:\Users\anton\Desktop\Inteligencia artificial UNETI\agents.md-main pero antes de que pasemos a definir y planificar quiero que indexes la informacion y me cuentes que comprendes que hay que hacer hasta ahora

---

**Cursor**

Revisando el repositorio en `agents.md-main` y analizando el contexto para entender qué hay que hacer.



## Resumen de lo que comprendo

### Contexto del curso (IA-UNETI.md)

1. Objetivo del proyecto:
   
   - Crear una aplicación web simple que integre IA.
   - Caso de uso sugerido: chatbot/FAQ que responda preguntas automáticamente.
   - Debe mejorar la interacción del usuario con respuestas instantáneas.

2. Requisitos técnicos:
   
   - Frontend: HTML5, CSS3, JavaScript.
   - IA: API preentrenada (Dialogflow de Google o Microsoft LUIS).
   - Herramientas: Visual Studio Code, servidor local (XAMPP) o hosting en la nube (Netlify/Vercel).

3. Estructura del proyecto:
   
   - Interfaz simple con campo de entrada para preguntas y área para mostrar respuestas.
   - Integración con API de IA mediante JavaScript (AJAX/Fetch API).
   - Manejo de errores.
   - Pruebas y despliegue.

### Repositorio agents.md-main

- Es un ejemplo de sitio web con Next.js.
- Usa Next.js 16, React 19, TypeScript y Tailwind CSS.
- Puede servir como referencia de estructura y estilo, aunque el proyecto del curso es más simple (HTML/CSS/JS puro).

### Lo que hay que hacer

1. Crear una aplicación web simple (HTML/CSS/JS) que:
   
   - Tenga una interfaz para que el usuario escriba preguntas.
   - Envíe esas preguntas a una API de IA.
   - Muestre las respuestas generadas por la IA.
   - Maneje errores básicos.

2. El proyecto debe demostrar:
   
   - Comprensión de ingeniería de instrucciones (código claro y organizado).
   - Integración básica de IA en desarrollo web.
   - Buenas prácticas de frontend.

¿Quieres que usemos el repositorio `agents.md-main` como referencia de estructura, o prefieres empezar desde cero con HTML/CSS/JS puro según las instrucciones del curso?

---

**User**

bien primero que nada quiero que des esta informacion de lo que hay que hacer 

Lo que hay que hacer
Crear una aplicación web simple (HTML/CSS/JS) que:
Tenga una interfaz para que el usuario escriba preguntas.
Envíe esas preguntas a una API de IA.
Muestre las respuestas generadas por la IA.
Maneje errores básicos.
El proyecto debe demostrar:
Comprensión de ingeniería de instrucciones (código claro y organizado).
Integración básica de IA en desarrollo web.
Buenas prácticas de frontend.

y tambien :

Contexto del curso (IA-UNETI.md)
Objetivo del proyecto:
Crear una aplicación web simple que integre IA.
Caso de uso sugerido: chatbot/FAQ que responda preguntas automáticamente.
Debe mejorar la interacción del usuario con respuestas instantáneas.
Requisitos técnicos:
Frontend: HTML5, CSS3, JavaScript.
IA: API preentrenada (Dialogflow de Google o Microsoft LUIS).
Herramientas: Visual Studio Code, servidor local (XAMPP) o hosting en la nube (Netlify/Vercel).
Estructura del proyecto:
Interfaz simple con campo de entrada para preguntas y área para mostrar respuestas.
Integración con API de IA mediante JavaScript (AJAX/Fetch API).
Manejo de errores.
Pruebas y despliegue.

vamos a crear un proyecto nuevo pero previo a eso necesito que crees una carpeta para este proyecto nuevo y del mismo modo en que se solicita en la actividad "tarea"lo vas a llamar como solicita la pauta en mi caso vamos a utlizar este nombre para el directorio del proyeto. "antonioruiz_proyectoweb_1" y del directorio repositorio agents.md-main vamos a utilizar la estructura del archivo llamado AGENTS.md y vas a colocar alli como es la estructura del archivo la adaptacion del contexto de este proyecto que vamos a construir de antemano  te pido que en las reglas sea considerado como regla no negociable.

no mentir
no inventar
no especular
no alucinar
evitar hablar de cosas basadas en supuestos
si la IA , agente o como se defina requiere informacion adicional debe indagarla con el usuario no hay limite de preguntas del modelo IA para el usuario.
respetar el uso de snake case 
respetar las convenciones UX/UI
respetar las convenciones de clean code

---

**Cursor**

Revisando la estructura de `AGENTS.md` para adaptarlo a este proyecto. Luego crearemos la carpeta del proyecto y el archivo `AGENTS.md` con las reglas no negociables.



Creando la carpeta del proyecto y el archivo `AGENTS.md` adaptado a este proyecto.



Creando el archivo `AGENTS.md` con la estructura adaptada a este proyecto:

```markdown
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

4. **NO ALUCINAR**: No generar código de APIs, endpoints o servicios que no existen o no están documentados.

5. **EVITAR SUPUESTOS**: Si se requiere información adicional (como claves de API, endpoints específicos, documentación técnica), el agente DEBE preguntar al usuario. No hay límite de preguntas permitidas.

6. **INDAGAR SIEMPRE**: Cuando falte información crítica para el desarrollo, el agente debe solicitarla explícitamente al usuario antes de proceder.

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

- **Servidor local simple**: Usar un servidor HTTP simple (Python: `python -m http.server 8000` o Node: `npx http-server`)
- **XAMPP**: Colocar los archivos en la carpeta `htdocs` y acceder vía `http://localhost/nombre_proyecto`
- **Netlify/Vercel**: Arrastrar la carpeta del proyecto a la plataforma

## Notas Importantes

- Este es un proyecto académico, por lo que el código debe ser educativo y bien documentado
- La prioridad es la claridad y la comprensión, no necesariamente la optimización extrema
- El proyecto debe funcionar sin dependencias externas complejas (solo la API de IA)
- Todas las decisiones técnicas deben estar justificadas y documentadas

---

**Recuerda**: Si necesitas información adicional en cualquier momento del desarrollo, pregunta al usuario. Es mejor hacer muchas preguntas que asumir información incorrecta.

```

Carpeta del proyecto y archivo `AGENTS.md` creados. Resumen:

## Lo que se ha creado

1. Carpeta del proyecto: `antonioruiz_proyectoweb_1`
2. Archivo `AGENTS.md` con:
   - Descripción del proyecto y objetivos
   - Estructura técnica (HTML5, CSS3, JavaScript)
   - Reglas no negociables (no mentir, no inventar, no especular, no alucinar, indagar siempre)
   - Convenciones de código:
     - Snake case para archivos y variables
     - Clean code
     - Convenciones UX/UI
   - Instrucciones de desarrollo paso a paso
   - Guía para integración de API de IA (con énfasis en preguntar antes de asumir)
   - Flujo de la aplicación
   - Notas sobre ingeniería de instrucciones

## Características del AGENTS.md

- Reglas no negociables: el agente debe preguntar si falta información
- Convenciones claras: snake_case, clean code, UX/UI
- Enfoque educativo: prioriza claridad y documentación
- Sin asumir: se enfatiza preguntar antes de inventar

El archivo está listo y servirá como guía para cualquier agente de IA que trabaje en este proyecto.

¿Quieres que revisemos algo específico del `AGENTS.md` o seguimos con la siguiente fase del proyecto?

---

**User**

bien creo que podemos comenzar ahora 

aqui hay un codigo de ejemplo que debe ser responsivo , he utilizado STITCH de google para esta evaluacion. pero como sabes el peso de la informacion del proyecto es mas importante que esa visual que te dejo el codigo mas abajo,sin embargo el visual me atrae y quiero conservarlo ese efecto glassmorph ahora el resto de nombres y cosas raras que tiene no es obligatoriamente conservarlo a menos que esten en el contexto del proyecto 

<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>IA UNETI - AI Chatbot Interface</title>
<!-- Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Theme Configuration -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2b8cee",
                        "background-light": "#f6f7f8",
                        "background-dark": "#101922",
                    },
                    fontFamily: {
                        "display": ["Space Grotesk", "sans-serif"],
                        "sans": ["Space Grotesk", "sans-serif"],
                    },
                    backgroundImage: {
                        'mesh-gradient': 'radial-gradient(at 0% 0%, hsla(253,16%,7%,1) 0, transparent 50%), radial-gradient(at 50% 0%, hsla(225,39%,30%,1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(339,49%,30%,1) 0, transparent 50%)',
                    }
                },
            },
        }
    </script>
<style>
        /* Custom Glassmorphism Utilities */
        .glass-panel {
            background: rgba(17, 26, 34, 0.4);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }

        .glass-bubble-ai {
            background: rgba(35, 54, 72, 0.6);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
    
        .glass-input {
            background: rgba(0, 0, 0, 0.3);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
    
        /* Mesh Gradient Background Animation base (static for now but set up for depth) */
        .mesh-bg {
            background-color: #111a22;
            background-image: 
                radial-gradient(at 0% 100%, hsla(253,16%,7%,1) 0, transparent 50%), 
                radial-gradient(at 50% 100%, hsla(225,39%,25%,1) 0, transparent 50%), 
                radial-gradient(at 100% 100%, hsla(339,49%,25%,1) 0, transparent 50%),
                radial-gradient(circle at 20% 20%, rgba(43, 140, 238, 0.4) 0%, transparent 40%),
                radial-gradient(circle at 80% 80%, rgba(100, 50, 200, 0.3) 0%, transparent 40%);
            background-size: cover;
            background-attachment: fixed;
        }
    </style>

</head>
<body class="mesh-bg min-h-screen text-white font-display overflow-hidden flex flex-col">
<!-- Top Navigation -->
<header class="w-full px-8 py-6 z-50">
<div class="max-w-[1400px] mx-auto flex items-center justify-between glass-panel rounded-2xl px-6 py-3">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shadow-[0_0_15px_rgba(43,140,238,0.5)]">
<span class="material-symbols-outlined text-[20px]">school</span>
</div>
<h2 class="text-white text-lg font-bold tracking-wide">UNETI <span class="font-light text-white/60 mx-2">|</span> Academic Portal</h2>
</div>
<nav class="hidden md:flex items-center gap-8">
<a class="text-white/80 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all text-sm font-medium" href="#">About</a>
<a class="text-white/80 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all text-sm font-medium" href="#">Course</a>
<a class="text-white/80 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all text-sm font-medium" href="#">GitHub</a>
</nav>
<div class="flex items-center gap-4">
<button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
<span class="material-symbols-outlined text-white/80">settings</span>
</button>
<div class="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-500 p-[1px]">
<div class="w-full h-full rounded-full bg-background-dark overflow-hidden">
<img alt="User Avatar" class="w-full h-full object-cover opacity-80" data-alt="Portrait of a user" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7TcxXF4XcOPtLofo9rqDN2_hBlCJlZZidmxjxts6wubRJb74B_M6bQy5E5Ab8vvfpGMTWSkk2REsNe105EZBTPW3tCzIKbZy5cGBKO36nbX1K7R7gZEIRQaj75UzNxHmz4SVCM6EryHRZTyB3hhdFv9g0OACae9DiQvKbSGz6lVz6UeuNuBOWC9E9tgHPYwXMGKXSOQEdFPwBgatpHmDGOrVRdd5eQWOdLRGOy6j-caw5wixhO71stDZNJAFNdY6OFi-ww22OzUrN"/>
</div>
</div>
</div>
</div>
</header>
<!-- Main Content -->
<main class="flex-1 flex flex-col lg:flex-row max-w-[1400px] w-full mx-auto px-4 sm:px-8 pb-8 gap-8 overflow-hidden h-[calc(100vh-100px)]">
<!-- Left Column: Hero Section -->
<div class="lg:w-3/5 flex flex-col justify-center items-start lg:pr-12 relative z-10 overflow-y-auto lg:overflow-visible">
<!-- Decorative Badge -->
<div class="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-input mb-8 border border-primary/30 shadow-[0_0_20px_rgba(43,140,238,0.2)]">
<span class="relative flex h-2 w-2">
<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
<span class="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
</span>
<span class="text-xs font-semibold tracking-wider text-primary uppercase">Inteligencia Artificial Course 2024</span>
</div>
<h1 class="text-5xl md:text-7xl font-bold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50 drop-shadow-sm">
                IA UNETI
            </h1>
<h2 class="text-2xl md:text-3xl font-light text-white/90 mb-6 leading-snug">
                Explorando la <span class="text-primary font-semibold relative inline-block">
                    Inteligencia Artificial
                    <svg class="absolute w-full h-2 -bottom-1 left-0 text-primary/40" preserveaspectratio="none" viewbox="0 0 100 10">
<path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" stroke-width="2"></path>
</svg>
</span>
</h2>
<p class="text-lg text-white/70 max-w-xl leading-relaxed mb-10">
                A specialized chatbot interface designed for the 2024 AI curriculum. Interact with our model to learn about neural networks, machine learning algorithms, and the future of technology.
            </p>
<div class="flex flex-wrap gap-4">
<div class="flex items-center gap-3 glass-panel px-5 py-3 rounded-xl transition hover:bg-white/5 cursor-pointer group">
<div class="p-2 rounded-lg bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span class="material-symbols-outlined">neurology</span>
</div>
<div>
<p class="text-sm font-bold">Neural Networks</p>
<p class="text-xs text-white/50">Module 01</p>
</div>
</div>
<div class="flex items-center gap-3 glass-panel px-5 py-3 rounded-xl transition hover:bg-white/5 cursor-pointer group">
<div class="p-2 rounded-lg bg-purple-500/20 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
<span class="material-symbols-outlined">code_blocks</span>
</div>
<div>
<p class="text-sm font-bold">Python & PyTorch</p>
<p class="text-xs text-white/50">Module 02</p>
</div>
</div>
</div>
</div>
<!-- Right Column: Chat Interface -->
<div class="lg:w-2/5 flex flex-col h-full pb-4 relative z-20">
<div class="glass-panel w-full h-full rounded-[2rem] flex flex-col overflow-hidden relative border border-white/10 shadow-2xl">
<!-- Chat Header -->
<div class="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-white/5 backdrop-blur-md z-10">
<div class="flex items-center gap-3">
<div class="relative">
<div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-cyan-400 p-[2px]">
<div class="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
<span class="material-symbols-outlined text-white text-lg">smart_toy</span>
</div>
</div>
<div class="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#111a22] rounded-full"></div>
</div>
<div>
<h3 class="text-sm font-bold text-white">IA Assistant</h3>
<p class="text-xs text-primary flex items-center gap-1">
<span class="w-1 h-1 rounded-full bg-primary animate-pulse"></span> Online
                            </p>
</div>
</div>
<button class="text-white/50 hover:text-white transition-colors">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
<!-- Chat Messages Area -->
<div class="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
<!-- Date Separator -->
<div class="flex justify-center">
<span class="text-[10px] font-medium text-white/30 uppercase tracking-widest bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">Today</span>
</div>
<!-- AI Message -->
<div class="flex items-start gap-3">
<div class="w-8 h-8 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center mt-1">
<span class="material-symbols-outlined text-white/70 text-sm">smart_toy</span>
</div>
<div class="flex flex-col gap-1 max-w-[85%]">
<span class="text-[11px] text-white/40 ml-1">IA Assistant • 10:42 AM</span>
<div class="glass-bubble-ai px-5 py-3 rounded-2xl rounded-tl-sm text-sm leading-relaxed text-gray-100 shadow-md">
<p>Hello! I am the IA UNETI assistant. 👋</p>
<p class="mt-2">I'm trained on the course curriculum. Ask me anything about Neural Networks, Data Processing, or Python implementation.</p>
</div>
</div>
</div>
<!-- User Message -->
<div class="flex items-end justify-end gap-3">
<div class="flex flex-col items-end gap-1 max-w-[85%]">
<div class="bg-primary px-5 py-3 rounded-2xl rounded-br-sm text-sm leading-relaxed text-white shadow-[0_4px_15px_rgba(43,140,238,0.3)]">
<p>Can you explain the difference between supervised and unsupervised learning?</p>
</div>
<span class="text-[11px] text-white/40 mr-1">You • 10:44 AM</span>
</div>
</div>
<!-- AI Typing Indicator -->
<div class="flex items-start gap-3">
<div class="w-8 h-8 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center mt-1">
<span class="material-symbols-outlined text-white/70 text-sm">smart_toy</span>
</div>
<div class="glass-bubble-ai px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1">
<span class="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce"></span>
<span class="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce delay-75"></span>
<span class="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce delay-150"></span>
</div>
</div>
</div>
<!-- Chat Input Area -->
<div class="p-4 bg-gradient-to-t from-[#111a22]/80 to-transparent">
<div class="glass-input p-1.5 rounded-full flex items-center gap-2 relative">
<button class="w-10 h-10 rounded-full flex items-center justify-center text-white/60 hover:text-primary hover:bg-white/5 transition-all">
<span class="material-symbols-outlined text-xl">add_circle</span>
</button>
<input class="flex-1 bg-transparent border-none text-white placeholder-white/40 focus:ring-0 text-sm px-2" placeholder="Type your question about AI..." type="text"/>
<button class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shadow-lg hover:shadow-primary/50 hover:scale-105 transition-all">
<span class="material-symbols-outlined text-xl -ml-0.5 mt-0.5">send</span>
</button>
</div>
<div class="text-center mt-2">
<p class="text-[10px] text-white/30">AI may produce inaccurate information.</p>
</div>
</div>
</div>
<!-- Floating Decorative Element behind chat -->
<div class="absolute -top-10 -right-10 w-64 h-64 bg-primary rounded-full mix-blend-overlay filter blur-[100px] opacity-30 pointer-events-none"></div>
<div class="absolute bottom-10 -left-10 w-48 h-48 bg-purple-600 rounded-full mix-blend-overlay filter blur-[80px] opacity-30 pointer-events-none"></div>
</div>
</main>
<script>
        // Simple script to scroll chat to bottom on load
        window.onload = function() {
            const chatContainer = document.querySelector('.scrollbar-hide');
            if(chatContainer) {
                chatContainer.scrollTop = chatContainer.scrollHeight;
            }
        }
    </script>
</body></html>

---

**Cursor**

Revisando `AGENTS.md` actualizado. Luego crearemos la estructura del proyecto, conservando el efecto glassmorphism y adaptándolo al contexto del proyecto UNETI.



Creando la estructura del proyecto: conservando el efecto glassmorphism, adaptándolo al contexto UNETI y usando solo HTML5, CSS3 y JavaScript vanilla (sin frameworks). Creando los archivos necesarios.



Creando los archivos del proyecto, empezando por el HTML semántico:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Aplicación web de chatbot con IA para la Unidad Curricular Inteligencia Artificial de la UNETI">
    <title>IA UNETI - Chatbot con Inteligencia Artificial</title>

    <!-- Fuentes -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">

    <!-- Material Symbols para iconos -->
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">

    <!-- Estilos principales -->
    <link rel="stylesheet" href="styles/main.css">
</head>
<body>
    <!-- Navegación superior -->
    <header class="header">
        <div class="header-container">
            <div class="header-logo">
                <div class="logo-icon">
                    <span class="material-symbols-outlined">school</span>
                </div>
                <h2 class="header-title">
                    UNETI <span class="header-separator">|</span> Portal Académico
                </h2>
            </div>

            <nav class="header-nav">
                <a href="#" class="nav-link">Acerca de</a>
                <a href="#" class="nav-link">Curso</a>
                <a href="#" class="nav-link">GitHub</a>
            </nav>

            <div class="header-actions">
                <button class="icon-button" aria-label="Configuración">
                    <span class="material-symbols-outlined">settings</span>
                </button>
            </div>
        </div>
    </header>

    <!-- Contenido principal -->
    <main class="main-content">
        <!-- Columna izquierda: Sección de presentación -->
        <section class="hero-section">
            <!-- Badge informativo -->
            <div class="info-badge">
                <span class="status-indicator">
                    <span class="status-pulse"></span>
                    <span class="status-dot"></span>
                </span>
                <span class="badge-text">Curso Inteligencia Artificial 2025</span>
            </div>

            <h1 class="hero-title">IA UNETI</h1>

            <h2 class="hero-subtitle">
                Explorando la <span class="highlight-text">Inteligencia Artificial</span>
            </h2>

            <p class="hero-description">
                Un chatbot especializado diseñado para el currículo de IA 2025. Interactúa con nuestro asistente para aprender sobre ingeniería de instrucciones, desarrollo frontend y la integración de IA en aplicaciones web.
            </p>

            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <span class="material-symbols-outlined">code</span>
                    </div>
                    <div class="feature-content">
                        <p class="feature-title">Ingeniería de Instrucciones</p>
                        <p class="feature-subtitle">Sesión 01</p>
                    </div>
                </div>

                <div class="feature-card">
                    <div class="feature-icon feature-icon-secondary">
                        <span class="material-symbols-outlined">web</span>
                    </div>
                    <div class="feature-content">
                        <p class="feature-title">Desarrollo Frontend</p>
                        <p class="feature-subtitle">Sesión 02</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Columna derecha: Interfaz de chat -->
        <section class="chat-section">
            <div class="chat-container">
                <!-- Encabezado del chat -->
                <div class="chat-header">
                    <div class="chat-header-info">
                        <div class="chat-avatar-container">
                            <div class="chat-avatar">
                                <span class="material-symbols-outlined">smart_toy</span>
                            </div>
                            <div class="chat-status-dot"></div>
                        </div>
                        <div class="chat-header-text">
                            <h3 class="chat-title">Asistente IA</h3>
                            <p class="chat-status">
                                <span class="status-dot-small"></span> En línea
                            </p>
                        </div>
                    </div>
                    <button class="icon-button" aria-label="Más opciones">
                        <span class="material-symbols-outlined">more_vert</span>
                    </button>
                </div>

                <!-- Área de mensajes -->
                <div class="chat-messages" id="chat-messages">
                    <!-- Separador de fecha -->
                    <div class="date-separator">
                        <span class="date-text">Hoy</span>
                    </div>

                    <!-- Mensaje de bienvenida de la IA -->
                    <div class="message message-ai">
                        <div class="message-avatar">
                            <span class="material-symbols-outlined">smart_toy</span>
                        </div>
                        <div class="message-content">
                            <span class="message-meta">Asistente IA • <span id="current-time"></span></span>
                            <div class="message-bubble message-bubble-ai">
                                <p>¡Hola! Soy el asistente IA de UNETI. 👋</p>
                                <p class="message-text-secondary">Estoy entrenado en el currículo del curso. Puedes preguntarme sobre Ingeniería de Instrucciones, Desarrollo Frontend, HTML5, CSS3, JavaScript o la integración de IA en aplicaciones web.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Área de entrada -->
                <div class="chat-input-area">
                    <div class="chat-input-container">
                        <button class="input-icon-button" aria-label="Agregar archivo">
                            <span class="material-symbols-outlined">add_circle</span>
                        </button>
                        <input 
                            type="text" 
                            id="user-input" 
                            class="chat-input" 
                            placeholder="Escribe tu pregunta sobre IA..."
                            aria-label="Campo de entrada para preguntas"
                        >
                        <button 
                            id="send-button" 
                            class="send-button" 
                            aria-label="Enviar mensaje"
                        >
                            <span class="material-symbols-outlined">send</span>
                        </button>
                    </div>
                    <div class="input-footer">
                        <p class="input-warning">La IA puede producir información inexacta.</p>
                    </div>
                </div>
            </div>

            <!-- Elementos decorativos de fondo -->
            <div class="decorative-blur decorative-blur-1"></div>
            <div class="decorative-blur decorative-blur-2"></div>
        </section>
    </main>

    <!-- Indicador de carga (oculto por defecto) -->
    <div class="loading-indicator" id="loading-indicator" aria-hidden="true">
        <div class="message message-ai">
            <div class="message-avatar">
                <span class="material-symbols-outlined">smart_toy</span>
            </div>
            <div class="message-bubble message-bubble-ai typing-indicator">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        </div>
    </div>

    <!-- Scripts -->
    <script src="scripts/main.js"></script>
</body>
</html>

```

Creando el archivo CSS con el efecto glassmorphism y diseño responsivo:

```css
/* ============================================
   Variables CSS y Configuración Base
   ============================================ */

:root {
    --color-primary: #2b8cee;
    --color-primary-dark: #1e6bb8;
    --color-background-light: #f6f7f8;
    --color-background-dark: #101922;
    --color-background-mesh: #111a22;
    --color-white: #ffffff;
    --color-white-90: rgba(255, 255, 255, 0.9);
    --color-white-80: rgba(255, 255, 255, 0.8);
    --color-white-70: rgba(255, 255, 255, 0.7);
    --color-white-60: rgba(255, 255, 255, 0.6);
    --color-white-50: rgba(255, 255, 255, 0.5);
    --color-white-40: rgba(255, 255, 255, 0.4);
    --color-white-30: rgba(255, 255, 255, 0.3);
    --color-white-10: rgba(255, 255, 255, 0.1);
    --color-white-5: rgba(255, 255, 255, 0.05);
    --color-black-30: rgba(0, 0, 0, 0.3);
    --color-black-20: rgba(0, 0, 0, 0.2);
    --color-purple: #6432c8;
    --color-cyan: #00d4ff;
    --color-green: #10b981;

    --font-display: 'Space Grotesk', sans-serif;
    --font-size-xs: 0.625rem;    /* 10px */
    --font-size-sm: 0.75rem;     /* 12px */
    --font-size-base: 1rem;      /* 16px */
    --font-size-lg: 1.125rem;    /* 18px */
    --font-size-xl: 1.25rem;     /* 20px */
    --font-size-2xl: 1.5rem;     /* 24px */
    --font-size-3xl: 1.875rem;   /* 30px */
    --font-size-4xl: 2.25rem;    /* 36px */
    --font-size-5xl: 3rem;       /* 48px */
    --font-size-6xl: 3.75rem;    /* 60px */
    --font-size-7xl: 4.5rem;     /* 72px */

    --spacing-xs: 0.25rem;   /* 4px */
    --spacing-sm: 0.5rem;    /* 8px */
    --spacing-md: 1rem;      /* 16px */
    --spacing-lg: 1.5rem;    /* 24px */
    --spacing-xl: 2rem;      /* 32px */
    --spacing-2xl: 3rem;     /* 48px */

    --border-radius-sm: 0.5rem;
    --border-radius-md: 1rem;
    --border-radius-lg: 1.5rem;
    --border-radius-xl: 2rem;
    --border-radius-full: 9999px;

    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
    --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1);
    --shadow-2xl: 0 25px 50px rgba(0, 0, 0, 0.25);
    --shadow-primary: 0 0 15px rgba(43, 140, 238, 0.5);
    --shadow-primary-lg: 0 4px 15px rgba(43, 140, 238, 0.3);

    --blur-sm: 10px;
    --blur-md: 20px;
    --blur-lg: 30px;
}

/* ============================================
   Reset y Estilos Base
   ============================================ */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    font-size: 16px;
    scroll-behavior: smooth;
}

body {
    font-family: var(--font-display);
    background-color: var(--color-background-mesh);
    color: var(--color-white);
    min-height: 100vh;
    overflow-x: hidden;
    line-height: 1.6;
}

/* Fondo con gradiente mesh */
body::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--color-background-mesh);
    background-image: 
        radial-gradient(at 0% 100%, hsla(253, 16%, 7%, 1) 0, transparent 50%),
        radial-gradient(at 50% 100%, hsla(225, 39%, 25%, 1) 0, transparent 50%),
        radial-gradient(at 100% 100%, hsla(339, 49%, 25%, 1) 0, transparent 50%),
        radial-gradient(circle at 20% 20%, rgba(43, 140, 238, 0.4) 0%, transparent 40%),
        radial-gradient(circle at 80% 80%, rgba(100, 50, 200, 0.3) 0%, transparent 40%);
    background-size: cover;
    background-attachment: fixed;
    z-index: -1;
    pointer-events: none;
}

/* ============================================
   Utilidades Glassmorphism
   ============================================ */

.glass-panel {
    background: rgba(17, 26, 34, 0.4);
    backdrop-filter: blur(var(--blur-md));
    -webkit-backdrop-filter: blur(var(--blur-md));
    border: 1px solid var(--color-white-10);
    box-shadow: var(--shadow-lg);
}

.glass-bubble-ai {
    background: rgba(35, 54, 72, 0.6);
    backdrop-filter: blur(var(--blur-sm));
    -webkit-backdrop-filter: blur(var(--blur-sm));
    border: 1px solid var(--color-white-5);
}

.glass-input {
    background: var(--color-black-30);
    backdrop-filter: blur(var(--blur-sm));
    -webkit-backdrop-filter: blur(var(--blur-sm));
    border: 1px solid var(--color-white-10);
}

/* ============================================
   Header / Navegación
   ============================================ */

.header {
    width: 100%;
    padding: var(--spacing-lg) var(--spacing-xl);
    position: relative;
    z-index: 50;
}

.header-container {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-md);
    padding: var(--spacing-md) var(--spacing-lg);
    border-radius: var(--border-radius-xl);
    background: rgba(17, 26, 34, 0.4);
    backdrop-filter: blur(var(--blur-md));
    -webkit-backdrop-filter: blur(var(--blur-md));
    border: 1px solid var(--color-white-10);
    box-shadow: var(--shadow-lg);
}

.header-logo {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
}

.logo-icon {
    width: 2rem;
    height: 2rem;
    border-radius: var(--border-radius-sm);
    background: var(--color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-white);
    box-shadow: var(--shadow-primary);
}

.logo-icon .material-symbols-outlined {
    font-size: 1.25rem;
}

.header-title {
    color: var(--color-white);
    font-size: var(--font-size-lg);
    font-weight: 700;
    letter-spacing: 0.025em;
}

.header-separator {
    font-weight: 300;
    color: var(--color-white-60);
    margin: 0 var(--spacing-sm);
}

.header-nav {
    display: none;
    align-items: center;
    gap: var(--spacing-xl);
}

.nav-link {
    color: var(--color-white-80);
    font-size: var(--font-size-sm);
    font-weight: 500;
    text-decoration: none;
    transition: all 0.3s ease;
}

.nav-link:hover {
    color: var(--color-white);
    text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
}

.header-actions {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
}

.icon-button {
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--border-radius-full);
    background: transparent;
    border: none;
    color: var(--color-white-80);
    cursor: pointer;
    transition: all 0.3s ease;
}

.icon-button:hover {
    background: var(--color-white-10);
    color: var(--color-white);
}

.icon-button .material-symbols-outlined {
    font-size: 1.25rem;
}

/* ============================================
   Contenido Principal
   ============================================ */

.main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    max-width: 1400px;
    width: 100%;
    margin: 0 auto;
    padding: var(--spacing-md) var(--spacing-xl);
    padding-bottom: var(--spacing-xl);
    gap: var(--spacing-xl);
    min-height: calc(100vh - 100px);
}

/* ============================================
   Sección Hero (Izquierda)
   ============================================ */

.hero-section {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    position: relative;
    z-index: 10;
    padding-right: 0;
}

.info-badge {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-sm) var(--spacing-md);
    border-radius: var(--border-radius-full);
    background: var(--color-black-30);
    backdrop-filter: blur(var(--blur-sm));
    -webkit-backdrop-filter: blur(var(--blur-sm));
    border: 1px solid rgba(43, 140, 238, 0.3);
    box-shadow: 0 0 20px rgba(43, 140, 238, 0.2);
    margin-bottom: var(--spacing-xl);
}

.status-indicator {
    position: relative;
    display: flex;
    width: 0.5rem;
    height: 0.5rem;
}

.status-pulse {
    position: absolute;
    display: inline-flex;
    width: 100%;
    height: 100%;
    border-radius: var(--border-radius-full);
    background: var(--color-primary);
    opacity: 0.75;
    animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.status-dot {
    position: relative;
    display: inline-flex;
    width: 100%;
    height: 100%;
    border-radius: var(--border-radius-full);
    background: var(--color-primary);
}

@keyframes ping {
    75%, 100% {
        transform: scale(2);
        opacity: 0;
    }
}

.badge-text {
    font-size: var(--font-size-xs);
    font-weight: 600;
    letter-spacing: 0.05em;
    color: var(--color-primary);
    text-transform: uppercase;
}

.hero-title {
    font-size: var(--font-size-5xl);
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: var(--spacing-lg);
    background: linear-gradient(to right, var(--color-white), var(--color-white-50));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: var(--shadow-sm);
}

.hero-subtitle {
    font-size: var(--font-size-2xl);
    font-weight: 300;
    color: var(--color-white-90);
    margin-bottom: var(--spacing-lg);
    line-height: 1.4;
}

.highlight-text {
    color: var(--color-primary);
    font-weight: 600;
    position: relative;
    display: inline-block;
}

.highlight-text::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 0.5rem;
    bottom: -0.25rem;
    left: 0;
    color: rgba(43, 140, 238, 0.4);
}

.hero-description {
    font-size: var(--font-size-lg);
    color: var(--color-white-70);
    max-width: 36rem;
    line-height: 1.7;
    margin-bottom: 2.5rem;
}

.features-grid {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-md);
}

.feature-card {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    padding: var(--spacing-md) var(--spacing-lg);
    border-radius: var(--border-radius-xl);
    background: rgba(17, 26, 34, 0.4);
    backdrop-filter: blur(var(--blur-md));
    -webkit-backdrop-filter: blur(var(--blur-md));
    border: 1px solid var(--color-white-10);
    box-shadow: var(--shadow-lg);
    transition: all 0.3s ease;
    cursor: pointer;
}

.feature-card:hover {
    background: var(--color-white-5);
}

.feature-icon {
    padding: var(--spacing-sm);
    border-radius: var(--border-radius-sm);
    background: rgba(43, 140, 238, 0.2);
    color: var(--color-primary);
    transition: all 0.3s ease;
}

.feature-card:hover .feature-icon {
    background: var(--color-primary);
    color: var(--color-white);
}

.feature-icon-secondary {
    background: rgba(100, 50, 200, 0.2);
    color: var(--color-purple);
}

.feature-card:hover .feature-icon-secondary {
    background: var(--color-purple);
    color: var(--color-white);
}

.feature-icon .material-symbols-outlined {
    font-size: 1.25rem;
}

.feature-content {
    display: flex;
    flex-direction: column;
}

.feature-title {
    font-size: var(--font-size-sm);
    font-weight: 700;
    color: var(--color-white);
}

.feature-subtitle {
    font-size: var(--font-size-xs);
    color: var(--color-white-50);
}

/* ============================================
   Sección Chat (Derecha)
   ============================================ */

.chat-section {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding-bottom: var(--spacing-md);
    position: relative;
    z-index: 20;
}

.chat-container {
    width: 100%;
    height: 100%;
    min-height: 500px;
    border-radius: var(--border-radius-xl);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
    background: rgba(17, 26, 34, 0.4);
    backdrop-filter: blur(var(--blur-md));
    -webkit-backdrop-filter: blur(var(--blur-md));
    border: 1px solid var(--color-white-10);
    box-shadow: var(--shadow-2xl);
}

.chat-header {
    padding: var(--spacing-md) var(--spacing-lg);
    border-bottom: 1px solid var(--color-white-5);
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--color-white-5);
    backdrop-filter: blur(var(--blur-sm));
    z-index: 10;
}

.chat-header-info {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
}

.chat-avatar-container {
    position: relative;
}

.chat-avatar {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: var(--border-radius-full);
    background: linear-gradient(to bottom right, var(--color-primary), var(--color-cyan));
    padding: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.chat-avatar > div {
    width: 100%;
    height: 100%;
    border-radius: var(--border-radius-full);
    background: var(--color-background-dark);
    display: flex;
    align-items: center;
    justify-content: center;
}

.chat-avatar .material-symbols-outlined {
    color: var(--color-white);
    font-size: var(--font-size-lg);
}

.chat-status-dot {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 0.75rem;
    height: 0.75rem;
    background: var(--color-green);
    border: 2px solid var(--color-background-dark);
    border-radius: var(--border-radius-full);
}

.chat-header-text {
    display: flex;
    flex-direction: column;
}

.chat-title {
    font-size: var(--font-size-sm);
    font-weight: 700;
    color: var(--color-white);
}

.chat-status {
    font-size: var(--font-size-xs);
    color: var(--color-primary);
    display: flex;
    align-items: center;
    gap: 0.25rem;
}

.status-dot-small {
    width: 0.25rem;
    height: 0.25rem;
    border-radius: var(--border-radius-full);
    background: var(--color-primary);
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.5;
    }
}

.chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: var(--spacing-lg);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-lg);
    scrollbar-width: thin;
    scrollbar-color: var(--color-white-10) transparent;
}

.chat-messages::-webkit-scrollbar {
    width: 6px;
}

.chat-messages::-webkit-scrollbar-track {
    background: transparent;
}

.chat-messages::-webkit-scrollbar-thumb {
    background: var(--color-white-10);
    border-radius: var(--border-radius-full);
}

.date-separator {
    display: flex;
    justify-content: center;
}

.date-text {
    font-size: var(--font-size-xs);
    font-weight: 500;
    color: var(--color-white-30);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    background: var(--color-black-20);
    padding: var(--spacing-xs) var(--spacing-md);
    border-radius: var(--border-radius-full);
    backdrop-filter: blur(var(--blur-sm));
}

.message {
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-md);
}

.message-ai {
    align-items: flex-start;
}

.message-user {
    align-items: flex-end;
    justify-content: flex-end;
    flex-direction: row-reverse;
}

.message-avatar {
    width: 2rem;
    height: 2rem;
    border-radius: var(--border-radius-full);
    background: var(--color-white-10);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 0.25rem;
}

.message-avatar .material-symbols-outlined {
    color: var(--color-white-70);
    font-size: var(--font-size-sm);
}

.message-content {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    max-width: 85%;
}

.message-meta {
    font-size: var(--font-size-xs);
    color: var(--color-white-40);
    margin-left: 0.25rem;
}

.message-user .message-meta {
    margin-left: 0;
    margin-right: 0.25rem;
    text-align: right;
}

.message-bubble {
    padding: var(--spacing-md) var(--spacing-lg);
    border-radius: var(--border-radius-xl);
    font-size: var(--font-size-sm);
    line-height: 1.7;
    color: var(--color-white);
    box-shadow: var(--shadow-md);
}

.message-bubble-ai {
    background: rgba(35, 54, 72, 0.6);
    backdrop-filter: blur(var(--blur-sm));
    -webkit-backdrop-filter: blur(var(--blur-sm));
    border: 1px solid var(--color-white-5);
    border-top-left-radius: var(--border-radius-sm);
    color: #e5e7eb;
}

.message-bubble-user {
    background: var(--color-primary);
    border-bottom-right-radius: var(--border-radius-sm);
    color: var(--color-white);
    box-shadow: var(--shadow-primary-lg);
}

.message-text-secondary {
    margin-top: var(--spacing-sm);
}

.typing-indicator {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: var(--spacing-md);
}

.typing-dot {
    width: 0.375rem;
    height: 0.375rem;
    border-radius: var(--border-radius-full);
    background: var(--color-white-60);
    animation: bounce 1.4s ease-in-out infinite;
}

.typing-dot:nth-child(2) {
    animation-delay: 0.2s;
}

.typing-dot:nth-child(3) {
    animation-delay: 0.4s;
}

@keyframes bounce {
    0%, 80%, 100% {
        transform: scale(0);
    }
    40% {
        transform: scale(1);
    }
}

.chat-input-area {
    padding: var(--spacing-md);
    background: linear-gradient(to top, rgba(17, 26, 34, 0.8), transparent);
}

.chat-input-container {
    background: var(--color-black-30);
    backdrop-filter: blur(var(--blur-sm));
    -webkit-backdrop-filter: blur(var(--blur-sm));
    border: 1px solid var(--color-white-10);
    padding: 0.375rem;
    border-radius: var(--border-radius-full);
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    position: relative;
}

.input-icon-button {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: var(--border-radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    color: var(--color-white-60);
    cursor: pointer;
    transition: all 0.3s ease;
}

.input-icon-button:hover {
    color: var(--color-primary);
    background: var(--color-white-5);
}

.input-icon-button .material-symbols-outlined {
    font-size: var(--font-size-xl);
}

.chat-input {
    flex: 1;
    background: transparent;
    border: none;
    color: var(--color-white);
    font-size: var(--font-size-sm);
    padding: 0 var(--spacing-sm);
    outline: none;
    font-family: var(--font-display);
}

.chat-input::placeholder {
    color: var(--color-white-40);
}

.send-button {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: var(--border-radius-full);
    background: var(--color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-white);
    border: none;
    cursor: pointer;
    box-shadow: var(--shadow-lg);
    transition: all 0.3s ease;
}

.send-button:hover {
    box-shadow: 0 0 20px rgba(43, 140, 238, 0.5);
    transform: scale(1.05);
}

.send-button .material-symbols-outlined {
    font-size: var(--font-size-xl);
    margin-left: -2px;
    margin-top: 2px;
}

.input-footer {
    text-align: center;
    margin-top: var(--spacing-sm);
}

.input-warning {
    font-size: var(--font-size-xs);
    color: var(--color-white-30);
}

.loading-indicator {
    display: none;
}

.loading-indicator[aria-hidden="false"] {
    display: block;
}

.decorative-blur {
    position: absolute;
    border-radius: var(--border-radius-full);
    filter: blur(100px);
    mix-blend-mode: overlay;
    opacity: 0.3;
    pointer-events: none;
    z-index: -1;
}

.decorative-blur-1 {
    width: 16rem;
    height: 16rem;
    background: var(--color-primary);
    top: -2.5rem;
    right: -2.5rem;
}

.decorative-blur-2 {
    width: 12rem;
    height: 12rem;
    background: var(--color-purple);
    bottom: 2.5rem;
    left: -2.5rem;
}

/* ============================================
   Responsive Design
   ============================================ */

/* Tablets y pantallas medianas */
@media (min-width: 768px) {
    .header-nav {
        display: flex;
    }

    .main-content {
        flex-direction: row;
        height: calc(100vh - 100px);
    }

    .hero-section {
        width: 60%;
        padding-right: var(--spacing-xl);
        overflow-y: auto;
    }

    .chat-section {
        width: 40%;
    }

    .hero-title {
        font-size: var(--font-size-6xl);
    }

    .hero-subtitle {
        font-size: var(--font-size-3xl);
    }
}

/* Pantallas grandes */
@media (min-width: 1024px) {
    .hero-title {
        font-size: var(--font-size-7xl);
    }

    .main-content {
        padding: var(--spacing-xl);
    }
}

/* Pantallas pequeñas */
@media (max-width: 767px) {
    .header-container {
        padding: var(--spacing-sm) var(--spacing-md);
    }

    .header-title {
        font-size: var(--font-size-base);
    }

    .hero-title {
        font-size: var(--font-size-4xl);
    }

    .hero-subtitle {
        font-size: var(--font-size-xl);
    }

    .hero-description {
        font-size: var(--font-size-base);
    }

    .main-content {
        padding: var(--spacing-md);
        gap: var(--spacing-lg);
    }

    .chat-container {
        min-height: 400px;
    }

    .features-grid {
        flex-direction: column;
        width: 100%;
    }
}

/* Pantallas muy pequeñas */
@media (max-width: 480px) {
    .header {
        padding: var(--spacing-md) var(--spacing-md);
    }

    .header-title {
        font-size: var(--font-size-sm);
    }

    .logo-icon {
        width: 1.5rem;
        height: 1.5rem;
    }

    .hero-title {
        font-size: var(--font-size-3xl);
    }

    .hero-subtitle {
        font-size: var(--font-size-lg);
    }

    .main-content {
        padding: var(--spacing-sm);
    }
}

```

Creando el archivo JavaScript con la lógica básica, usando snake_case:

```javascript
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
const loading_indicator = document.getElementById('loading-indicator');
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
    if (loading_indicator) {
        loading_indicator.setAttribute('aria-hidden', 'false');

        // Agregar el indicador al área de mensajes
        const typing_element = loading_indicator.cloneNode(true);
        typing_element.id = '';
        chat_messages.appendChild(typing_element);
        scroll_to_bottom();
    }
}

/**
 * Oculta el indicador de carga
 */
function hide_loading_indicator() {
    if (loading_indicator) {
        loading_indicator.setAttribute('aria-hidden', 'true');
    }

    // Remover todos los indicadores de escritura del chat
    const typing_indicators = chat_messages.querySelectorAll('.typing-indicator');
    typing_indicators.forEach(indicator => {
        const message_container = indicator.closest('.message');
        if (message_container && message_container.id !== 'loading-indicator') {
            message_container.remove();
        }
    });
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
    // TODO: Implementar la integración con la API de IA
    // 
    // Ejemplo de estructura (NO FUNCIONAL - solo referencia):
    // 
    // try {
    //     const response = await fetch('ENDPOINT_DE_LA_API', {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json',
    //             'Authorization': 'Bearer API_KEY'
    //         },
    //         body: JSON.stringify({
    //             question: question
    //         })
    //     });
    //     
    //     if (!response.ok) {
    //         throw new Error(`Error de API: ${response.status}`);
    //     }
    //     
    //     const data = await response.json();
    //     const ai_response = data.response; // Ajustar según la estructura de respuesta
    //     add_ai_message(ai_response);
    //     
    // } catch (error) {
    //     handle_api_error(error);
    // }

    // Por ahora, simulamos una respuesta después de un delay
    // ESTO DEBE SER REEMPLAZADO con la integración real de la API
    setTimeout(() => {
        const placeholder_message = 'Esta es una respuesta de ejemplo. La integración con la API de IA debe ser implementada según la documentación de la API seleccionada.';
        add_ai_message(placeholder_message);
    }, 1500);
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

```

Creando el README.md y verificando errores:

```markdown
# IA UNETI - Chatbot con Inteligencia Artificial

## Descripción del Proyecto

Este es un proyecto académico desarrollado para la **Unidad Curricular "Inteligencia Artificial"** de la **UNETI** (Universidad Nacional Experimental para las Telecomunicaciones e Informática).

El proyecto consiste en una aplicación web simple que integra una API de Inteligencia Artificial para crear un chatbot/FAQ que responde preguntas automáticamente, mejorando la interacción del usuario con respuestas instantáneas y precisas.

## Objetivos

- Demostrar la integración básica de IA en el desarrollo frontend
- Aplicar principios de ingeniería de instrucciones
- Crear una interfaz de usuario intuitiva y responsiva
- Implementar manejo de errores robusto

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica de la aplicación
- **CSS3**: Estilos con efecto glassmorphism y diseño responsivo
- **JavaScript (Vanilla)**: Lógica de la aplicación sin frameworks
- **API de IA**: API preentrenada para procesamiento de lenguaje natural (NLP)
  - Opciones sugeridas: Dialogflow de Google o Microsoft LUIS

## Estructura del Proyecto

```

antonioruiz_proyectoweb_1/
├── AGENTS.md              # Directrices para agentes de IA
├── README.md              # Este archivo
├── index.html             # Página principal
├── styles/
│   └── main.css           # Estilos CSS3 con glassmorphism
└── scripts/
    └── main.js            # Lógica de la aplicación

```

## Características

### Interfaz de Usuario
- Diseño moderno con efecto glassmorphism
- Interfaz responsiva que se adapta a diferentes tamaños de pantalla
- Feedback visual claro (estados de carga, éxito, error)
- Accesibilidad con etiquetas semánticas HTML5

### Funcionalidades
- Campo de entrada para preguntas del usuario
- Envío de preguntas a la API de IA
- Visualización de respuestas generadas por la IA
- Manejo de errores (red, API, validación)
- Indicadores de estado en tiempo real

## Instalación y Uso

### Requisitos Previos
- Un navegador web moderno (Chrome, Firefox, Edge, Safari)
- Un servidor web local o en la nube
- Credenciales de API de IA (Dialogflow, LUIS u otra)

### Pasos para Ejecutar

1. **Clonar o descargar el proyecto**
   ```bash
   # Si tienes el proyecto en un repositorio
   git clone [url-del-repositorio]
   cd antonioruiz_proyectoweb_1
```

2. **Configurar la API de IA**
   
   - Regístrate en la plataforma de IA seleccionada (Dialogflow, LUIS, etc.)
   - Obtén las credenciales/claves de API
   - Actualiza la función `send_to_ai_api()` en `scripts/main.js` con:
     - El endpoint de la API
     - Las credenciales de autenticación
     - El formato de solicitud y respuesta según la documentación

3. **Ejecutar en servidor local**
   **Opción A: Python**
   
   ```bash
   python -m http.server 8000
   ```
   
   Luego abre: `http://localhost:8000`
   **Opción B: Node.js**
   
   ```bash
   npx http-server
   ```
   
   Luego abre: `http://localhost:8080`
   **Opción C: XAMPP**
   
   - Coloca los archivos en la carpeta `htdocs`
   - Accede vía: `http://localhost/antonioruiz_proyectoweb_1`

4. **Desplegar en la nube (Opcional)**
   
   - **Netlify**: Arrastra la carpeta del proyecto a Netlify
   - **Vercel**: Conecta tu repositorio o arrastra la carpeta

## Configuración de la API de IA

### Importante

Antes de usar la aplicación, debes configurar la integración con la API de IA. La función `send_to_ai_api()` en `scripts/main.js` actualmente contiene un placeholder.

### Pasos para Configurar:

1. **Elegir una API de IA**
   
   - Dialogflow de Google
   - Microsoft LUIS
   - Otra API de NLP

2. **Obtener credenciales**
   
   - Regístrate en la plataforma
   - Crea un proyecto/agente
   - Obtén las claves de API o tokens de autenticación

3. **Implementar la integración**
   
   - Revisa la documentación oficial de la API
   - Actualiza `send_to_ai_api()` con:
     - URL del endpoint
     - Método de autenticación
     - Formato de la solicitud
     - Procesamiento de la respuesta

## Convenciones de Código

- **Nomenclatura**: snake_case para archivos, variables y funciones
- **Clean Code**: Código claro, modular y bien documentado
- **HTML5 Semántico**: Uso de etiquetas semánticas
- **CSS3 Organizado**: Estilos separados y bien estructurados
- **JavaScript Modular**: Funciones con propósito único

## Ingeniería de Instrucciones

Este proyecto demuestra:

- **Código claro y organizado**: Fácil de leer y entender
- **Mantenibilidad**: Otros desarrolladores pueden modificar fácilmente
- **Escalabilidad**: El código puede extenderse con nuevas funcionalidades
- **Optimización**: Código eficiente sin redundancias
- **Documentación**: Código bien comentado donde es necesario

## Pruebas

Para probar la aplicación:

1. **Pruebas de funcionalidad**
   
   - Enviar preguntas válidas
   - Verificar que las respuestas se muestran correctamente
   - Probar el manejo de errores (desconectar internet, enviar solicitudes inválidas)

2. **Pruebas de responsividad**
   
   - Probar en diferentes tamaños de pantalla
   - Verificar en dispositivos móviles, tablets y desktop

3. **Pruebas de accesibilidad**
   
   - Verificar que los elementos son accesibles con teclado
   - Comprobar que los mensajes de error son claros

## Autor

**Antonio Ruiz**  
Proyecto desarrollado para la Unidad Curricular "Inteligencia Artificial" - UNETI  
Curso 2025

## Licencia

Este es un proyecto académico desarrollado con fines educativos.

## Notas

- Este proyecto está diseñado para ser educativo y bien documentado
- La prioridad es la claridad y comprensión del código
- El proyecto funciona sin dependencias externas complejas (solo la API de IA)
- Todas las decisiones técnicas están justificadas y documentadas

---

**Recuerda**: Configura la API de IA antes de usar la aplicación en producción.

```


Verificando que todo esté correcto y preparando un resumen. Revisando la estructura del proyecto:



Ajustando el HTML para mejorar el manejo del indicador de carga:



Ajustando el JavaScript para mejorar el manejo del indicador de carga:


```javascript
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
const loading_indicator = document.getElementById('loading-indicator');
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
    // TODO: Implementar la integración con la API de IA
    // 
    // Ejemplo de estructura (NO FUNCIONAL - solo referencia):
    // 
    // try {
    //     const response = await fetch('ENDPOINT_DE_LA_API', {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json',
    //             'Authorization': 'Bearer API_KEY'
    //         },
    //         body: JSON.stringify({
    //             question: question
    //         })
    //     });
    //     
    //     if (!response.ok) {
    //         throw new Error(`Error de API: ${response.status}`);
    //     }
    //     
    //     const data = await response.json();
    //     const ai_response = data.response; // Ajustar según la estructura de respuesta
    //     add_ai_message(ai_response);
    //     
    // } catch (error) {
    //     handle_api_error(error);
    // }

    // Por ahora, simulamos una respuesta después de un delay
    // ESTO DEBE SER REEMPLAZADO con la integración real de la API
    setTimeout(() => {
        const placeholder_message = 'Esta es una respuesta de ejemplo. La integración con la API de IA debe ser implementada según la documentación de la API seleccionada.';
        add_ai_message(placeholder_message);
    }, 1500);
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

```

Eliminando el elemento de carga del HTML, ya que se crea dinámicamente:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Aplicación web de chatbot con IA para la Unidad Curricular Inteligencia Artificial de la UNETI">
    <title>IA UNETI - Chatbot con Inteligencia Artificial</title>

    <!-- Fuentes -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">

    <!-- Material Symbols para iconos -->
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">

    <!-- Estilos principales -->
    <link rel="stylesheet" href="styles/main.css">
</head>
<body>
    <!-- Navegación superior -->
    <header class="header">
        <div class="header-container">
            <div class="header-logo">
                <div class="logo-icon">
                    <span class="material-symbols-outlined">school</span>
                </div>
                <h2 class="header-title">
                    UNETI <span class="header-separator">|</span> Portal Académico
                </h2>
            </div>

            <nav class="header-nav">
                <a href="#" class="nav-link">Acerca de</a>
                <a href="#" class="nav-link">Curso</a>
                <a href="#" class="nav-link">GitHub</a>
            </nav>

            <div class="header-actions">
                <button class="icon-button" aria-label="Configuración">
                    <span class="material-symbols-outlined">settings</span>
                </button>
            </div>
        </div>
    </header>

    <!-- Contenido principal -->
    <main class="main-content">
        <!-- Columna izquierda: Sección de presentación -->
        <section class="hero-section">
            <!-- Badge informativo -->
            <div class="info-badge">
                <span class="status-indicator">
                    <span class="status-pulse"></span>
                    <span class="status-dot"></span>
                </span>
                <span class="badge-text">Curso Inteligencia Artificial 2025</span>
            </div>

            <h1 class="hero-title">IA UNETI</h1>

            <h2 class="hero-subtitle">
                Explorando la <span class="highlight-text">Inteligencia Artificial</span>
            </h2>

            <p class="hero-description">
                Un chatbot especializado diseñado para el currículo de IA 2025. Interactúa con nuestro asistente para aprender sobre ingeniería de instrucciones, desarrollo frontend y la integración de IA en aplicaciones web.
            </p>

            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <span class="material-symbols-outlined">code</span>
                    </div>
                    <div class="feature-content">
                        <p class="feature-title">Ingeniería de Instrucciones</p>
                        <p class="feature-subtitle">Sesión 01</p>
                    </div>
                </div>

                <div class="feature-card">
                    <div class="feature-icon feature-icon-secondary">
                        <span class="material-symbols-outlined">web</span>
                    </div>
                    <div class="feature-content">
                        <p class="feature-title">Desarrollo Frontend</p>
                        <p class="feature-subtitle">Sesión 02</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Columna derecha: Interfaz de chat -->
        <section class="chat-section">
            <div class="chat-container">
                <!-- Encabezado del chat -->
                <div class="chat-header">
                    <div class="chat-header-info">
                        <div class="chat-avatar-container">
                            <div class="chat-avatar">
                                <span class="material-symbols-outlined">smart_toy</span>
                            </div>
                            <div class="chat-status-dot"></div>
                        </div>
                        <div class="chat-header-text">
                            <h3 class="chat-title">Asistente IA</h3>
                            <p class="chat-status">
                                <span class="status-dot-small"></span> En línea
                            </p>
                        </div>
                    </div>
                    <button class="icon-button" aria-label="Más opciones">
                        <span class="material-symbols-outlined">more_vert</span>
                    </button>
                </div>

                <!-- Área de mensajes -->
                <div class="chat-messages" id="chat-messages">
                    <!-- Separador de fecha -->
                    <div class="date-separator">
                        <span class="date-text">Hoy</span>
                    </div>

                    <!-- Mensaje de bienvenida de la IA -->
                    <div class="message message-ai">
                        <div class="message-avatar">
                            <span class="material-symbols-outlined">smart_toy</span>
                        </div>
                        <div class="message-content">
                            <span class="message-meta">Asistente IA • <span id="current-time"></span></span>
                            <div class="message-bubble message-bubble-ai">
                                <p>¡Hola! Soy el asistente IA de UNETI. 👋</p>
                                <p class="message-text-secondary">Estoy entrenado en el currículo del curso. Puedes preguntarme sobre Ingeniería de Instrucciones, Desarrollo Frontend, HTML5, CSS3, JavaScript o la integración de IA en aplicaciones web.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Área de entrada -->
                <div class="chat-input-area">
                    <div class="chat-input-container">
                        <button class="input-icon-button" aria-label="Agregar archivo">
                            <span class="material-symbols-outlined">add_circle</span>
                        </button>
                        <input 
                            type="text" 
                            id="user-input" 
                            class="chat-input" 
                            placeholder="Escribe tu pregunta sobre IA..."
                            aria-label="Campo de entrada para preguntas"
                        >
                        <button 
                            id="send-button" 
                            class="send-button" 
                            aria-label="Enviar mensaje"
                        >
                            <span class="material-symbols-outlined">send</span>
                        </button>
                    </div>
                    <div class="input-footer">
                        <p class="input-warning">La IA puede producir información inexacta.</p>
                    </div>
                </div>
            </div>

            <!-- Elementos decorativos de fondo -->
            <div class="decorative-blur decorative-blur-1"></div>
            <div class="decorative-blur decorative-blur-2"></div>
        </section>
    </main>

    <!-- Scripts -->
    <script src="scripts/main.js"></script>
</body>
</html>

```

```javascript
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
    // TODO: Implementar la integración con la API de IA
    // 
    // Ejemplo de estructura (NO FUNCIONAL - solo referencia):
    // 
    // try {
    //     const response = await fetch('ENDPOINT_DE_LA_API', {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json',
    //             'Authorization': 'Bearer API_KEY'
    //         },
    //         body: JSON.stringify({
    //             question: question
    //         })
    //     });
    //     
    //     if (!response.ok) {
    //         throw new Error(`Error de API: ${response.status}`);
    //     }
    //     
    //     const data = await response.json();
    //     const ai_response = data.response; // Ajustar según la estructura de respuesta
    //     add_ai_message(ai_response);
    //     
    // } catch (error) {
    //     handle_api_error(error);
    // }

    // Por ahora, simulamos una respuesta después de un delay
    // ESTO DEBE SER REEMPLAZADO con la integración real de la API
    setTimeout(() => {
        const placeholder_message = 'Esta es una respuesta de ejemplo. La integración con la API de IA debe ser implementada según la documentación de la API seleccionada.';
        add_ai_message(placeholder_message);
    }, 1500);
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

```

```css
/* ============================================
   Variables CSS y Configuración Base
   ============================================ */

:root {
    --color-primary: #2b8cee;
    --color-primary-dark: #1e6bb8;
    --color-background-light: #f6f7f8;
    --color-background-dark: #101922;
    --color-background-mesh: #111a22;
    --color-white: #ffffff;
    --color-white-90: rgba(255, 255, 255, 0.9);
    --color-white-80: rgba(255, 255, 255, 0.8);
    --color-white-70: rgba(255, 255, 255, 0.7);
    --color-white-60: rgba(255, 255, 255, 0.6);
    --color-white-50: rgba(255, 255, 255, 0.5);
    --color-white-40: rgba(255, 255, 255, 0.4);
    --color-white-30: rgba(255, 255, 255, 0.3);
    --color-white-10: rgba(255, 255, 255, 0.1);
    --color-white-5: rgba(255, 255, 255, 0.05);
    --color-black-30: rgba(0, 0, 0, 0.3);
    --color-black-20: rgba(0, 0, 0, 0.2);
    --color-purple: #6432c8;
    --color-cyan: #00d4ff;
    --color-green: #10b981;

    --font-display: 'Space Grotesk', sans-serif;
    --font-size-xs: 0.625rem;    /* 10px */
    --font-size-sm: 0.75rem;     /* 12px */
    --font-size-base: 1rem;      /* 16px */
    --font-size-lg: 1.125rem;    /* 18px */
    --font-size-xl: 1.25rem;     /* 20px */
    --font-size-2xl: 1.5rem;     /* 24px */
    --font-size-3xl: 1.875rem;   /* 30px */
    --font-size-4xl: 2.25rem;    /* 36px */
    --font-size-5xl: 3rem;       /* 48px */
    --font-size-6xl: 3.75rem;    /* 60px */
    --font-size-7xl: 4.5rem;     /* 72px */

    --spacing-xs: 0.25rem;   /* 4px */
    --spacing-sm: 0.5rem;    /* 8px */
    --spacing-md: 1rem;      /* 16px */
    --spacing-lg: 1.5rem;    /* 24px */
    --spacing-xl: 2rem;      /* 32px */
    --spacing-2xl: 3rem;     /* 48px */

    --border-radius-sm: 0.5rem;
    --border-radius-md: 1rem;
    --border-radius-lg: 1.5rem;
    --border-radius-xl: 2rem;
    --border-radius-full: 9999px;

    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
    --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1);
    --shadow-2xl: 0 25px 50px rgba(0, 0, 0, 0.25);
    --shadow-primary: 0 0 15px rgba(43, 140, 238, 0.5);
    --shadow-primary-lg: 0 4px 15px rgba(43, 140, 238, 0.3);

    --blur-sm: 10px;
    --blur-md: 20px;
    --blur-lg: 30px;
}

/* ============================================
   Reset y Estilos Base
   ============================================ */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    font-size: 16px;
    scroll-behavior: smooth;
}

body {
    font-family: var(--font-display);
    background-color: var(--color-background-mesh);
    color: var(--color-white);
    min-height: 100vh;
    overflow-x: hidden;
    line-height: 1.6;
}

/* Fondo con gradiente mesh */
body::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--color-background-mesh);
    background-image: 
        radial-gradient(at 0% 100%, hsla(253, 16%, 7%, 1) 0, transparent 50%),
        radial-gradient(at 50% 100%, hsla(225, 39%, 25%, 1) 0, transparent 50%),
        radial-gradient(at 100% 100%, hsla(339, 49%, 25%, 1) 0, transparent 50%),
        radial-gradient(circle at 20% 20%, rgba(43, 140, 238, 0.4) 0%, transparent 40%),
        radial-gradient(circle at 80% 80%, rgba(100, 50, 200, 0.3) 0%, transparent 40%);
    background-size: cover;
    background-attachment: fixed;
    z-index: -1;
    pointer-events: none;
}

/* ============================================
   Utilidades Glassmorphism
   ============================================ */

.glass-panel {
    background: rgba(17, 26, 34, 0.4);
    backdrop-filter: blur(var(--blur-md));
    -webkit-backdrop-filter: blur(var(--blur-md));
    border: 1px solid var(--color-white-10);
    box-shadow: var(--shadow-lg);
}

.glass-bubble-ai {
    background: rgba(35, 54, 72, 0.6);
    backdrop-filter: blur(var(--blur-sm));
    -webkit-backdrop-filter: blur(var(--blur-sm));
    border: 1px solid var(--color-white-5);
}

.glass-input {
    background: var(--color-black-30);
    backdrop-filter: blur(var(--blur-sm));
    -webkit-backdrop-filter: blur(var(--blur-sm));
    border: 1px solid var(--color-white-10);
}

/* ============================================
   Header / Navegación
   ============================================ */

.header {
    width: 100%;
    padding: var(--spacing-lg) var(--spacing-xl);
    position: relative;
    z-index: 50;
}

.header-container {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-md);
    padding: var(--spacing-md) var(--spacing-lg);
    border-radius: var(--border-radius-xl);
    background: rgba(17, 26, 34, 0.4);
    backdrop-filter: blur(var(--blur-md));
    -webkit-backdrop-filter: blur(var(--blur-md));
    border: 1px solid var(--color-white-10);
    box-shadow: var(--shadow-lg);
}

.header-logo {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
}

.logo-icon {
    width: 2rem;
    height: 2rem;
    border-radius: var(--border-radius-sm);
    background: var(--color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-white);
    box-shadow: var(--shadow-primary);
}

.logo-icon .material-symbols-outlined {
    font-size: 1.25rem;
}

.header-title {
    color: var(--color-white);
    font-size: var(--font-size-lg);
    font-weight: 700;
    letter-spacing: 0.025em;
}

.header-separator {
    font-weight: 300;
    color: var(--color-white-60);
    margin: 0 var(--spacing-sm);
}

.header-nav {
    display: none;
    align-items: center;
    gap: var(--spacing-xl);
}

.nav-link {
    color: var(--color-white-80);
    font-size: var(--font-size-sm);
    font-weight: 500;
    text-decoration: none;
    transition: all 0.3s ease;
}

.nav-link:hover {
    color: var(--color-white);
    text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
}

.header-actions {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
}

.icon-button {
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--border-radius-full);
    background: transparent;
    border: none;
    color: var(--color-white-80);
    cursor: pointer;
    transition: all 0.3s ease;
}

.icon-button:hover {
    background: var(--color-white-10);
    color: var(--color-white);
}

.icon-button .material-symbols-outlined {
    font-size: 1.25rem;
}

/* ============================================
   Contenido Principal
   ============================================ */

.main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    max-width: 1400px;
    width: 100%;
    margin: 0 auto;
    padding: var(--spacing-md) var(--spacing-xl);
    padding-bottom: var(--spacing-xl);
    gap: var(--spacing-xl);
    min-height: calc(100vh - 100px);
}

/* ============================================
   Sección Hero (Izquierda)
   ============================================ */

.hero-section {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    position: relative;
    z-index: 10;
    padding-right: 0;
}

.info-badge {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-sm) var(--spacing-md);
    border-radius: var(--border-radius-full);
    background: var(--color-black-30);
    backdrop-filter: blur(var(--blur-sm));
    -webkit-backdrop-filter: blur(var(--blur-sm));
    border: 1px solid rgba(43, 140, 238, 0.3);
    box-shadow: 0 0 20px rgba(43, 140, 238, 0.2);
    margin-bottom: var(--spacing-xl);
}

.status-indicator {
    position: relative;
    display: flex;
    width: 0.5rem;
    height: 0.5rem;
}

.status-pulse {
    position: absolute;
    display: inline-flex;
    width: 100%;
    height: 100%;
    border-radius: var(--border-radius-full);
    background: var(--color-primary);
    opacity: 0.75;
    animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.status-dot {
    position: relative;
    display: inline-flex;
    width: 100%;
    height: 100%;
    border-radius: var(--border-radius-full);
    background: var(--color-primary);
}

@keyframes ping {
    75%, 100% {
        transform: scale(2);
        opacity: 0;
    }
}

.badge-text {
    font-size: var(--font-size-xs);
    font-weight: 600;
    letter-spacing: 0.05em;
    color: var(--color-primary);
    text-transform: uppercase;
}

.hero-title {
    font-size: var(--font-size-5xl);
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: var(--spacing-lg);
    background: linear-gradient(to right, var(--color-white), var(--color-white-50));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: var(--shadow-sm);
}

.hero-subtitle {
    font-size: var(--font-size-2xl);
    font-weight: 300;
    color: var(--color-white-90);
    margin-bottom: var(--spacing-lg);
    line-height: 1.4;
}

.highlight-text {
    color: var(--color-primary);
    font-weight: 600;
    position: relative;
    display: inline-block;
}

.highlight-text::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 0.5rem;
    bottom: -0.25rem;
    left: 0;
    color: rgba(43, 140, 238, 0.4);
}

.hero-description {
    font-size: var(--font-size-lg);
    color: var(--color-white-70);
    max-width: 36rem;
    line-height: 1.7;
    margin-bottom: 2.5rem;
}

.features-grid {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-md);
}

.feature-card {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    padding: var(--spacing-md) var(--spacing-lg);
    border-radius: var(--border-radius-xl);
    background: rgba(17, 26, 34, 0.4);
    backdrop-filter: blur(var(--blur-md));
    -webkit-backdrop-filter: blur(var(--blur-md));
    border: 1px solid var(--color-white-10);
    box-shadow: var(--shadow-lg);
    transition: all 0.3s ease;
    cursor: pointer;
}

.feature-card:hover {
    background: var(--color-white-5);
}

.feature-icon {
    padding: var(--spacing-sm);
    border-radius: var(--border-radius-sm);
    background: rgba(43, 140, 238, 0.2);
    color: var(--color-primary);
    transition: all 0.3s ease;
}

.feature-card:hover .feature-icon {
    background: var(--color-primary);
    color: var(--color-white);
}

.feature-icon-secondary {
    background: rgba(100, 50, 200, 0.2);
    color: var(--color-purple);
}

.feature-card:hover .feature-icon-secondary {
    background: var(--color-purple);
    color: var(--color-white);
}

.feature-icon .material-symbols-outlined {
    font-size: 1.25rem;
}

.feature-content {
    display: flex;
    flex-direction: column;
}

.feature-title {
    font-size: var(--font-size-sm);
    font-weight: 700;
    color: var(--color-white);
}

.feature-subtitle {
    font-size: var(--font-size-xs);
    color: var(--color-white-50);
}

/* ============================================
   Sección Chat (Derecha)
   ============================================ */

.chat-section {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding-bottom: var(--spacing-md);
    position: relative;
    z-index: 20;
}

.chat-container {
    width: 100%;
    height: 100%;
    min-height: 500px;
    border-radius: var(--border-radius-xl);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
    background: rgba(17, 26, 34, 0.4);
    backdrop-filter: blur(var(--blur-md));
    -webkit-backdrop-filter: blur(var(--blur-md));
    border: 1px solid var(--color-white-10);
    box-shadow: var(--shadow-2xl);
}

.chat-header {
    padding: var(--spacing-md) var(--spacing-lg);
    border-bottom: 1px solid var(--color-white-5);
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--color-white-5);
    backdrop-filter: blur(var(--blur-sm));
    z-index: 10;
}

.chat-header-info {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
}

.chat-avatar-container {
    position: relative;
}

.chat-avatar {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: var(--border-radius-full);
    background: linear-gradient(to bottom right, var(--color-primary), var(--color-cyan));
    padding: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.chat-avatar > div {
    width: 100%;
    height: 100%;
    border-radius: var(--border-radius-full);
    background: var(--color-background-dark);
    display: flex;
    align-items: center;
    justify-content: center;
}

.chat-avatar .material-symbols-outlined {
    color: var(--color-white);
    font-size: var(--font-size-lg);
}

.chat-status-dot {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 0.75rem;
    height: 0.75rem;
    background: var(--color-green);
    border: 2px solid var(--color-background-dark);
    border-radius: var(--border-radius-full);
}

.chat-header-text {
    display: flex;
    flex-direction: column;
}

.chat-title {
    font-size: var(--font-size-sm);
    font-weight: 700;
    color: var(--color-white);
}

.chat-status {
    font-size: var(--font-size-xs);
    color: var(--color-primary);
    display: flex;
    align-items: center;
    gap: 0.25rem;
}

.status-dot-small {
    width: 0.25rem;
    height: 0.25rem;
    border-radius: var(--border-radius-full);
    background: var(--color-primary);
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.5;
    }
}

.chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: var(--spacing-lg);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-lg);
    scrollbar-width: thin;
    scrollbar-color: var(--color-white-10) transparent;
}

.chat-messages::-webkit-scrollbar {
    width: 6px;
}

.chat-messages::-webkit-scrollbar-track {
    background: transparent;
}

.chat-messages::-webkit-scrollbar-thumb {
    background: var(--color-white-10);
    border-radius: var(--border-radius-full);
}

.date-separator {
    display: flex;
    justify-content: center;
}

.date-text {
    font-size: var(--font-size-xs);
    font-weight: 500;
    color: var(--color-white-30);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    background: var(--color-black-20);
    padding: var(--spacing-xs) var(--spacing-md);
    border-radius: var(--border-radius-full);
    backdrop-filter: blur(var(--blur-sm));
}

.message {
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-md);
}

.message-ai {
    align-items: flex-start;
}

.message-user {
    align-items: flex-end;
    justify-content: flex-end;
    flex-direction: row-reverse;
}

.message-avatar {
    width: 2rem;
    height: 2rem;
    border-radius: var(--border-radius-full);
    background: var(--color-white-10);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 0.25rem;
}

.message-avatar .material-symbols-outlined {
    color: var(--color-white-70);
    font-size: var(--font-size-sm);
}

.message-content {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    max-width: 85%;
}

.message-meta {
    font-size: var(--font-size-xs);
    color: var(--color-white-40);
    margin-left: 0.25rem;
}

.message-user .message-meta {
    margin-left: 0;
    margin-right: 0.25rem;
    text-align: right;
}

.message-bubble {
    padding: var(--spacing-md) var(--spacing-lg);
    border-radius: var(--border-radius-xl);
    font-size: var(--font-size-sm);
    line-height: 1.7;
    color: var(--color-white);
    box-shadow: var(--shadow-md);
}

.message-bubble-ai {
    background: rgba(35, 54, 72, 0.6);
    backdrop-filter: blur(var(--blur-sm));
    -webkit-backdrop-filter: blur(var(--blur-sm));
    border: 1px solid var(--color-white-5);
    border-top-left-radius: var(--border-radius-sm);
    color: #e5e7eb;
}

.message-bubble-user {
    background: var(--color-primary);
    border-bottom-right-radius: var(--border-radius-sm);
    color: var(--color-white);
    box-shadow: var(--shadow-primary-lg);
}

.message-text-secondary {
    margin-top: var(--spacing-sm);
}

.typing-indicator {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: var(--spacing-md);
}

.typing-dot {
    width: 0.375rem;
    height: 0.375rem;
    border-radius: var(--border-radius-full);
    background: var(--color-white-60);
    animation: bounce 1.4s ease-in-out infinite;
}

.typing-dot:nth-child(2) {
    animation-delay: 0.2s;
}

.typing-dot:nth-child(3) {
    animation-delay: 0.4s;
}

@keyframes bounce {
    0%, 80%, 100% {
        transform: scale(0);
    }
    40% {
        transform: scale(1);
    }
}

.chat-input-area {
    padding: var(--spacing-md);
    background: linear-gradient(to top, rgba(17, 26, 34, 0.8), transparent);
}

.chat-input-container {
    background: var(--color-black-30);
    backdrop-filter: blur(var(--blur-sm));
    -webkit-backdrop-filter: blur(var(--blur-sm));
    border: 1px solid var(--color-white-10);
    padding: 0.375rem;
    border-radius: var(--border-radius-full);
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    position: relative;
}

.input-icon-button {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: var(--border-radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    color: var(--color-white-60);
    cursor: pointer;
    transition: all 0.3s ease;
}

.input-icon-button:hover {
    color: var(--color-primary);
    background: var(--color-white-5);
}

.input-icon-button .material-symbols-outlined {
    font-size: var(--font-size-xl);
}

.chat-input {
    flex: 1;
    background: transparent;
    border: none;
    color: var(--color-white);
    font-size: var(--font-size-sm);
    padding: 0 var(--spacing-sm);
    outline: none;
    font-family: var(--font-display);
}

.chat-input::placeholder {
    color: var(--color-white-40);
}

.send-button {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: var(--border-radius-full);
    background: var(--color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-white);
    border: none;
    cursor: pointer;
    box-shadow: var(--shadow-lg);
    transition: all 0.3s ease;
}

.send-button:hover {
    box-shadow: 0 0 20px rgba(43, 140, 238, 0.5);
    transform: scale(1.05);
}

.send-button .material-symbols-outlined {
    font-size: var(--font-size-xl);
    margin-left: -2px;
    margin-top: 2px;
}

.input-footer {
    text-align: center;
    margin-top: var(--spacing-sm);
}

.input-warning {
    font-size: var(--font-size-xs);
    color: var(--color-white-30);
}

/* El indicador de carga se crea dinámicamente en el área de mensajes */

.decorative-blur {
    position: absolute;
    border-radius: var(--border-radius-full);
    filter: blur(100px);
    mix-blend-mode: overlay;
    opacity: 0.3;
    pointer-events: none;
    z-index: -1;
}

.decorative-blur-1 {
    width: 16rem;
    height: 16rem;
    background: var(--color-primary);
    top: -2.5rem;
    right: -2.5rem;
}

.decorative-blur-2 {
    width: 12rem;
    height: 12rem;
    background: var(--color-purple);
    bottom: 2.5rem;
    left: -2.5rem;
}

/* ============================================
   Responsive Design
   ============================================ */

/* Tablets y pantallas medianas */
@media (min-width: 768px) {
    .header-nav {
        display: flex;
    }

    .main-content {
        flex-direction: row;
        height: calc(100vh - 100px);
    }

    .hero-section {
        width: 60%;
        padding-right: var(--spacing-xl);
        overflow-y: auto;
    }

    .chat-section {
        width: 40%;
    }

    .hero-title {
        font-size: var(--font-size-6xl);
    }

    .hero-subtitle {
        font-size: var(--font-size-3xl);
    }
}

/* Pantallas grandes */
@media (min-width: 1024px) {
    .hero-title {
        font-size: var(--font-size-7xl);
    }

    .main-content {
        padding: var(--spacing-xl);
    }
}

/* Pantallas pequeñas */
@media (max-width: 767px) {
    .header-container {
        padding: var(--spacing-sm) var(--spacing-md);
    }

    .header-title {
        font-size: var(--font-size-base);
    }

    .hero-title {
        font-size: var(--font-size-4xl);
    }

    .hero-subtitle {
        font-size: var(--font-size-xl);
    }

    .hero-description {
        font-size: var(--font-size-base);
    }

    .main-content {
        padding: var(--spacing-md);
        gap: var(--spacing-lg);
    }

    .chat-container {
        min-height: 400px;
    }

    .features-grid {
        flex-direction: column;
        width: 100%;
    }
}

/* Pantallas muy pequeñas */
@media (max-width: 480px) {
    .header {
        padding: var(--spacing-md) var(--spacing-md);
    }

    .header-title {
        font-size: var(--font-size-sm);
    }

    .logo-icon {
        width: 1.5rem;
        height: 1.5rem;
    }

    .hero-title {
        font-size: var(--font-size-3xl);
    }

    .hero-subtitle {
        font-size: var(--font-size-lg);
    }

    .main-content {
        padding: var(--spacing-sm);
    }
}

```

Verificando que no haya errores:



Proyecto creado. Resumen:

## Proyecto creado

### Estructura del proyecto

```
antonioruiz_proyectoweb_1/
├── AGENTS.md          # Directrices para agentes de IA
├── README.md          # Documentación del proyecto
├── index.html         # Página principal (HTML5 semántico)
├── styles/
│   └── main.css       # Estilos con glassmorphism y responsivo
└── scripts/
    └── main.js        # Lógica de la aplicación (snake_case)
```

### Características implementadas

1. Efecto glassmorphism
   
   - Paneles con blur y transparencia
   - Burbujas de mensajes con efecto glass
   - Input con efecto glass
   - Fondo con gradiente mesh

2. Diseño responsivo
   
   - Adaptado a móviles, tablets y desktop
   - Media queries para diferentes tamaños
   - Navegación adaptable

3. Contexto UNETI
   
   - Referencias al curso de IA de UNETI
   - Eliminadas referencias a "Neural Networks" y "Python & PyTorch"
   - Contenido alineado con el currículo del curso

4. Convenciones de código
   
   - Snake_case para archivos, variables y funciones
   - Código modular y documentado
   - HTML5 semántico
   - CSS3 organizado con variables
   - JavaScript con funciones claras

5. Funcionalidades básicas
   
   - Interfaz de chat funcional
   - Envío de mensajes con Enter o botón
   - Indicador de carga (typing)
   - Manejo de errores básico
   - Scroll automático
   - Hora actual en mensajes

### Pendiente de implementar

La integración con la API de IA está preparada pero no implementada. Según `AGENTS.md`, debo preguntar antes de asumir:

1. ¿Qué API de IA quieres usar?
   
   - Dialogflow de Google
   - Microsoft LUIS
   - Otra (especifica cuál)

2. ¿Tienes las credenciales/claves de API?
   
   - Si las tienes, compártelas (o indícame dónde configurarlas)
   - Si no, te ayudo a obtenerlas

3. ¿Tienes acceso a la documentación de la API?
   
   - Necesito la documentación para implementar correctamente la integración

### Cómo probar el proyecto

1. Abre `index.html` en un navegador o usa un servidor local:
   
   ```bash
   # Con Python
   python -m http.server 8000
   
   # Con Node.js
   npx http-server
   ```

2. La interfaz funciona, pero las respuestas de la IA son placeholders hasta configurar la API.

### Próximos pasos

1. Decidir qué API de IA usar
2. Obtener las credenciales necesarias
3. Implementar la integración en `send_to_ai_api()` en `scripts/main.js`

¿Qué API de IA quieres usar? Con esa información, implemento la integración completa.

```plaintext
antonioruiz_proyectoweb_1/
├── AGENTS.md          # Directrices para agentes de IA
├── README.md          # Documentación del proyecto
├── index.html         # Página principal (HTML5 semántico)
├── styles/
│   └── main.css       # Estilos con glassmorphism y responsivo
└── scripts/
    └── main.js        # Lógica de la aplicación (snake_case)
```

```shellscript
   # Con Python
   python -m http.server 8000

   # Con Node.js
   npx http-server
```

---

**User**

antes de continuar ocn esto recuerda que tienes que apegarte a las reglas del proyecto no te pedi en ningun lado algo asociado a python:

cmo me indicas en este apartado del mensaje por favor verifica el proyecto y elimina cualquier necesidad o parte que use o requiera utilizar python en cuando a lo demas voy a irme por diaglogflow de google

ración con la API de IA está preparada pero no implementada. Según AGENTS.md, debo preguntar antes de asumir:
¿Qué API de IA quieres usar?
Dialogflow de Google
Microsoft LUIS
Otra (especifica cuál)
¿Tienes las credenciales/claves de API?
Si las tienes, compártelas (o indícame dónde configurarlas)
Si no, te ayudo a obtenerlas
¿Tienes acceso a la documentación de la API?
Necesito la documentación para implementar correctamente la integración
Cómo probar el proyecto
Abre index.html en un navegador o usa un servidor local:

# Con Python   python -m http.server 8000      # Con Node.js   npx http-server

La interfaz funciona, pero las respuestas de la IA son placeholders hasta configurar la API.
Próximos pasos
Decidir qué API de IA usar
Obtener las credenciales necesarias
Implementar la integración en send_to_ai_api() en scripts/main.js
¿Qué API de IA quieres usar? Con esa información, implemento la integración completa.

vamos a utilizar Dialogflow por el momento solo quedezconozco en su totalidad como utilizarla y no se en que parte deberia obtener el API

---

**Cursor**

```markdown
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

```

```markdown
# IA UNETI - Chatbot con Inteligencia Artificial

## Descripción del Proyecto

Este es un proyecto académico desarrollado para la **Unidad Curricular "Inteligencia Artificial"** de la **UNETI** (Universidad Nacional Experimental para las Telecomunicaciones e Informática).

El proyecto consiste en una aplicación web simple que integra una API de Inteligencia Artificial para crear un chatbot/FAQ que responde preguntas automáticamente, mejorando la interacción del usuario con respuestas instantáneas y precisas.

## Objetivos

- Demostrar la integración básica de IA en el desarrollo frontend
- Aplicar principios de ingeniería de instrucciones
- Crear una interfaz de usuario intuitiva y responsiva
- Implementar manejo de errores robusto

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica de la aplicación
- **CSS3**: Estilos con efecto glassmorphism y diseño responsivo
- **JavaScript (Vanilla)**: Lógica de la aplicación sin frameworks
- **API de IA**: API preentrenada para procesamiento de lenguaje natural (NLP)
  - Opciones sugeridas: Dialogflow de Google o Microsoft LUIS

## Estructura del Proyecto

```

antonioruiz_proyectoweb_1/
├── AGENTS.md              # Directrices para agentes de IA
├── README.md              # Este archivo
├── index.html             # Página principal
├── styles/
│   └── main.css           # Estilos CSS3 con glassmorphism
└── scripts/
    └── main.js            # Lógica de la aplicación

```

## Características

### Interfaz de Usuario
- Diseño moderno con efecto glassmorphism
- Interfaz responsiva que se adapta a diferentes tamaños de pantalla
- Feedback visual claro (estados de carga, éxito, error)
- Accesibilidad con etiquetas semánticas HTML5

### Funcionalidades
- Campo de entrada para preguntas del usuario
- Envío de preguntas a la API de IA
- Visualización de respuestas generadas por la IA
- Manejo de errores (red, API, validación)
- Indicadores de estado en tiempo real

## Instalación y Uso

### Requisitos Previos
- Un navegador web moderno (Chrome, Firefox, Edge, Safari)
- Un servidor web local o en la nube
- Credenciales de API de IA (Dialogflow, LUIS u otra)

### Pasos para Ejecutar

1. **Clonar o descargar el proyecto**
   ```bash
   # Si tienes el proyecto en un repositorio
   git clone [url-del-repositorio]
   cd antonioruiz_proyectoweb_1
```

2. **Configurar la API de IA**
   
   - Regístrate en la plataforma de IA seleccionada (Dialogflow, LUIS, etc.)
   - Obtén las credenciales/claves de API
   - Actualiza la función `send_to_ai_api()` en `scripts/main.js` con:
     - El endpoint de la API
     - Las credenciales de autenticación
     - El formato de solicitud y respuesta según la documentación

3. **Ejecutar en servidor local**
   **Opción A: Node.js**
   
   ```bash
   npx http-server
   ```
   
   Luego abre: `http://localhost:8080`
   **Opción B: XAMPP**
   
   - Coloca los archivos en la carpeta `htdocs`
   - Accede vía: `http://localhost/antonioruiz_proyectoweb_1`

4. **Desplegar en la nube (Opcional)**
   
   - **Netlify**: Arrastra la carpeta del proyecto a Netlify
   - **Vercel**: Conecta tu repositorio o arrastra la carpeta

## Configuración de la API de IA

### Importante

Antes de usar la aplicación, debes configurar la integración con la API de IA. La función `send_to_ai_api()` en `scripts/main.js` actualmente contiene un placeholder.

### Pasos para Configurar:

1. **Elegir una API de IA**
   
   - Dialogflow de Google
   - Microsoft LUIS
   - Otra API de NLP

2. **Obtener credenciales**
   
   - Regístrate en la plataforma
   - Crea un proyecto/agente
   - Obtén las claves de API o tokens de autenticación

3. **Implementar la integración**
   
   - Revisa la documentación oficial de la API
   - Actualiza `send_to_ai_api()` con:
     - URL del endpoint
     - Método de autenticación
     - Formato de la solicitud
     - Procesamiento de la respuesta

## Convenciones de Código

- **Nomenclatura**: snake_case para archivos, variables y funciones
- **Clean Code**: Código claro, modular y bien documentado
- **HTML5 Semántico**: Uso de etiquetas semánticas
- **CSS3 Organizado**: Estilos separados y bien estructurados
- **JavaScript Modular**: Funciones con propósito único

## Ingeniería de Instrucciones

Este proyecto demuestra:

- **Código claro y organizado**: Fácil de leer y entender
- **Mantenibilidad**: Otros desarrolladores pueden modificar fácilmente
- **Escalabilidad**: El código puede extenderse con nuevas funcionalidades
- **Optimización**: Código eficiente sin redundancias
- **Documentación**: Código bien comentado donde es necesario

## Pruebas

Para probar la aplicación:

1. **Pruebas de funcionalidad**
   
   - Enviar preguntas válidas
   - Verificar que las respuestas se muestran correctamente
   - Probar el manejo de errores (desconectar internet, enviar solicitudes inválidas)

2. **Pruebas de responsividad**
   
   - Probar en diferentes tamaños de pantalla
   - Verificar en dispositivos móviles, tablets y desktop

3. **Pruebas de accesibilidad**
   
   - Verificar que los elementos son accesibles con teclado
   - Comprobar que los mensajes de error son claros

## Autor

**Antonio Ruiz**  
Proyecto desarrollado para la Unidad Curricular "Inteligencia Artificial" - UNETI  
Curso 2025

## Licencia

Este es un proyecto académico desarrollado con fines educativos.

## Notas

- Este proyecto está diseñado para ser educativo y bien documentado
- La prioridad es la claridad y comprensión del código
- El proyecto funciona sin dependencias externas complejas (solo la API de IA)
- Todas las decisiones técnicas están justificadas y documentadas

---

**Recuerda**: Configura la API de IA antes de usar la aplicación en producción.

```

### 1. Limpieza del proyecto (sin Python)

Ya ajusté todo para que **no haya ninguna mención ni necesidad de Python**:

- En `AGENTS.md`:
  - Ahora solo indica: **`npx http-server`**, XAMPP y Netlify/Vercel.
- En `README.md`:
  - Eliminada la sección de `python -m http.server`.
  - Solo se explican:
    - **Opción A: Node.js (`npx http-server`)**
    - **Opción B: XAMPP**

No queda ninguna instrucción que requiera Python en este proyecto.

---

### 2. Decisión de API: usaremos **Dialogflow (Google)**

Perfecto, usaremos **Dialogflow ES**.  
Ahora mismo **no voy a escribir código de integración todavía**, primero te explico cómo obtener las credenciales sin inventar nada.

---

### 3. Cómo obtener las credenciales de Dialogflow (paso a paso)

Te resumo el flujo recomendado por Google (Dialogflow ES + Google Cloud).  
Importante: **el archivo JSON que obtendrás NO debe usarse directamente en el frontend**, porque contiene una llave privada.

#### 3.1. Crear / revisar tu agente en Dialogflow

1. Entra a `https://dialogflow.cloud.google.com/` con tu cuenta de Google.
2. A la izquierda, arriba, selecciona o crea tu agente:
   - Botón **“Create agent”** si todavía no tienes uno.
   - Define nombre, idioma (español) y zona horaria.
3. En el menú izquierdo, haz clic en el **icono de engranaje** al lado del nombre del agente (configuración).
4. En esa pantalla verás el **Project ID** de Google Cloud.  
   - Haz clic en el enlace del **Project ID** → te lleva a **Google Cloud Console**.

#### 3.2. Crear una cuenta de servicio y la clave JSON

En Google Cloud Console (del proyecto de Dialogflow):

1. Menú lateral → **IAM & Admin** → **Service Accounts** (Cuentas de servicio).
2. Botón **“Create service account”**:
   - Nombre amigable (por ejemplo: `dialogflow-web-agent`).
   - Siguiente.
3. Role (Rol):
   - Busca y selecciona **“Dialogflow API Admin”** (o al menos “Dialogflow Client” / similar según las opciones actuales).
   - Guardar / Done.
4. En la lista de cuentas de servicio:
   - Haz clic en la cuenta recién creada.
   - Pestaña **“Keys”** (Claves).
   - Botón **“Add Key”** → **“Create new key”**.
   - Formato **JSON** → Crear.
   - Se descargará un **archivo `.json`** con las credenciales.

Ese archivo JSON es **tu credencial de servicio**.  
Debe guardarse en un lugar seguro y **no debe subirse al frontend ni al repositorio público**.

---

### 4. Punto clave: por qué no podemos llamar a Dialogflow directamente desde el navegador

Según la documentación de Google:

- Para llamar al endpoint `detectIntent` de Dialogflow necesitas:
  - Firmar la petición con las **credenciales del servicio** (el JSON).
- Si pusiéramos esa credencial directamente en el JavaScript del navegador:
  - Cualquiera que abra la página podría ver la llave.
  - Esto permite uso indebido de tu proyecto en Google Cloud (costes, abuso, etc.).

Por eso, la arquitectura recomendada es:

- **Frontend (tu proyecto actual)** → hace peticiones a  
  `tu_backend_seguro` (Node, PHP, etc.).
- **Backend** → usa el JSON de Dialogflow para llamar a la API y devolver solo la respuesta al frontend.

Como en este proyecto acordamos **no usar Python** y aún no tienes backend, vamos a hacer lo siguiente:

- Mantener `send_to_ai_api()` en `main.js` como función preparada.
- Definir el diseño de la petición para que, cuando tengas un backend (por ejemplo en Node), solo tengas que implementar ese endpoint.

---

### 5. Siguiente micro‑paso concreto

Para seguir sin violar las reglas del proyecto (no inventar, no exponer llaves) te propongo:

1. Confirmar:
   - ¿Ya creaste el agente de Dialogflow y llegaste a la parte del **Project ID**?
   - ¿Pudiste descargar el **archivo JSON de la cuenta de servicio**?
2. Decidir en qué tecnología quieres que, **más adelante**, hagamos el pequeño backend que hable con Dialogflow:
   - Node.js (muy habitual y compatible con lo que ya usamos).
   - PHP (si piensas usar XAMPP).
   - Otra opción (me la dices).

Con esas dos respuestas, el próximo paso será:

- Ajustar `send_to_ai_api()` para que llame, por ejemplo, a `https://tu-dominio.com/dialogflow-proxy` (sin inventar nada de Dialogflow).
- Explicarte paso a paso cómo tendría que ser ese backend (a nivel conceptual y, si quieres, con código cuando definamos la tecnología).

---

**User**

vamos a continuar con node.js, el archivo que descargue esta en la raiz del proyecto que es a continuacion este  @antonioruiz_proyectoweb_1/  se llama newagent-phxf-8c18b0551a52.json creo que es lo que necesitas por el momento para que empecemos a hacer pruebas

---

**Cursor**

Perfecto: con Node.js podemos hacer un **backend pequeño** que hable con Dialogflow de forma segura (sin exponer tu archivo JSON en el navegador). Próximos pasos: 1) asegurar el JSON (ignorarlo en git), 2) crear un `node_backend/` con un endpoint `/api/chat`, 3) probarlo localmente y luego conectar el frontend.

Aha: el JSON ya tiene el `project_id` (**`newagent-phxf`**) y el `client_email`. Ahora lo más importante es **no exponer ese archivo en el frontend**: lo vamos a ignorar en git y el backend Node lo leerá desde una ruta segura vía variable de entorno. Siguiente: crear `.gitignore`, `.env.example` y el folder `node_backend/` con Express + `@google-cloud/dialogflow`.

```ignore
# Dependencias y builds
node_modules/
.next/
dist/

# Variables de entorno
.env
.env.local

# Credenciales (NO subir a git)
newagent-phxf-8c18b0551a52.json
*.pem
*.key

# Logs
*.log


```

```ignore
# Dependencias y builds
node_modules/
.next/
dist/

# Variables de entorno
.env
.env.local

# Credenciales (NO subir a git)
newagent-phxf-8c18b0551a52.json
*.pem
*.key

# Config local del backend (puede contener rutas sensibles)
node_backend/config.json

# Logs
*.log


```

```json
{
  "port": 3001,
  "dialogflow_project_id": "newagent-phxf",
  "google_application_credentials": "../newagent-phxf-8c18b0551a52.json"
}


```

```json
{
  "name": "antonioruiz_proyectoweb_1_node_backend",
  "version": "1.0.0",
  "private": true,
  "type": "commonjs",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "@google-cloud/dialogflow": "^6.11.0",
    "cors": "^2.8.5",
    "express": "^4.19.2"
  }
}


```

```javascript
/**
 * server.js
 *
 * Backend mínimo (Node.js + Express) para consultar Dialogflow ES de forma segura.
 *
 * IMPORTANTE:
 * - NO uses el JSON de la cuenta de servicio en el frontend.
 * - Este backend es el que habla con Dialogflow.
 *
 * Configuración:
 * - Copia node_backend/config_example.json -> node_backend/config.json
 * - Ajusta "google_application_credentials" a la ruta del JSON
 */

const fs = require("fs")
const path = require("path")
const express = require("express")
const cors = require("cors")
const dialogflow = require("@google-cloud/dialogflow")

// ============================================
// Cargar configuración (sin inventar valores)
// ============================================

function load_config() {
  const config_path = path.join(__dirname, "config.json")

  if (!fs.existsSync(config_path)) {
    throw new Error(
      "Falta node_backend/config.json. Crea una copia desde node_backend/config_example.json"
    )
  }

  const raw = fs.readFileSync(config_path, "utf8")
  return JSON.parse(raw)
}

const config = load_config()

// Variables esperadas en config.json
const port = Number(config.port || 3001)
const dialogflow_project_id = config.dialogflow_project_id
const google_application_credentials = config.google_application_credentials

if (!dialogflow_project_id) {
  throw new Error('Falta "dialogflow_project_id" en node_backend/config.json')
}

if (!google_application_credentials) {
  throw new Error(
    'Falta "google_application_credentials" en node_backend/config.json'
  )
}

// Ruta absoluta al JSON (para Windows/Linux/macOS)
const credentials_path = path.isAbsolute(google_application_credentials)
  ? google_application_credentials
  : path.join(__dirname, google_application_credentials)

if (!fs.existsSync(credentials_path)) {
  throw new Error(
    `No se encontró el archivo de credenciales en: ${credentials_path}`
  )
}

// Google client libraries usan esta variable de entorno
process.env.GOOGLE_APPLICATION_CREDENTIALS = credentials_path

// ============================================
// App Express
// ============================================

const app = express()

// Permitir llamadas desde el frontend (archivos locales o servidor local)
app.use(cors())
app.use(express.json({ limit: "256kb" }))

// Healthcheck
app.get("/api/health", (req, res) => {
  res.json({ ok: true })
})

/**
 * POST /api/chat
 * Body:
 * - text: string (pregunta del usuario)
 * - session_id?: string (opcional; si no viene, se genera en el cliente)
 */
app.post("/api/chat", async (req, res) => {
  try {
    const text = String(req.body?.text || "").trim()
    const session_id = String(req.body?.session_id || "").trim()

    if (!text) {
      return res.status(400).json({ error: "Falta 'text' en el body" })
    }

    // Dialogflow ES: SessionsClient + detectIntent
    const sessions_client = new dialogflow.SessionsClient()

    const safe_session_id =
      session_id || `web_${Date.now()}_${Math.floor(Math.random() * 100000)}`

    const session_path = sessions_client.projectAgentSessionPath(
      dialogflow_project_id,
      safe_session_id
    )

    const request = {
      session: session_path,
      queryInput: {
        text: {
          text,
          // Idioma: tú ya lo tienes en español en Dialogflow, así que lo fijamos a "es"
          languageCode: "es",
        },
      },
    }

    const responses = await sessions_client.detectIntent(request)
    const result = responses?.[0]?.queryResult

    const fulfillment_text = result?.fulfillmentText || ""

    return res.json({
      reply: fulfillment_text,
      session_id: safe_session_id,
    })
  } catch (error) {
    console.error("Error en /api/chat:", error)
    return res.status(500).json({
      error: "Error interno consultando Dialogflow",
    })
  }
})

app.listen(port, () => {
  console.log(`Dialogflow proxy activo en http://localhost:${port}`)
  console.log(`Health: http://localhost:${port}/api/health`)
})


```

```javascript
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

            if (returned_session_id) {
                localStorage.setItem("dialogflow_session_id", returned_session_id);
            }

            if (!reply) {
                add_ai_message(
                    "No recibí texto de respuesta desde Dialogflow. Revisa tus Intents/Fulfillment en Dialogflow."
                );
                return;
            }

            add_ai_message(reply);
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

```

```markdown
# IA UNETI - Chatbot con Inteligencia Artificial

## Descripción del Proyecto

Este es un proyecto académico desarrollado para la **Unidad Curricular "Inteligencia Artificial"** de la **UNETI** (Universidad Nacional Experimental para las Telecomunicaciones e Informática).

El proyecto consiste en una aplicación web simple que integra una API de Inteligencia Artificial para crear un chatbot/FAQ que responde preguntas automáticamente, mejorando la interacción del usuario con respuestas instantáneas y precisas.

## Objetivos

- Demostrar la integración básica de IA en el desarrollo frontend
- Aplicar principios de ingeniería de instrucciones
- Crear una interfaz de usuario intuitiva y responsiva
- Implementar manejo de errores robusto

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica de la aplicación
- **CSS3**: Estilos con efecto glassmorphism y diseño responsivo
- **JavaScript (Vanilla)**: Lógica de la aplicación sin frameworks
- **API de IA**: API preentrenada para procesamiento de lenguaje natural (NLP)
  - Opciones sugeridas: Dialogflow de Google o Microsoft LUIS

## Estructura del Proyecto

```

antonioruiz_proyectoweb_1/
├── AGENTS.md              # Directrices para agentes de IA
├── README.md              # Este archivo
├── index.html             # Página principal
├── styles/
│   └── main.css           # Estilos CSS3 con glassmorphism
└── scripts/
    └── main.js            # Lógica de la aplicación

```

## Características

### Interfaz de Usuario
- Diseño moderno con efecto glassmorphism
- Interfaz responsiva que se adapta a diferentes tamaños de pantalla
- Feedback visual claro (estados de carga, éxito, error)
- Accesibilidad con etiquetas semánticas HTML5

### Funcionalidades
- Campo de entrada para preguntas del usuario
- Envío de preguntas a la API de IA
- Visualización de respuestas generadas por la IA
- Manejo de errores (red, API, validación)
- Indicadores de estado en tiempo real

## Instalación y Uso

### Requisitos Previos
- Un navegador web moderno (Chrome, Firefox, Edge, Safari)
- Un servidor web local o en la nube
- Node.js (para el backend que conecta con Dialogflow)
- Credenciales de API de IA (Dialogflow, LUIS u otra)

### Pasos para Ejecutar

1. **Clonar o descargar el proyecto**
   ```bash
   # Si tienes el proyecto en un repositorio
   git clone [url-del-repositorio]
   cd antonioruiz_proyectoweb_1
```

2. **Configurar la API de IA**
   
   - Este proyecto usa **Dialogflow (Google)** mediante un **backend Node.js**.
   - **No pongas el JSON de Google en el frontend**.
   - El archivo JSON (cuenta de servicio) debe quedar fuera de git (ya está en `.gitignore`).

3. **Arrancar el backend Node (Dialogflow proxy)**
   
   1) Entra a la carpeta:
      - `antonioruiz_proyectoweb_1/node_backend/`
   2) Crea tu config local:
      - Copia `config_example.json` y renómbralo a `config.json`
      - Verifica que apunte a tu JSON: `../newagent-phxf-8c18b0551a52.json`
   3) Instala dependencias:
      - `npm install`
   4) Arranca el backend:
      - `npm start`
   5) Prueba salud del backend:
      - Abre en el navegador: `http://localhost:3001/api/health`

4. **Ejecutar el frontend en servidor local**
   **Opción A: Node.js (servidor estático)**
   
   - Desde la carpeta `antonioruiz_proyectoweb_1/`:
     - `npx http-server`
   - Luego abre: `http://localhost:8080`
   
   **Opción B: XAMPP**
   
   - Coloca los archivos en la carpeta `htdocs`
   - Accede vía: `http://localhost/antonioruiz_proyectoweb_1`

5. **Desplegar en la nube (Opcional)**
   
   - **Netlify**: Arrastra la carpeta del proyecto a Netlify
   - **Vercel**: Conecta tu repositorio o arrastra la carpeta

## Configuración de la API de IA

### Importante

Antes de usar la aplicación, debes tener el **backend Node** funcionando, porque es el que habla con Dialogflow de forma segura.

### Pasos para Configurar:

1. **Tener Dialogflow listo**
   
   - Agente creado
   - Intents con respuestas (por ejemplo, `Default Welcome Intent`)

2. **Tener credenciales (JSON)**
   
   - Archivo JSON de cuenta de servicio descargado desde Google Cloud
   - Guardado en la raíz del proyecto (como lo tienes ahora)

3. **Configurar el backend**
   
   - `node_backend/config.json` debe incluir:
     - `dialogflow_project_id`
     - `google_application_credentials` (ruta al JSON)

4. **Verificar**
   
   - Si `POST http://localhost:3001/api/chat` responde con texto, ya está conectado.

## Convenciones de Código

- **Nomenclatura**: snake_case para archivos, variables y funciones
- **Clean Code**: Código claro, modular y bien documentado
- **HTML5 Semántico**: Uso de etiquetas semánticas
- **CSS3 Organizado**: Estilos separados y bien estructurados
- **JavaScript Modular**: Funciones con propósito único

## Ingeniería de Instrucciones

Este proyecto demuestra:

- **Código claro y organizado**: Fácil de leer y entender
- **Mantenibilidad**: Otros desarrolladores pueden modificar fácilmente
- **Escalabilidad**: El código puede extenderse con nuevas funcionalidades
- **Optimización**: Código eficiente sin redundancias
- **Documentación**: Código bien comentado donde es necesario

## Pruebas

Para probar la aplicación:

1. **Pruebas de funcionalidad**
   
   - Enviar preguntas válidas
   - Verificar que las respuestas se muestran correctamente
   - Probar el manejo de errores (desconectar internet, enviar solicitudes inválidas)

2. **Pruebas de responsividad**
   
   - Probar en diferentes tamaños de pantalla
   - Verificar en dispositivos móviles, tablets y desktop

3. **Pruebas de accesibilidad**
   
   - Verificar que los elementos son accesibles con teclado
   - Comprobar que los mensajes de error son claros

## Autor

**Antonio Ruiz**  
Proyecto desarrollado para la Unidad Curricular "Inteligencia Artificial" - UNETI  
Curso 2025

## Licencia

Este es un proyecto académico desarrollado con fines educativos.

## Notas

- Este proyecto está diseñado para ser educativo y bien documentado
- La prioridad es la claridad y comprensión del código
- El proyecto funciona sin dependencias externas complejas (solo la API de IA)
- Todas las decisiones técnicas están justificadas y documentadas

---

**Recuerda**: Configura la API de IA antes de usar la aplicación en producción.

```

### Qué hicimos para continuar con **Dialogflow + Node.js** (sin Python)

- **Ya NO hay instrucciones que pidan Python** (se removieron de `README.md` y `AGENTS.md`).
- Encontré tu credencial de Dialogflow: `newagent-phxf-8c18b0551a52.json` (tiene `project_id: newagent-phxf`).
- Implementé un **backend Node.js** que llama a Dialogflow de forma segura (el navegador **no** toca el JSON).
- Conecté el frontend para que envíe las preguntas al backend.

### Archivos nuevos / cambios clave

- **Nuevo**: `antonioruiz_proyectoweb_1/.gitignore` (ignora el JSON y `node_backend/config.json`)
- **Nuevo**: `antonioruiz_proyectoweb_1/node_backend/`
  - `package.json`
  - `server.js` (endpoint `POST /api/chat`)
  - `config_example.json` (ejemplo; tú usas `config.json` local)
- **Actualizado**: `antonioruiz_proyectoweb_1/scripts/main.js` (ahora llama a `http://localhost:3001/api/chat`)
- **Actualizado**: `antonioruiz_proyectoweb_1/README.md` (pasos correctos con Node)

### Pruebas (ya funcionó)
- Backend OK: `GET http://localhost:3001/api/health` → `{ "ok": true }`
- Dialogflow OK: `POST http://localhost:3001/api/chat` con `"Hola"` → respondió desde Dialogflow (tu `Default Welcome Intent`).

---

### Cómo ejecutar todo (paso a paso)

#### 1) Levantar el backend (Dialogflow proxy)
En una terminal:

```powershell
cd "C:\Users\anton\Desktop\Inteligencia artificial UNETI\antonioruiz_proyectoweb_1\node_backend"
npm install
Copy-Item config_example.json config.json -Force
npm start
```

Prueba en el navegador:

- `http://localhost:3001/api/health`

#### 2) Levantar el frontend (servidor estático)

En otra terminal:

```powershell
cd "C:\Users\anton\Desktop\Inteligencia artificial UNETI\antonioruiz_proyectoweb_1"
npx http-server
```

Abre la URL que te muestre (normalmente `http://localhost:8080`) y escribe un mensaje.

---

### Pregunta para el siguiente paso (para mejorar respuestas)

Ahora mismo Dialogflow te responderá **solo** lo que tengas configurado en tus Intents.

- **¿Quieres que el bot responda solo FAQ del curso (respuestas fijas)** o quieres que haga algo más avanzado (por ejemplo, conectarlo a otra IA)?

```powershell
cd "C:\Users\anton\Desktop\Inteligencia artificial UNETI\antonioruiz_proyectoweb_1\node_backend"
npm install
Copy-Item config_example.json config.json -Force
npm start
```

```powershell
cd "C:\Users\anton\Desktop\Inteligencia artificial UNETI\antonioruiz_proyectoweb_1"
npx http-server
```

---

**User**

demora mucho para cargar crees que puedas agregar un skeletal loading

otra cosa estaba usando esto no se si tenga que ver con que no me muestre el contenido:

PowerShell 7.5.4
Loading personal and system profiles took 3733ms.
 npx http-server
Need to install the following packages:
http-server@14.1.1
Ok to proceed? (y) y

npm warn deprecated whatwg-encoding@2.0.0: Use @exodus/bytes instead for a more spec-conformant and faster implementation
Starting up http-server, serving ./

http-server version: 14.1.1

http-server settings:
CORS: disabled
Cache: 3600 seconds
Connection Timeout: 120 seconds
Directory Listings: visible
AutoIndex: visible
Serve GZIP Files: false
Serve Brotli Files: false
Default File Extension: none

Available on:
  http://172.17.64.1:8081
  http://161.196.164.15:8081
  http://192.168.56.1:8081
  http://192.168.137.1:8081
  http://127.0.0.1:8081
Hit CTRL-C to stop the server

[2026-01-14T12:53:17.105Z]  "GET /" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36 OPR/125.0.0.0"
(node:39144) [DEP0066] DeprecationWarning: OutgoingMessage.prototype._headers is deprecated
(Use `node --trace-deprecation ...` to show where the warning was created)
[2026-01-14T12:53:17.887Z]  "GET /styles/main.css" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36 OPR/125.0.0.0"
[2026-01-14T12:53:17.889Z]  "GET /scripts/main.js" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36 OPR/125.0.0.0"
[2026-01-14T12:53:18.839Z]  "GET /favicon.ico" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36 OPR/125.0.0.0"
[2026-01-14T12:53:18.843Z]  "GET /favicon.ico" Error (404): "Not found"
[2026-01-14T13:47:03.100Z]  "GET /" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36 OPR/125.0.0.0"
[2026-01-14T13:48:57.033Z]  "GET /" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0"
[2026-01-14T13:48:57.144Z]  "GET /styles/main.css" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0"
[2026-01-14T13:48:57.146Z]  "GET /scripts/main.js" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0"
[2026-01-14T13:48:57.865Z]  "GET /favicon.ico" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0"
[2026-01-14T13:48:57.871Z]  "GET /favicon.ico" Error (404): "Not found"

------

interesante respuesta de la IA

Perfecto — revisé la documentación oficial pero no pude obtener la página de Knowledge (la consulta devolvió un 404). Mi siguiente paso es proponerte opciones prácticas para trabajar con contenido en español (usar Intents en Dialogflow, implementar un KB local o traducir los documentos) y puedo implementar la opción que prefieras.## Resumen rápido ✅
Contexto: quieres añadir contenido en español a la sección Knowledge (beta) de Dialogflow, pero te aparece que solo hay soporte en inglés. Propongo alternativas prácticas y una ruta de trabajo que nos permite avanzar sin bloquearnos en esa limitación.

Opciones y recomendación (priorizadas) 🎯
Usar Intents en Dialogflow (Recomendado, rápido) ✅

Crear Intents con training phrases y responses en español (Dialogflow maneja español en Intents).
Ventaja: directo, fácil de probar desde la consola y no depende de Knowledge.
Ideal para empezar: migrar las FAQ más importantes como Intents.
KB local (fallback) — implementar en tu backend (muy recomendable) 🛠️

Mantén tus documentos en español en docs/ (por ejemplo docs/kb_es/) y crea un endpoint en el backend (/api/kb-search) que haga búsqueda simple (texto, TF-IDF o fuzzy).
El frontend pregunta a este endpoint antes/de manera complementaria a Dialogflow y muestra la respuesta más relevante.
Ventaja: control total del idioma y contenido, fácil de mantener y auditar.
Traducir a inglés y usar Knowledge como workaround (temporal) 🔁

Traducir los documentos a inglés y subirlos a Knowledge si confirmamos que Knowledge solo acepta inglés.
Contras: pérdida de matices, dependes de la calidad de la traducción.
Búsqueda por embeddings / vector search (avanzado) ⚙️

Más preciso para QA-documental: indexar embeddings (OpenAI/otros) y buscar mejores respuestas.
Recomendado solo si necesitas escala y mejor relevancia.
Pasos sugeridos (prácticos y mínimos para avanzar) 🔧
Hacer backup / crear una rama Git (proteger trabajo).
Prioridad mínima viable (MVP):
Añadir 5–10 Intents en español para las FAQ más frecuentes.
Implementar un endpoint /api/kb-search que busque en archivos Markdown/JSON en docs/kb_es/.
Integrar una llamada desde el frontend: si Dialogflow no responde o confidence baja, consultar el KB local.
Añadir telemetría básica (logs de preguntas y respuestas) para poder iterar el contenido.
Tests manuales y documentar el flujo en README.md.
Extras que puedo implementar ahora (dime qué prefieres) ✨
A) Crear el endpoint simple /api/kb-search + ejemplo de documento en docs/kb_es/ y UI en el frontend para probarlo.
B) Crear 5 Intents de ejemplo en español (te doy las frases y respuestas para que tú las pegues en Dialogflow o puedo guiarte paso a paso).
C) Instalar y configurar nodemon para desarrollo y un script dev (para que reiniciar el backend sea automático), manteniendo el puerto 3001 en uso mientras trabajamos.
D) Volver a revisar la documentación oficial de Dialogflow sobre Knowledge y confirmarte si acepta español (pude acceder con errores al docs públicos).
¿Con cuál opción quieres que empiece ahora?

Si quieres avanzar rápido: elijo A (KB local) y C (nodemon) y dejo listo el flujo para que puedas probar preguntas en español sin depender de Knowledge. ✅

---

## Modo Chat Activo en Vista Expandida (2026-01-15)

### Cambios Implementados

#### 1. **Reducción de Header y Footer**
- **Header padding**: 2rem 3rem → 1rem 2rem
- **Avatar**: 3.5rem → 2.5rem  
- **Título**: font-size-xl → font-size-base
- **Botón cerrar**: 3rem → 2.5rem
- **Footer padding**: 2.5rem 3rem → 1rem 2rem
- **Footer text**: font-size-xs → 0.625rem
- **Footer badges**: Reducidos proporcionalmente

#### 2. **Nuevo Comportamiento de Módulos**
**ANTES**: Al hacer clic en un módulo, se cerraba la vista expandida y se enviaba el mensaje al chat normal.

**AHORA**: Al hacer clic en un módulo:
1. Se activa el **modo chat** en la vista expandida
2. Se ocultan: título hero, campo de búsqueda grande, separador
3. Se muestra: área de chat en el centro
4. Los módulos se convierten en un **sidebar lateral compacto**
5. El mensaje se envía al chat expandido
6. El historial se mantiene visible

#### 3. **Sidebar de Módulos (Modo Chat Activo)**
- **Posición**: Fixed, lado izquierdo
- **Ancho**: 280px (desktop), 240px (tablet)
- **Diseño**: Tarjetas compactas horizontales
- **Contenido visible**: Badge + Título (descripción oculta)
- **Botón toggle**: Para colapsar/expandir sidebar
- **Responsive**: En móvil, sidebar se oculta por defecto

#### 4. **Área de Chat Expandida**
- **Ubicación**: Centro de la pantalla
- **Margin-left**: 280px (para dejar espacio al sidebar)
- **Componentes**:
  - Área de mensajes con scroll
  - Input de chat con botón enviar
  - Sincronización con chat normal
- **Funcionalidad**:
  - Envío de mensajes
  - Indicador de escritura
  - Integración con Dialogflow
  - Fallback a KB local

#### 5. **Funciones JavaScript Agregadas**
- `activate_chat_mode()`: Activa el modo chat
- `deactivate_chat_mode()`: Desactiva el modo chat
- `copy_chat_to_expanded()`: Copia mensajes al chat expandido
- `send_expanded_chat_message()`: Envía mensajes desde chat expandido
- `add_message_to_expanded_chat()`: Agrega mensajes al chat expandido
- `add_loading_to_expanded_chat()`: Muestra indicador de carga
- `remove_loading_from_expanded_chat()`: Remueve indicador
- `send_to_ai_api_expanded()`: Envía a Dialogflow desde chat expandido

#### 6. **Estilos CSS Agregados** (~275 líneas)
- `.chat-active`: Clase para activar modo chat
- `.expanded-chat-area`: Área de chat expandida
- `.expanded-chat-messages`: Contenedor de mensajes
- `.expanded-chat-input-area`: Área de input
- `.sidebar-toggle`: Botón para colapsar sidebar
- `.sidebar-collapsed`: Estado colapsado del sidebar
- Media queries responsive para tablet y móvil

### Flujo de Uso

1. Usuario abre vista expandida (botón `open_in_full`)
2. Ve 4 tarjetas de módulos grandes
3. Hace clic en un módulo (ej: SD1)
4. **Transición animada**:
   - Hero y búsqueda se ocultan
   - Módulos se mueven al sidebar izquierdo
   - Aparece área de chat en el centro
5. Se envía mensaje predefinido del módulo
6. Usuario puede continuar chateando
7. Puede cambiar de módulo haciendo clic en el sidebar
8. Puede colapsar sidebar con botón toggle
9. Al cerrar vista expandida, vuelve a la normalidad

### Archivos Modificados

1. **styles/main.css**:
   - Reducción de tamaños header/footer (+12 propiedades)
   - Estilos modo chat activo (+275 líneas)

2. **scripts/main.js**:
   - Área de chat en HTML generado (+23 líneas)
   - Botón toggle sidebar (+4 líneas)
   - Cambio comportamiento módulos (+3 líneas)
   - Nuevas funciones chat expandido (+241 líneas)
   - Event listeners (+24 líneas)

### Características Técnicas

- **Sincronización**: Chat expandido y chat normal están sincronizados
- **Historial**: Se mantiene el historial de conversaciones
- **Sesión**: Se mantiene la sesión de Dialogflow
- **Responsive**: Funciona en desktop, tablet y móvil
- **Accesibilidad**: Todos los botones tienen aria-labels
- **Performance**: Transiciones suaves con CSS transitions

