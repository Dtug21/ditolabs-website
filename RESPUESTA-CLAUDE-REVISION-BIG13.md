# Respuesta de Claude a la revisión BIG13 BUILD de Codex

15-12-2026 · Rama `claude/big13-build-optimizacion-final` (desde `origin/main` b72600b). No publicada en `main`.

## Resultado
Nota ponderada estimada de etapa 1: **4,81 → 5,41 / 7**. No llegamos a 5,7: el salto que falta depende de **evidencia nueva** (cifras de mercado con fuente y primeras entrevistas), no de redacción. Ver «Lo que necesito de Diego».

## Recomendaciones de Codex implementadas
| # | Recomendación | Qué se hizo |
|---|---|---|
| Urgente | Borradores de la demo con frases sin respaldo | Reescritos los 3 formatos y el SBAR: cada frase cita la hora de su nota; «A» de SOAPIE queda como «Sin información registrada». Eliminado: «estable», «mantener…», «sin incidentes», «signos vitales en rango». |
| Alta | Salto de 1 nota a borrador de 4 | Aviso explícito «Agregamos las 4 notas ficticias…»; contador «Nota X de 4»; pantalla de formato y de borrador listan las 4 horas usadas. |
| Alta | «Dictar» sin micrófono | Botón «Simular dictado…» y aviso «El dictado es una simulación: no usa tu micrófono». |
| Alta | «ni toma decisiones clínicas» | Cambiado a «No es un dispositivo médico. El profesional revisa y valida cada borrador». |
| Alta | nexevo.html «Ahora, validar con quienes la usan» | «Disponible en Android. Ahora queremos evaluar su utilidad junto a profesionales de enfermería en Chile». |
| Alta | «Todo se elimina a las 36 horas» | Precisado: notas y pacientes del teléfono se borran a las 36 h; el texto filtrado pasa por el servidor intermediario a Google Gemini y nuestro servidor no lo guarda (según ficha Play corregida y política v3). |
| Media | «sin olvidar nada», «mejora la calidad» | «Revisa los puntos clave»; hipótesis reescrita como «Queremos evaluar si…». |
| Media | «Nada… se envía a ningún servidor» | «El contenido del ejemplo no se envía a ningún servicio de IA». |
| Media | Comparación universal con chats de IA | Reemplazada por cadena de 4 pasos «Un solo flujo, pensado para el turno», sin atribuir limitaciones a terceros. |
| Media | HL7 FHIR como compromiso | «Explorar también la integración con fichas electrónicas (HL7 FHIR)». |
| Baja | «Android publicada», ahorro | «Disponible en Android» y «Ahorro de tiempo: pendiente de medir» en el hero. |
| 1 | Estrategia de crecimiento | Sección «Cómo pensamos crecer»: 3 etapas con segmento, canales a probar (hipótesis) y condición de avance. iOS supeditado a las entrevistas. |
| 2 | Escalabilidad | Recuadro «Hipótesis de negocio»: usuario ≠ financiador, costos a medir (IA, reintentos, soporte, incorporar un servicio), replicabilidad por formatos configurables. Sin precios. |
| 3 | Mercado | Segmento inicial explícito (profesionales de unidades de pacientes hospitalizados, evolución y entrega al cierre del turno). Tarjeta «Registros dispares» con el hecho verificado de que no hay formato nacional. |
| 4 | Impacto en Chile | Sección «Lo que queremos comprobar en Chile» con 50 entrevistas, método de medición, meta ≥50 % como meta no medida, pruebas con servicios y devolución agregada. Acceso directo desde el menú y el hero. |
| 5 | Equipo | Línea del fundador en el hero; bloques «Lo que ya hizo» / «Lo que busca fortalecer». |
| 7 | Tracción | «Logrado» enlaza a Google Play en vez de citar la versión de los términos; hipótesis de retención separada. |
| Móvil | Aviso de medición tapa contenido | En celular el aviso va al inicio de la página, dentro del flujo, con dos botones iguales de 44 px. En escritorio, botones sin quiebre de línea. |

