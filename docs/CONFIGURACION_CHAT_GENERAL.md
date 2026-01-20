# Configuración del Chat General con OpenRouter

## ✅ CONFIGURADO Y LISTO PARA USAR

Tu Chat General ya está configurado con **OpenRouter AI**. Esto te permite hacer **cualquier pregunta sobre cualquier tema**, funcionando exactamente como cuando abres un nuevo chat con una IA conversacional.

## ¿Qué es OpenRouter?

**OpenRouter** es un servicio que te da acceso a múltiples modelos de IA (OpenAI, Anthropic, Google, Meta, etc.) a través de una sola API. Es más seguro porque:

- ✅ No expones directamente tu API key de Google/OpenAI
- ✅ Acceso a modelos gratuitos y de pago
- ✅ Una sola API key para múltiples modelos
- ✅ Control de costos y límites de uso

## Configuración Actual

**API Key**: Ya configurada en `node_backend/config.json` ✅  
**Modelo**: `google/gemini-2.0-flash-exp:free` (Gemini 2.0 gratuito vía OpenRouter)  
**Estado**: Listo para usar

## ¿Qué es el Chat General?

El **Chat General** es una nueva funcionalidad que te permite hacer **cualquier pregunta**, no solo relacionada con el curso de Inteligencia Artificial. Puedes:

- Hacer preguntas sobre cualquier tema (historia, matemáticas, programación, ciencia, etc.)
- Tener conversaciones abiertas y naturales
- Resolver dudas generales
- Explorar temas fuera del currículo del curso

## Diferencia entre Chat General y Módulos Específicos

### Chat General (módulo "general")
- **Motor**: OpenRouter AI → Gemini 2.0 Flash (gratuito)
- **Propósito**: Responder **cualquier pregunta**
- **Contexto**: Conversación abierta y general
- **Ejemplo**: "¿Qué es la teoría de la relatividad?", "¿Cómo funciona el cambio climático?", "Explícame blockchain"
- **Indicador**: 🤖 (OpenRouter AI)

### Módulos Específicos (SD1, SD2, SD3, SD4)
- **Motor**: Dialogflow ES + Base de Conocimientos local
- **Propósito**: Responder preguntas **específicas del curso de IA**
- **Contexto**: Material del curso UNETI
- **Ejemplo**: "¿Qué es la ingeniería de instrucciones?", "¿Cómo usar HTML5 semántico?"
- **Indicador**: (Dialogflow — intent: X, conf: 0.XX)

## Cómo Usar el Chat General

### Opción 1: Desde Vista Normal
1. Escribe tu pregunta en el chat principal
2. El sistema detectará automáticamente que estás en modo "general"
3. Recibirás una respuesta con el indicador **🤖 (OpenRouter AI)**

### Opción 2: Desde Vista Expandida (Recomendado)
1. Haz clic en el icono de **pantalla completa** (⬆️) en el header del chat
2. En el input principal, escribe cualquier pregunta
3. O selecciona el módulo **"Chat General"** desde el badge superior
4. Haz preguntas libremente sobre cualquier tema

## Reiniciar el Servidor para Aplicar Cambios

Para que los cambios surtan efecto, necesitas reiniciar el servidor backend:

1. **Detén el servidor**: En la terminal donde corre `npm start`, presiona `Ctrl + C`
2. **Inicia nuevamente**:
   ```bash
   npm start
   ```
3. **Verifica**: Deberías ver en la consola:
   ```
   ✅ OpenRouter AI configurado para Chat General
   ```

## Modelos Disponibles en OpenRouter

Con tu API key de OpenRouter puedes cambiar el modelo fácilmente. Algunos modelos gratuitos populares:

