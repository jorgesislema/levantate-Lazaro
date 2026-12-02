# Guion del video de lanzamiento (español, menos de 3:00, meta 2:50)

Es la traducción de `docs/VIDEO-SCRIPT.md`. Producto: **Levántate Lázaro**. Categoría: Resurrection. Tono: presentación comercial, segura. Muestra lo que hacen los cinco agentes de Kiro, no cómo está hecho el código.

## Reglas que el video debe cumplir
- Público en YouTube, menos de 3 minutos.
- Muestra el proyecto funcionando (terminal real, chat real de Kiro, informe real).
- Sin música con derechos de autor. Usa silencio o música libre que sea tuya.
- Sin logos de terceros. No muestres el fantasma de Kiro ni imágenes de marcas. Escribir la palabra "Kiro" en los subtítulos está bien.
- Marca las salidas guardadas de Kiro como **REPLAY** en pantalla. Marca las pruebas reales como **LIVE**.
- Di solo números que mediste. Llena cada [ ] con `docs/KIRO-USAGE.md` o con la grabación. Si no lo mediste, borra la línea.

## Guion

| Tiempo | En pantalla | Voz en off (español) |
| --- | --- | --- |
| 0:00-0:12 | Un repo muerto: último cambio hace mucho, prueba en rojo, README vacío | "Todo programador tiene un repo así. Se detuvo. Nadie recuerda para qué servía ni por qué se rompió." |
| 0:12-0:22 | Terminal: `levantate`. El ataúd se abre, sale un fantasma y aparece el título: Levántate Lázaro | "Te presento a Lázaro. Revive proyectos muertos, desde tu terminal." |
| 0:22-0:38 | Chat en español o inglés. El dueño pega una carpeta. Lázaro pregunta: análisis básico sin IA o profundo con Kiro | "No hay comandos que aprender. Lázaro pregunta dónde está tu proyecto. Tú eliges: un vistazo básico y gratis, o un análisis profundo con Kiro y sus agentes." |
| 0:38-0:55 | Camino básico: "Leí 49 de 49 archivos", pistas, salud del proyecto, claves ocultas. Letrero: SIN INTERNET, SIN CRÉDITOS | "El camino básico corre sin internet. Lee el historial de Git, detecta pruebas faltantes y claves expuestas, y oculta los secretos. Sin cuenta. Sin costo." |
| 0:55-1:15 | Paso a Kiro en la misma terminal. Lázaro hace UNA pregunta, el dueño responde, Lázaro comenta y hace la siguiente | "Pasa a Kiro cuando quieras, y nada se pregunta dos veces. Lázaro conversa como una persona: una pregunta a la vez. ¿Para qué servía? ¿Por qué lo dejaste?" |
| 1:15-1:35 | Salida de Forense con identificadores de evidencia. Resultado del MCP: una rama sin terminar (por ejemplo `feature/pdf-export`, 1 commit adelantada) | "Forense, nuestro detective, lee el historial con una herramienta de solo lectura. Cada afirmación cita evidencia. Incluso el trabajo que nunca terminaste." |
| 1:35-1:55 | Arquitecto escribe `.lazarus/prompts.md`. Lázaro: "¿Quieres un resumen fácil de cada prompt?" Resumen en palabras simples en pantalla | "Arquitecto escribe el plan como una lista de prompts. Lázaro explica cada uno en palabras simples: qué hace, qué archivos toca y cómo sabremos que funcionó. Tú lees. Tú apruebas. Nada cambia sin ti." |
| 1:55-2:15 | El dueño dice que sí. Obrero edita UN archivo aprobado. Se ve la protección de alcance | "Obrero hace un prompt aprobado a la vez, solo dentro de los archivos que permitiste." |
| 2:15-2:30 | Verificador: FAIL antes, PASS después, con la misma prueba. Letreros: LIVE. Pasa la prueba de propiedad | "Otro agente revisa el trabajo. Verificador corre la misma prueba que falló antes. Ahora pasa. El agente que arregla nunca se califica a sí mismo." |
| 2:30-2:42 | Lázaro: "¿Escaneo de nuevo y te resumo lo hecho?" Resumen antes y después. El dibujo feliz: ataúd, carita y pulgar, "¡Lázaro revivió!" | "Después Lázaro escanea otra vez y muestra el antes y el después. El proyecto vive. Y si algo queda pendiente, lo dice con honestidad." |
| 2:42-2:50 | Tabla de `review`: dos proyectos con bloqueo, siguiente acción y estado de la prueba | "Mentores y equipos comparan muchos proyectos revividos en una sola tabla." |
| 2:50-2:58 | Tarjeta final: Levántate Lázaro. Texto: Resurrection, MIT, demo gratis, URL del repo. Carpeta `.kiro`: agentes, hooks, specs, steering | "Levántate Lázaro. Cinco agentes de Kiro, specs, hooks, steering y un servidor MCP. Código abierto con licencia MIT. Prueba hoy la demo sin internet, solo con Node y Git." |

## Tomas por grabar (lista)
- [ ] Repo muerto y prueba fallando (usa `fixtures/gastos-app`: `FAIL ... util.isString is not a function`).
- [ ] `npm run chat` con la animación del ataúd (terminal de al menos 24 filas, o la animación se omite).
- [ ] Elección entre básico y profundo.
- [ ] Paso a Kiro (opción 7 del menú) con la sesión real de Kiro.
- [ ] Lista de prompts, aprobación del dueño, resumen de cada prompt.
- [ ] Edición de Obrero, Verificador antes y después.
- [ ] Nuevo escaneo y dibujo final.
- [ ] Tabla de `review`.
- [ ] Créditos antes y después: [ ] a [ ] (de `docs/KIRO-USAGE.md`).

## Notas de honestidad
- Las pistas básicas salen de reglas simples en el código, no de un modelo. Di "pistas", no "diagnóstico con IA".
- La demo sin internet usa salidas guardadas de Kiro. Muestra el letrero REPLAY ahí.
- Los agentes de Kiro necesitan internet y créditos. Dilo en el texto de Devpost, no en el video.
- Si la corrida real termina con prompts pendientes, graba otra toma o muestra el dibujo "Casi vivo". Nunca digas "vivo" sin una prueba que pase.

## Mapa de la calificación
Impacto, implementación, diseño, innovación y presentación valen 20 % cada uno. El video muestra: un problema real (impacto), cinco agentes con trabajos reales (implementación), un chat amable y un informe claro (diseño), un verificador que nunca es el que edita (innovación), y una historia del repo muerto al repo vivo en menos de 3 minutos (presentación).
