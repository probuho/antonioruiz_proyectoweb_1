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
- **Vista expandida a pantalla completa** con módulos de aprendizaje

### Funcionalidades
- Campo de entrada para preguntas del usuario
- Envío de preguntas a la API de IA
- Visualización de respuestas generadas por la IA
- Manejo de errores (red, API, validación)
- Indicadores de estado en tiempo real
- **Expansión del chat** con 4 módulos de aprendizaje (SD1-SD4)
- **Panel lateral de historial** de conversación
- **Selección rápida de temas** mediante tarjetas interactivas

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

4. **Desplegar en la nube (Opcional)**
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
# antonioruiz_proyectoweb_1