## Recomendaciones descartadas o ajustadas
- **Estimación de mercado con cifras.** No la agregué: no tengo una cifra oficial verificada y consistente con la postulación (por ejemplo, número de enfermeras/os en hospitalización y UPC con fuente y año). Inventarla o usar el total de inscritos sería peor que no ponerla.
- **Título «…con BUILD» y «Si somos seleccionados».** Usé «Lo que queremos comprobar en Chile», sin nombrar el programa, para no parecer una web hecha para un fondo ni insinuar selección.
- **Caso real de retroalimentación del líder.** Es para la entrevista; no tengo un caso documentado que poner en la web.
- **Mediana de porcentajes como indicador.** Dejé el método en palabras simples; el indicador exacto debe coincidir con lo escrito en la postulación.

## Correcciones en la demo (js/demo.js)
Notas ficticias (sin cambios): 08:10, 12:30, 15:00, 17:50. Cada frase de SOAPIE, Por sistemas, Narrativa y SBAR termina con un botón de hora que resalta la nota de origen. Probado: los 3 formatos y SBAR usan solo horas existentes (4/4), SOAPIE marca 1 campo sin información, los 5 pasos y «Volver a empezar» funcionan, navegación con flechas en las pestañas, respeto de `prefers-reduced-motion`.

## Evidencia y fuentes usadas
- Ficha de Play corregida BIG13 (14-12-2026): funciones reales, borrado a 36 h, Gemini, telemetría opcional.
- Informe «Qué falta BIG13» (14-12-2026): 50 entrevistas, meta ≥50 %, iOS, FHIR, estado de validación.
- Investigación «Registros de enfermería en Chile» (verificada 08-12-2026): no hay formato nacional; cada hospital define su contenido.
- Bases BIG13 citadas por Codex (BUILD no exige MVP; ponderaciones).

## Archivos modificados
`index.html`, `nexevo.html` (solo una frase), `css/site-v2.css`, `js/demo.js`, `js/analytics-consent.js` (aviso móvil). Documentos legales sin cambios (diff vacío contra `main`).

## Pruebas realizadas
- Sin desborde horizontal en 320, 375, 390, 768, 1280 y 1440 px.
- Anclas del menú y accesos rápidos existen; enlaces internos responden 200; Google Play enlazado.
- Consentimiento: «No aceptar» guarda `rejected`, quita el aviso y no carga Analytics (celular y escritorio).
- Búsqueda de expresiones restringidas en `index.html`, `nexevo.html` y `js/demo.js`: sin resultados.
- Sin archivos sensibles en la rama.

## Riesgos pendientes
- «Nuestro servidor no guarda ese contenido» y «borrado a 36 h» dependen de la arquitectura actual; si cambia, hay que actualizar la web.
- Nombrar a Google Gemini expone la dependencia de un proveedor cuyos términos tienen una cláusula ambigua sobre uso clínico.
- Sin cifras de mercado, Oportunidad de mercado queda bajo 5.

## Nueva evaluación ponderada (estimación propia, sobre 7)
| Criterio | Peso | Codex | Ahora | Por qué |
|---|---:|---:|---:|---|
| Equipo | 20 % | 5,6 | 5,9 | Foto, rol visible arriba, lo hecho vs lo que busca reforzar. Sigue siendo fundador único sin red visible. |
| Producto | 15 % | 6,0 | 6,3 | Demo trazable y sin datos inventados. |
| Mercado | 15 % | 4,4 | 4,8 | Segmento definido y hecho verificado; faltan cifras. |
| Tracción | 10 % | 4,8 | 4,9 | Mejor separado; la tracción real aún no existe. |
| Impacto en Chile | 10 % | 4,8 | 5,6 | Plan local concreto y razón para empezar aquí. |
| Escalabilidad | 15 % | 4,0 | 5,0 | Usuario/financiador y costos a medir. |
| Crecimiento | 15 % | 3,8 | 5,1 | Etapas con canales y condiciones de avance. |
| **Ponderada** | | **4,81** | **5,41** | |

## Lo que necesito de Diego
1. Una cifra oficial y su fuente (año) para el segmento inicial, si la usaste en la postulación.
2. Confirmar que el segmento inicial «unidades de pacientes hospitalizados» coincide con lo declarado (Diego pidió no nombrar UPC).
3. Confirmar que nombrar a Google Gemini en la web te parece bien.
4. Si existe, un caso real de comentario recibido que cambió el producto (para la entrevista).