### Modelos Gratuitos (Free)
- `google/gemini-2.0-flash-exp:free` - **CONFIGURADO** (rápido, conversacional)
- `google/gemini-flash-1.5:free` - Gemini 1.5 Flash (alternativa)
- `meta-llama/llama-3.1-8b-instruct:free` - Meta Llama 3.1
- `microsoft/phi-3-mini-128k-instruct:free` - Microsoft Phi-3
- `qwen/qwen-2-7b-instruct:free` - Alibaba Qwen 2

### Modelos de Pago (Más potentes)
- `openai/gpt-4-turbo` - GPT-4 Turbo
- `anthropic/claude-3-opus` - Claude 3 Opus
- `google/gemini-pro-1.5` - Gemini Pro 1.5

Para cambiar el modelo, edita `node_backend/server.js` línea donde dice:
```javascript
model: "google/gemini-2.0-flash-exp:free",
```

## Límites de Uso y Costos

### Modelos Gratuitos (Free)
- ✅ **Gratis** (financiados por OpenRouter)
- ⚠️ Pueden tener límites de tasa (rate limits)
- ⚠️ Pueden tener colas si hay mucha demanda

### Modelos de Pago
- 💰 Cobran por tokens de entrada/salida
- ✅ Más rápidos y sin colas
- ✅ Mejores para producción

Consulta precios en: https://openrouter.ai/models

## Seguridad de tu API Key

Tu API key de OpenRouter está segura porque:

- ✅ Solo está en el backend (`config.json`)
- ✅ `config.json` está en `.gitignore` (no se sube a GitHub)
- ✅ El frontend nunca ve la API key
- ✅ Las peticiones se hacen desde el servidor, no desde el navegador

**IMPORTANTE**: Nunca compartas tu API key públicamente ni la subas a repositorios públicos.

## Logs y Telemetría

El sistema guarda registros de las conversaciones en:
- **Chat General**: `node_backend/logs/chat_general_log.jsonl`
- **Módulos específicos**: `node_backend/logs/qa_log.jsonl`

Estos logs te ayudan a:
- Analizar qué preguntas hacen los usuarios
- Mejorar las respuestas
- Detectar problemas
- Ver qué modelo se usó en cada respuesta

## Solución de Problemas

### "Lo siento, el Chat General no está configurado"

**Causa**: La API key de OpenRouter no está configurada o es inválida.

**Solución**:
1. Verifica que `openrouter_api_key` esté en `config.json`
2. Asegúrate de que la API key sea válida
3. Reinicia el servidor backend

### Error 401 Unauthorized

**Causa**: API key inválida o expirada.

**Solución**:
1. Verifica que la API key sea correcta
2. Genera una nueva en https://openrouter.ai/keys
3. Actualiza `config.json`
4. Reinicia el servidor

### Error 429 Too Many Requests

**Causa**: Has excedido los límites de tasa del modelo gratuito.

**Solución**:
1. Espera unos minutos
2. Considera cambiar a un modelo de pago
3. Implementa límites de tasa en tu aplicación

### No recibo respuestas

**Causa**: El servidor backend no está corriendo o hay un problema de conexión.

**Solución**:
1. Verifica que `npm start` esté corriendo en `node_backend/`
2. Revisa la consola del navegador para errores
3. Verifica que `http://localhost:3001/api/health` responda
4. Revisa los logs del servidor para errores

## Recursos Adicionales

- [OpenRouter Documentation](https://openrouter.ai/docs)
- [OpenRouter Models](https://openrouter.ai/models)
- [OpenRouter Pricing](https://openrouter.ai/models?tab=pricing)
- [OpenRouter API Keys](https://openrouter.ai/keys)

## Próximos Pasos

1. ✅ Reiniciar el servidor backend
2. ✅ Probar el Chat General con una pregunta
3. ✅ Experimentar con diferentes tipos de preguntas
4. ⭐ (Opcional) Explorar otros modelos de OpenRouter
5. ⭐ (Opcional) Configurar límites de uso para producción

---

¿Necesitas ayuda? Pregunta en el curso o revisa la documentación del proyecto.
