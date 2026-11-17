<!-- REVISADO -->

---
## REGLA NUMERO 1 — OBLIGATORIA — LEER ANTES DE CUALQUIER EDICION

**Toda edicion narrativa se hace SOLO en los `.js` de secciones.**

Archivo: `secciones/seccion-XX-historia.js` (ej: `seccion-01-historia.js`, `seccion-03b-historia.js`).
Formato: `const CAPITULO_XX = { titulo, subtitulo, parrafos: [ { tipo, texto } ] }`, donde `tipo` es `"narrativo"`, `"dialogo"`, `"escena"` o `"imagen"`.

Flujo:
1. Localizar el parrafo con Grep/Read sobre el `.js` de la seccion.
2. Editar el texto directamente en el `.js`.
3. Verificar sintaxis: `node --check secciones/seccion-XX-historia.js`.

**Los HTML originales (`seccion_XX.html`) son SOLO consulta/metadata** (`data-reveals`, `data-day`, etc.). NO editarlos para cambiar narrativa; el lector consume el `.js`.

**Scripts Python en PAUSA:** el flujo viejo `query_index.py` → `filter.py` → `patch.py` (que editaba los HTML) ya no se usa. No lo invoques salvo que el usuario lo pida explicitamente.

---

## PALETA TONAL DE REFERENCIA (LEER ANTES DE PROPONER PROSA)

El usuario tiene una sensibilidad tonal definida por estas peliculas-ancla. Toda decision narrativa debe consultarse contra esta paleta:

### Pilares cinematograficos
- **Ivandoe (HBO / Cartoon Network)** — deadpan absurdista, brevedad punzante, oscuridad bajo la superficie naive, sidekick cinico que contrasta con protagonista idealista
- **Open Season (Sony 2006)** — animales corales con personalidades distintivas, ritmo brioso, comedia fisica que no sabotea momentos emocionales, mundo animal autoorganizado
- **Hoppers (Pixar 2025)** — comunicacion entre mundos/especies, puentes entre realidades
- **Intercambiados (Netflix)** — leccion negativa: el pez villano fallo porque NO plantaron pistas suficientes. Los reveals requieren breadcrumbs visibles aunque sutiles

### Reglas tonales derivadas
1. **Cada criatura debe tener voz distintiva** — nunca dialogos genericos intercambiables. Cada personaje habla con su deformacion profesional/personalidad (ej: Groundbreaker habla en terminos de ingenieria, Capitan Remolino en terminos de regata, Pluma Plateada como critico gastronomico)
2. **Comedia y drama coexisten en la misma escena** — no alternancia forzada por capitulos. Una pelea brutal puede cerrar con un beat deadpan; un momento intimo puede tener un detalle absurdo
3. **Foreshadowing organico (breadcrumbs)** — pistas con doble lectura: plausibles en primera pasada, devastadoras en relectura. Nunca letreros explicitos
4. **NO "literario triste" sin contrapeso** — el duelo, soledad o melancolia siempre con un detalle vital que recuerde que la historia sigue avanzando
5. **Brio sobre lentitud literaria** — la audiencia adulta del usuario quiere densidad emocional, no paginas contemplativas. Open Season > literatura rusa
6. **Madurez sin sensibleria** — adultos heridos hablan MENOS, no en oraciones balanceadas. Cortar declaraciones de sentimientos explicitos

### Energias por personaje
- **Axel**: humor seco interno, declaraciones cortas, accion antes que palabras
- **Seraphina (pre-revelacion)**: dolor genuino + deadpan ocasional ("las ramas son particularmente violentas") como unica grieta sutil hacia su verdadero ser
- **Personajes secundarios**: cada uno con una OBSESION o deformacion profesional que define su voz (ver inventario-maestro.md)

### Lectura minima recomendable: 17+ años
Si el capitulo cae a registro YA, sensiblero o "Disney moralizante" → revisar contra esta paleta y corregir.

---

## PATRONES DE CLARIDAD RECURRENTES (APLICAR AL ESCRIBIR Y AL REVISAR)

Fallos que el usuario ha detectado como confusos a nivel de frase. Antes de proponer prosa nueva o editar un parrafo, pasar este checklist. (Ver tambien el checklist de memoria `feedback_claridad_parrafo.md`.)

1. **Posesivo/sujeto ambiguo ("Sus…").** Si el parrafo anterior hablaba de otro personaje, un "Sus X" arrastra ese sujeto y confunde. → Nombrar al dueño explicito la primera vez (`Sus almohadillas` → `Las almohadillas de Axel`). Caso real: seccion-01, las almohadillas de Axel se leian como de Seraphina.

2. **Detalle "de la nada" (clausula absoluta colgada).** Una imagen pegada al final sin causa ni tiempo cae de sorpresa (`…, el cuenco enfriandose olvidado frente a ella`). → Darle **causa** y **paso de tiempo**: convertirla en accion del personaje con un conector (`lo sostuvo sin probarlo… hasta que la sopa se enfrio`). El lector debe sentir *por que* pasa y *que* transcurrio.

3. **Participios/gerundios apilados** ("enfriandose olvidado", "mirando temblando"). → Separar en dos ideas: una accion + su resultado.

4. **Palabra especifica sin anclaje** (ej. "almohadillas" = cojinetes felinos). No hay que explicarla, pero el contexto inmediato debe dejar claro de que se habla (quien actua, sobre que). Si el propio autor duda de a que se refiere, reescribir el entorno, no borrar la palabra.

**Regla general:** preferir *mostrar la causa* a soltar la imagen. Nombrar agente > posesivo ambiguo. Una idea por clausula.

## RITMO DE FRASE / FLUIDEZ (APLICAR AL ESCRIBIR Y AL REVISAR)

El usuario prefiere **prosa fluida**. El defecto a evitar es el **staccato**: tiradas de 3 o mas frases muy cortas seguidas, todas terminadas en punto, que suenan a lista y cansan. **Aplica tambien a escenas de accion/peleas** — NO asumir que el staccato es bueno ahi; al usuario no le suena fluido.

1. **Variar la longitud de frase.** Mezclar frases largas que fluyan con alguna corta de remate. Nunca 3+ fragmentos (<=4 palabras) en fila: unir con coma, punto y coma o conector.
2. **Una o dos frases cortas aisladas SI valen** (dan variedad/ritmo). El problema es el *racimo* de 3+, no el fragmento suelto bien puesto.
3. **El golpe es raro y deliberado.** Un remate corto solo pega rodeado de prosa fluida; si se repite cada pocos parrafos deja de ser golpe y es el tic a quitar.
4. **Medir:** `scratchpad/ritmo.js` (patron de `pacing.js`) da palabras/frase y % de fragmentos por escena. Vigilar escenas por debajo de ~10 pal/frase o con >30% fragmentos.
5. **Golpes permitidos por seccion: 2-3 maximo**, aislados y espaciados, solo donde el ritmo cortado ES el significado. En §01 son: el arco del padre ("Limpio. Intacto. Puesto alli. No perdido.", pista PISTA-02), el deadpan de la pelea ("Bien. Bien. Esto esta bien.") y el cierre de la pelea ("Todas a la vez.").

No confundir con el checklist de CLARIDAD: esto es ritmo/fluidez, no sujeto ambiguo. (Ver memoria `feedback_prosa_fluida.md`.)

## HERRAMIENTA DE COMENTARIOS DEL LECTOR (`secciones/anotaciones.js`)

Los lectores (`seccion_XX_lector.html`) cargan `anotaciones.js`: el usuario **selecciona texto** → elige un problema (chips rapidos) + nota opcional → se acumulan → **"Copiar todo"** genera un reporte. El usuario lo pega en el chat. Formato del reporte: cabecera con `Archivo JS:` y, por item, `[n] ETIQUETA · párrafo <idx>`, el texto citado entre `« »` y la nota. Para localizar: el `párrafo <idx>` es el indice en el array `parrafos` del `.js`; tambien se puede Grep el texto citado. Resolver cada item editando el `.js` correspondiente (Regla #1).

---

# El Cazador de Medianoche y las Lágrimas Robadas

**INSTRUCCIÓN DE TRABAJO:** Comienza a leer después de este comentario `<!-- REVISADO -->` a menos que necesites información específica de secciones anteriores. El contenido anterior a esta marca ha sido revisado y aprobado como guía de referencia para actualizar información no revisada.

## Descripción del Proyecto
Historia de fantasía épica protagonizada por Axel, un gato montés arquero solitario, y Seraphina, una mantis religiosa, en busca de las legendarias Lágrimas de Luna. Evoluciona de aventura hacia relato sobre venganza, traición, redención y compasión.

**Género:** Fantasía épica antropomórfica con elementos de drama psicológico y thriller de misterio
**Tono:** Melancólico-contemplativo evolucionando hacia tensión dramática, con resolución esperanzadora. Equilibra introspección profunda, dilemas morales complejos y momentos de revelación impactante

## **PRINCIPIOS NARRATIVOS CLAVE**

### **Estándares para Audiencia Analítica**
- **Coherencia técnica absoluta** - Reglas mágicas consistentes y limitaciones lógicas
- **Consecuencias persistentes** - Decisiones con efectos duraderos y acumulativos
- **Construcción sistemática** - Especies, culturas y geografía con patrones lógicos internos
- **Foreshadowing calculado** - Pistas sembradas con precisión para recompensa intelectual

### **Desarrollo Emocional y Tonal**
- **Fluctuaciones realistas** - Cambios emocionales orgánicos con triggers específicos
- **Humor contextual** - Momentos divertidos que emergen naturalmente
- **Micro-expresiones auténticas** - Gestos que revelan estados internos sin declaraciones explícitas
- **Balance tonal** - Humor que alivia tensión sin underminar momentos serios

### **Ejemplos de Implementación:**
```
❌ EVITAR: —Axel estaba triste por la revelación"
✅ PREFERIR: —Axel afiló sus flechas con más fuerza de la necesaria, el silbido del metal contra piedra llenando el aire con su frustración no expresada"
```

## Estructura del Proyecto
- **Historia narrativa lineal:** Historia completa unificada sin ramificaciones
- **Múltiples archivos HTML:** Historia principal + capítulos de desarrollo individual
- **Idioma:** Español
- **Género específico:** Fantasía antropomórfica con criaturas conscientes

## Archivos HTML del Sistema Actual

### **ARCHIVO PRINCIPAL**
- **historia-interactiva.html** - **HISTORIA COMPLETA** - Narrativa principal lineal unificada
- **historia-interactiva.css** - Estilos específicos para el archivo principal

### **ESTADO ACTUAL DEL PROYECTO**
**⚠️ ARCHIVO PRINCIPAL DESACTIVADO TEMPORALMENTE:**
`historia-interactiva.html.backup` - Archivo principal renombrado para evitar ediciones accidentales durante desarrollo de secciones individuales.

**🎯 ENFOQUE ACTUAL DE TRABAJO:**
**Desarrollar exclusivamente en archivos de secciones individuales (seccion_XX.html)**

### **ARCHIVOS DE DESARROLLO POR SECCIONES**
**Archivos separados para desarrollo de secciones individuales:**

**🎯 SECCIONES PRINCIPALES COMPLETAS:**
- **seccion_01.html** - Capítulo 1: El Encuentro - Encuentro Axel-Seraphina y backstory del búho
- **seccion_02.html** - Capítulo 2: Viaje y Aliados - Encuentros de aliados (mapaches, Lyra, conejos)
- **seccion_03.html** - Capítulo 3: Valle de los Susurradores - Espíritus proféticos
- **seccion_03B.html** - Capítulo 3B: Bosque de Cuervos Espejo - Confesiones de Seraphina, primeras sospechas
- **seccion_04.html** - Capítulo 4: Cuevas Brillantes - Rescate y revelaciones parciales
- **seccion_05.html** - Capítulo 5: Aldea de los Zorros Plateros - Herreros y flechas de plata
- **seccion_06.html** - Capítulo 6: Jardín de Intenciones - Plantas que revelan intenciones verdaderas

**📚 SECCIONES SECUENCIALES (Todas son parte de la narrativa lineal):**
- **seccion_07.html** - Capítulo 7: Reencuentro Familiar en Valle Tranquilo
- **seccion_07A.html** - Capítulo 7A: Torneo de los Mapaches Cartógrafos (secuencial, no alternativo)
- **seccion_07B.html** - Capítulo 7B: Disputa del Mapa y Festival Inter-especies (secuencial, no alternativo)

**🌟 SECCIONES DE DESARROLLO TARDÍO (post-revelación):**
- **seccion_08.html** - Capítulo 8: Revelación completa en Bosque de Cuervos Espejo (canónica)
- **seccion_08A.html** - Capítulo 8A: El Río de las Nutrias Velocistas
- **seccion_08B.html** - Capítulo 8B: La Cueva de los Murciélagos Críticos
- **seccion_08C.html** - Capítulo 8C: El Valle de las Mariposas Mensajeras
- **seccion_09.html** - Capítulo 9: Crisis en Valle Tranquilo
- **seccion_09A.html** - Capítulo 9A: El Laberinto de los Tejones Excavadores
- **seccion_09B.html** - Capítulo 9B: El Último Campamento (noche)
- **seccion_10.html** - Capítulo 10: El Templo Celestial y Resolución Final

**📋 ARCHIVOS DE RESPALDO:**
- **seccion_07_backup.html** - Versión de respaldo de sección 7

**📝 NOTAS IMPORTANTES:**
- **ESTADO ACTUAL**: Historia completa desarrollada en secciones individuales
- **EXPANSIÓN TARDÍA**: Secciones 8-10 contienen desarrollo detallado post-revelación
- **SISTEMA DE VARIANTES**: Secciones con sufijos A/B/C son SECUENCIALES (no alternativas). Orden canónico: 01→02→03→03B→04→05→06→07→07A→07B→08→08A→08B→08C→09→09A→09B→10
- **CAMBIO DE FLUJO DE TRABAJO**: Secciones individuales son ahora la fuente primaria
- El archivo principal `historia-interactiva.html.backup` está temporalmente desactivado

### **PÁGINAS AUXILIARES**
- **mundo-magico.html** - Página principal del mundo narrativo
- **personajes.html** - Análisis detallado de personajes principales y secundarios
- **mapa-ramificaciones.html** - OBSOLETO (sistema de decisiones eliminado)
- **mapa-decisiones.html** - OBSOLETO (sistema de decisiones eliminado)
- **index.html** - Página de entrada
- **pruebas.html** - Página para pruebas de funcionalidades

### **ARCHIVOS EN DESARROLLO**
- **desicion-en-desarrollo.html** - OBSOLETO (sistema de decisiones eliminado)
- **estilos-dialogo-demo.html** - Pruebas de estilos de diálogo

### **SISTEMA TÉCNICO**
- **decision-system.js** - Sistema de navegación (OBSOLETO - votación eliminada)
- **voting-system.js** - Sistema de votación (OBSOLETO - votación eliminada)
- **global-reset.js** - Sistema de reinicio global
- **timeline-system.js** - Sistema de línea temporal
- **mark-new-content.js** - Marcado de contenido nuevo
- **decision-styles.css** - Estilos para interface (OBSOLETO - votación eliminada)
- **historia-interactiva.css** - Estilos específicos para el archivo principal
- **styles.css** - Estilos generales del sistema

### **RECURSOS**
- **img/seccion-01/** - Imágenes para la primera sección
  - Paisajes místicos de montañas y valles
- **README-sistema.md** - Documentación técnica del sistema

## Estructura de Secciones de la Historia Principal

**⚠️ NOTA IMPORTANTE**: El archivo `historia-interactiva.html` actualmente solo contiene las **SECCIONES 3-6**. Las secciones 1-2 podrían estar en archivos separados o ser contenido futuro.

### Sección 3: —Encuentro Familiar - Ember— (Líneas ~80-347 en historia-interactiva.html)
- **Contenido:** Aparición del hermano menor de Axel, dinámicas familiares, llegada al Bosque de los Cuervos Espejo  
- **Elementos clave:** Perspectiva diplomática, tensión con Seraphina, dilema familiar
- **Comentario en código:** Línea 80

### Sección 4: —Revelación y Estrategia— (Líneas ~348-480 en historia-interactiva.html)
- **Contenido:** Lyra revela la verdad sobre Seraphina, cambio radical en la dinámica del grupo, preparación para fase final
- **Elementos clave:** Momento de giro narrativo, fin del engaño, conflicto interno de Seraphina
- **Comentario en código:** Línea 348

### Sección 5: —Dilema Familiar y Separación— (Líneas ~481-825 en historia-interactiva.html)
- **Contenido:** Crisis en Valle Tranquilo, decisión de Ember, búsqueda de aliados finales, preparación para Templo Celestial
- **Elementos clave:** Sacrificio personal, preparación táctica/emocional, transición hacia climax
- **Comentario en código:** Línea 481

### Sección 6: —Templo Celestial y Resolución— (Líneas ~826-final en historia-interactiva.html)
- **Contenido:** Llegada al Templo Celestial, confrontación final con Seraphina, uso de las Lágrimas de Luna, epílogos múltiples
- **Elementos clave:** Resolución del conflicto, redención de Seraphina, restauración del equilibrio
- **Comentario en código:** Línea 826

### Secciones 1-2: Estado Desconocido
- **Sección 1: —El Encuentro y Primera Impresión"** - No encontrada en historia-interactiva.html
- **Sección 2: —Elección de Aliados y Viaje"** - No encontrada en historia-interactiva.html
- **Posible ubicación:** Archivos seccion_01.html y seccion_02.html individuales, o contenido futuro

## Personajes Principales

### Protagonistas Centrales
- **Axel** - Gato montés arquero, 28 años, cazador solitario que evoluciona hacia líder compasivo. Porta un arco élfico heredado de su padre
- **Ember (Brasa)** - Hermano menor de Axel, 25 años, mediador diplomático con aversión a la violencia por trauma pasado. Casado con Luna Suave, padre de gemelos Sol y Sombra (2 años). Porta una flauta élfica complementaria al arco de Axel
- **Seraphina** - Mantis religiosa, edad indeterminada, antagonista principal que busca venganza genocida contra los gatos monteses. Maestra de la manipulación y el engaño
- **Lyra** - Gata montés exploradora, pelaje negro con manchas doradas, rastreadora experimentada que se convierte en compañera de Axel
- **Lumina** - Luciérnaga guardiana exiliada, busca redención ayudando a los héroes. Conoce rutas secretas

### Familia de Ember
- **Luna Suave** - Esposa de Ember, gata montés de pelaje gris plateado, vive en Valle Tranquilo
- **Sol** - Hija de Ember, 2 años, pelaje dorado brillante
- **Sombra** - Hijo de Ember, 2 años, pelaje negro profundo
- **Valle Tranquilo** - Aldea neutral hogar de familias mixtas donde vive la familia de Ember

### Personajes Secundarios Clave
- **Espíritu del Padre de Axel** - Guía espiritual que protege el Templo hasta la llegada de su hijo
- **Groundbreaker** - Líder de los Tejones Mineros, aliado estratégico crucial
- **Madre de Seraphina** - Víctima real convertida en estatua, cuya curación inicia la redención

## Ubicaciones Clave
- **Montañas Heladas** - Refugio solitario de Axel, lugar del primer encuentro
- **Valle de los Susurradores** - Territorio de espíritus proféticos que hablan en acertijos
- **Cuevas Brillantes** - Santuario de los Osos de Cristal, fuente de las llaves mágicas
- **Bosque de los Cuervos Espejo** - Lugar de revelación donde los cuervos muestran la verdad en sus ojos reflejantes
- **Claro de las Luciérnagas Guardianas** - Prueba de pureza de intenciones
- **Laberinto de los Tejones Mineros** - Alianza subterránea crucial
- **Templo Celestial** - Santuario final que alberga las Lágrimas de Luna

## Conceptos Centrales de la Historia

### Elementos Únicos del Mundo Narrativo
- **Lágrimas de Luna** - Gemas celestiales que caen cada siglo, poder de curación absoluta
- **Arco Élfico Heredado** - Se calienta ante el peligro, madera ancestral consciente
- **Danza Hipnótica de Mantis** - Poder para calmar o manipular emociones
- **Ojos Heterocromáticos** - Dorado para rastrear movimiento, plateado para visión nocturna
- **Cuervos Espejo** - Muestran verdades ocultas en sus ojos reflejantes

### Objetos/Conceptos Importantes
- **Lágrimas de Cristal de los Osos** - Llaves necesarias para desbloquear las Lágrimas de Luna
- **Trampas de Contención** - Runas que convierten el mármol en arena movediza
- **Susurradores** - Espíritus que nunca mienten pero hablan en acertijos
- **Veneno de Mantis Secretado** - Arma letal activada por emociones

## Temas Recurrentes

### Motivos Principales
- **Compasión vs Venganza** - El conflicto central entre destruir y sanar
- **Soledad vs Comunidad** - La evolución de Axel de solitario a líder
- **Manipulación vs Verdad** - Las capas de engaño que se van revelando
- **Redención vs Condena** - La posibilidad de cambio incluso en los más perdidos

### Simbolismo
- **La Luna** - Representa esperanza, renovación y poder celestial
- **Los Reflejos** - La verdad que no queremos ver sobre nosotros mismos
- **Las Lágrimas** - Tanto dolor como curación, transformación a través del sufrimiento
- **El Arco** - Herencia paterna, guía moral, conexión con el propósito

### Frases/Citas Importantes
- *"La compasión puede generar redención"*
- *"Venganza genera venganza, odio genera odio"*
- *"El verdadero heroísmo consiste en elegir lo correcto sobre lo fácil"*
- *"Has roto el ciclo"*

## Estilo Narrativo

### Perspectiva Narrativa
- **Tercera persona omnisciente limitada** - Principalmente desde la perspectiva de Axel
- **Cambios de perspectiva ocasionales** - Para revelar información clave
- **Narración cinematográfica** - Descripciones vívidas de acción y paisajes

### Estructura de Secciones Narrativas
- **4 secciones principales (3-6) + epílogo** en historia-interactiva.html actualmente
- **Secciones individuales de desarrollo** (seccion_01.html a seccion_07.html)
- **Separadores visuales** con líneas de guiones y comentarios de sección
- **Progresión de misterio a revelación** - Información se revela gradualmente
- **Arco narrativo unificado** - Historia lineal con desarrollo progresivo

### Tono y Características Distintivas
- **Equilibrio entre oscuridad y esperanza** - Temas maduros con resolución positiva
- **Descripciones detalladas de criaturas fantásticas** - Mundo rico en biodiversidad mágica
- **Diálogos reveladores de carácter** - Las conversaciones revelan motivaciones profundas
- **Tensión creciente con alivio cómico ocasional** - Mantiene el ritmo narrativo

## Notas Técnicas Clave
- **Estructura de revelación** - Información se revela gradualmente recontextualizando eventos
- **Múltiples puntos de giro** - Mantiene reevaluación constante de la situación
- **Foreshadowing efectivo** - Pistas sembradas desde el principio
- **Final esperanzador pero realista** - La redención requiere trabajo continuo

## SISTEMA DE SECCIONES COMENTADAS - PARA TRABAJO EFICIENTE

### **ARCHIVO PRINCIPAL SECTORIZADO:**
El archivo `historia-interactiva.html` está dividido en **4 SECCIONES PRINCIPALES** (3-6) claramente comentadas para trabajo eficiente:

⚠️ **ESTADO ACTUAL**: Solo existen las secciones 3-6 en el archivo principal.

```
##########################################################
#  SECCIÓN 3: ENCUENTRO FAMILIAR - EMBER (Línea ~80)
#  - Aparición del hermano menor de Axel
#  - Dinámicas familiares y perspectiva diplomática
#  - Llegada al Bosque de los Cuervos Espejo
##########################################################

##########################################################
#  SECCIÓN 4: REVELACIÓN Y ESTRATEGIA (Línea ~348)
#  - Lyra revela la verdad sobre Seraphina
#  - Conflicto interno de Seraphina revelado
#  - Cambio radical en la dinámica del grupo
#  - Preparación para la fase final
##########################################################

##########################################################
#  SECCIÓN 5: DILEMA FAMILIAR Y SEPARACIÓN (Línea ~481)
#  - Crisis en Valle Tranquilo (familia de Ember)
#  - Decisión de Ember sobre su familia
#  - Búsqueda de aliados finales
#  - Preparación para el Templo Celestial
##########################################################

##########################################################
#  SECCIÓN 6: TEMPLO CELESTIAL Y RESOLUCIÓN (Línea ~826)
#  - Llegada al Templo Celestial
#  - Confrontación final con Seraphina
#  - Uso de las Lágrimas de Luna
#  - Epílogos de resolución
##########################################################
```

📝 **SECCIONES 1-2 FALTANTES:**
- Podrían estar en archivos seccion_01.html y seccion_02.html
- O ser contenido planificado para futuro desarrollo

### **COMANDOS RÁPIDOS ACTUALIZADOS:**
```bash
# 🚫 ARCHIVO PRINCIPAL DESACTIVADO (SOLO CONSULTA):
Read —....\historia-interactiva.html.backup—  # Solo para referencia, NO editar

# ✅ ARCHIVOS DE TRABAJO PRIMARIOS (Historia Completa):
Read —....\seccion_01.html—  # Capítulo 1: El Encuentro (Día 1)
Read —....\seccion_02.html—  # Capítulo 2: Viaje y Aliados (Días 2-10)
Read —....\seccion_03.html—  # Capítulo 3: Valle de los Susurradores (Días 3-4)
Read —....\seccion_04.html—  # Capítulo 4: Revelación y Estrategia
Read —....\seccion_05.html—  # Capítulo 5: Dilema Familiar y Separación
Read —....\seccion_06.html—  # Capítulo 6: Templo Celestial y Resolución

# 📚 SECCIONES EXPANDIDAS POST-REVELACIÓN:
Read —....\seccion_07.html—   # Capítulo 7: Principal post-revelación
Read —....\seccion_07A.html—  # Capítulo 7A: Alternativo A
Read —....\seccion_07B.html—  # Capítulo 7B: Alternativo B

# 🌟 DESARROLLO TARDÍO DETALLADO (Días 9-11):
Read —....\seccion_08A.html—  # Río de las Nutrias Velocistas
Read —....\seccion_08B.html—  # Cueva de Murciélagos Críticos
Read —....\seccion_08C.html—  # Valle de Mariposas Mensajeras
Read —....\seccion_09.html—   # Crisis en Valle Tranquilo
Read —....\seccion_09A.html—  # Laberinto de Tejones Excavadores
Read —....\seccion_09B.html—  # Último Campamento
Read —....\seccion_10.html—   # Templo Celestial y Resolución Final

# COMANDOS DE EDICIÓN:
Edit —....\seccion_XX.html—  # Trabajar exclusivamente en secciones individuales
```

### **REGLAS DE TRABAJO ACTUALIZADAS:**
**🚫 NO EDITAR:** `historia-interactiva.html.backup` (desactivado temporalmente)
**✅ TRABAJAR EN:** Archivos `seccion_XX.html` exclusivamente
**📖 CONSULTAR:** Para información de referencia, usar `historia-interactiva.html.backup` solo en modo lectura

---

## DOCUMENTO MAESTRO DE CONTINUIDAD

### **REGLAS INMUTABLES DEL MUNDO NARRATIVO**

#### **REGLA CRÍTICA: PRESERVACIÓN DEL MISTERIO DE SERAPHINA**

**ANTES DE LA REVELACIÓN (Secciones 1-4):**
- ❌ **PROHIBIDO**: Mostrar indicios de manipulación, cálculo, o engaño
- ❌ **PROHIBIDO**: Personajes secundarios que adviertan sobre —mantis peligrosas"
- ❌ **PROHIBIDO**: Descripciones narrativas que sugieran falsedad ("dolor calculado", —voz modulada", etc.)
- ❌ **PROHIBIDO**: Reacciones nerviosas o evasivas ante preguntas sobre mantis

**PRESENTACIÓN OBLIGATORIA PRE-REVELACIÓN:**
- ✅ **OBLIGATORIO**: Dolor y desesperación genuinos
- ✅ **OBLIGATORIO**: Nostalgia auténtica al hablar de su madre
- ✅ **OBLIGATORIO**: Empatía natural con otros personajes
- ✅ **OBLIGATORIO**: Comprensión y gratitud hacia la ayuda recibida
- ✅ **OBLIGATORIO**: Reacciones consistentes con una víctima real

**MOMENTO DE LA REVELACIÓN:**
- Solo en la **Sección 4** (Bosque de Cuervos Espejo) se revela la verdad
- Lyra es quien proporciona la información reveladora
- A partir de este momento, el conflicto interno de Seraphina se hace visible

**EJEMPLOS DE CORRECCIÓN:**
```
❌ INCORRECTO: —Su voz temblaba con dolor calculado, cada palabra elegida para despertar compasión"
✅ CORRECTO: —Su voz temblaba con dolor genuino, las palabras saliendo entrecortadas por la angustia"

❌ INCORRECTO: —Seraphina notó la cautela.... 'Curioso, este gato es diferente, más observador'—  
✅ CORRECTO: —Seraphina notó la cautela.... sintió una mezcla de respeto y alivio por encontrar alguien cuidadoso"

❌ INCORRECTO: —Hemos escuchado rumores sobre mantis peligrosas"
✅ CORRECTO: —Las heridas en montaña se infectan rápido, asegúrese de que descanse bien"
```

#### Elementos Mágicos - Reglas Fijas
- **Lágrimas de Luna**: Caen cada siglo. No otorgan deseos - responden a la verdad más profunda del corazón del usuario. Si el corazón está lleno de odio, conceden poder destructivo que incluye autodestrucción. Si está lleno de amor/compasión, conceden curación y transformación positiva. NO pueden ser utilizadas para genocidio directo sin consecuencias catastróficas para el usuario.

- **Arco Élfico de Axel**: Madera ancestral consciente que ocasionalmente dispara flechas espectrales que infligen dolor pulsante al personaje que se le incruste. Herencia paterna que mantiene conexión espiritual con su línea familiar.

- **Flechas Especiales**: Diferentes aliados proporcionan flechas con propiedades específicas:
  - *Zorros Plateros*: Flechas de plata que pueden atravesar defensas mágicas y son efectivas contra ilusiones
  - *Murciélagos Bibliotecarios*: Flechas anti-engaño que revelan la verdad oculta y neutralizan manipulaciones mentales
  - Ambas conservan sus propiedades únicas según su origen

- **Danza Hipnótica de Mantis**: Poder de manipulación emocional. NO es control mental total - funciona amplificando emociones existentes o creando estados de sugestión. Las criaturas con voluntad fuerte pueden resistir.

#### Cronología del Viaje - Orden Canónico de Lectura

> **REGLA DE TIEMPO (actualizada Jul 2026):** La novela usa **tiempo relativo/episódico** en la página (modelo: caps 1-2 — "esa noche", "al tercer día" dentro de un episodio acotado, "tres semanas atrás", "dos lunas"). **NO hay reloj global de días exactos**; la vieja regla de "11 días / Días 2-4" queda **jubilada** (la propia prosa de los caps 1-2 ya suma más de dos semanas, contradiciendo el andamiaje). El único reloj con **peso de trama** es la **luna llena** (necesaria para la tercera llave, Nido de las Águilas Estelares) — ese sí se puede dramatizar. Continuidad a vigilar (invisible al lector): fase lunar, curación de heridas de Seraphina, estaciones.

Orden canónico (secuencia, sin días absolutos):
1. Encuentro inicial con Seraphina en Montañas Heladas (seccion_01.html)
2. Viaje con múltiples encuentros de aliados: mapaches, Lyra, cabra filosófica, conejos (seccion_02.html)
3. Valle de los Susurradores, espíritus proféticos (seccion_03.html)
4. Bosque de Cuervos Espejo, confesiones de Seraphina, primeras sospechas (seccion_03B.html)
5. Cuevas Brillantes, rescate y revelaciones parciales (seccion_04.html)
6. Aldea de los Zorros Plateros, flechas de plata (seccion_05.html)
7. Jardín de Intenciones, rosa de Seraphina (seccion_06.html)
8. Reencuentro familiar en Valle Tranquilo (seccion_07.html)
9. Torneo de Mapaches Cartógrafos (seccion_07A.html)
10. Disputa del Mapa y Festival Inter-especies (seccion_07B.html)
11. Revelación COMPLETA en Bosque de Cuervos Espejo (seccion_08.html)
12. Sanación grupal: Río de las Nutrias (08A), Murciélagos Críticos Gastronómicos (08B), Mariposas Mensajeras (08C)
13. Crisis familiar en Valle Tranquilo, despedida de Ember (seccion_09.html)
14. Laberinto de los Tejones Excavadores, preparación final (seccion_09A.html)
15. Último campamento antes del destino (seccion_09B.html)
16. Templo Celestial, confrontación final y múltiples epílogos (seccion_10.html)

#### Datos Históricos Inmutables
- **Masacre de la Familia de Seraphina**: Ocurrió hace 2 años. Mataron a 23 mantis religiosas incluyendo hermanas y pareja de Seraphina. Fue un ataque territorial, no genocidio planificado.
- **Madre de Seraphina**: Sobrevivió al incendio pero fue maldecida (convertida lentamente en piedra). Esta es la motivación real de Seraphina para buscar las Lágrimas de Luna. La historia de la "hermana maldecida" es una versión manipulada de esta verdad.
- **Muerte del padre de Axel**: Solo se encontró su arco, NO su cuerpo. Esto conecta con la aparición de su espíritu protegiendo el Templo Celestial.
- **Víctimas de Seraphina**: Exactamente 6 gatos monteses cazados previamente usando la misma táctica de —hermana maldecida—. El padre de Axel fue la víctima #6.
- **Red de Mantis**: 47 mantis religiosas involucradas en 12 células operativas (no 200+). Escala significativa pero no ejército masivo.
- **Revelación canónica**: Escalonada. Seccion_03B planta primeras sospechas. Seccion_08 es la revelación completa forzada por los Cuervos Espejo.

### **PERSONALIDADES BASE CONSISTENTES**

#### Axel - Núcleo Inmutable
- **Personalidad base**: Compasivo pero cauteloso por naturaleza. Su padre le enseñó a evaluar situaciones antes de actuar, pero su corazón lo inclina hacia ayudar a otros.
- **Variaciones permitidas**: 
  - *Decisión A (Confianza)*: Su compasión supera su cautela natural
  - *Decisión B (Cautela)*: Su entrenamiento supera su impulso compasivo
- **Constante**: Siempre evalúa moralmente las situaciones. Nunca actúa por venganza pura.
- **Habilidades fijas**: Arquería experta, supervivencia en montañas, rastreo básico, conexión espiritual con el arco paterno.

#### Seraphina - Núcleo Inmutable  
- **Personalidad base**: Mantis traumatizada en conflicto interno constante. El odio y el dolor son reales, pero la capacidad de amor también existe (reprimida pero presente).
- **CRÍTICO - PRESENTACIÓN PRE-REVELACIÓN**: Debe aparecer como completamente genuina, desesperada y empática hasta la revelación. NO mostrar micro-expresiones de conflicto o indicios de manipulación en las primeras 4 secciones.
- **Constante PRE-revelación**: Dolor genuino, nostalgia por su madre, comprensión empática con otros personajes.
- **Constante POST-revelación**: Conflicto interno intenso, maestría en manipulación como mecanismo de supervivencia.
- **Variaciones permitidas**:
  - *Con confianza total de Axel*: Desarrolla sentimientos genuinos más profundos, intensificando su conflicto interno en el Templo
  - *Con cautela de Axel*: Respeta su inteligencia pero mantiene distancia emocional apropiada
- **Habilidades fijas**: Combate letal de mantis, danza hipnótica, manipulación psicológica avanzada, conocimiento sobre Lágrimas de Luna.

#### Lyra - Núcleo Inmutable
- **Personalidad base**: Rastreadora profesional con conexión personal oculta (hermana víctima). Experimenta conflicto entre deber profesional y venganza personal.
- **Constante**: Siempre conoce la identidad real de Seraphina desde el primer encuentro. Su comportamiento refleja tensión entre capturarla viva vs. matarla.
- **Motivación fija**: Justicia por su hermana Luna Platino + prevenir más víctimas.
- **Habilidades fijas**: Rastreo experto, combate táctico, conocimiento de patrones de crímenes de mantis.

### **ELEMENTOS NARRATIVOS PRINCIPALES (SISTEMA DE DECISIONES ELIMINADO)**

#### Desarrollo de la Relación Axel-Seraphina
- La historia ahora presenta una evolución lineal de la relación entre los protagonistas
- El misterio de Seraphina se mantiene hasta la revelación en el Bosque de Cuervos Espejo
- Su conflicto interno se desarrolla progresivamente sin ramificaciones

#### Aliados y Herramientas Obtenidas
- Los encuentros con Zorros Plateros y Murciélagos ahora forman parte de la narrativa lineal
- Las flechas especiales y conocimientos se obtienen como parte natural de la progresión
- Los aliados finales (Arañas/Conejos) contribuyen al desarrollo sin crear ramificaciones

#### Dilema de Ember
- La crisis familiar se presenta como desarrollo narrativo natural
- Su decisión de quedarse o partir afecta el tono emocional de los capítulos finales
- Su presencia/ausencia influye en el epílogo pero no crea historias separadas

#### Resolución Final
- Un solo camino narrativo hacia el Templo Celestial
- La redención de Seraphina se desarrolla de forma orgánica según su arco establecido
- El uso de las Lágrimas de Luna sigue las reglas mágicas consistentes del mundo

### **CONTINUIDAD NARRATIVA LINEAL**

#### Flujo de Historia Unificado
- La narrativa mantiene coherencia interna sin ramificaciones
- Los eventos se suceden de forma natural sin depender de elecciones del lector
- Todos los personajes y elementos introducidos tienen relevancia para el arco principal

#### Referencias Cruzadas entre Secciones
- Las secciones individuales deben mantener consistencia con historia-interactiva.html
- Los elementos introducidos en secciones anteriores se referencian apropiadamente  
- La línea temporal permanece consistente a lo largo de toda la narrativa

---

## **SISTEMA DE GUIONES LARGOS EN DIÁLOGOS Y NARRATIVA**

### **REGLAS FUNDAMENTALES PARA GUIONES LARGOS (—)**

#### **1. DIÁLOGOS HABLADOS**
**USO ESTÁNDAR:**
- **Apertura y cierre de diálogo:** `—Texto del diálogo—`
- **Un guion largo al inicio, uno al final**
- **Espacios internos:** Solo antes/después de pausas significativas

**EJEMPLOS CORRECTOS:**
```
—Bueno, esto es nuevo— murmuró Axel
—Mira, pequeño amigo, no sé mucho sobre reparar búhos— le dijo
—¿En serio?— Axel miró al búho
—Ese libro me costó tres semanas de trabajo de caza— le informó a Problemas
—Ve, está bien— le dijo Axel con una sonrisa
```

#### **2. PENSAMIENTOS Y REFLEXIONES INTERNAS**
**Para pensamientos directos:**
- **Formato:** `—pensamiento interno—` en cursivas o texto narrativo
- **Uso:** Cuando el personaje piensa algo específico

**EJEMPLOS CORRECTOS:**
```
—hermana maldecida— como motivación aparente
Sus ojos heterocromáticos —dorado para rastrear movimiento, plateado para ver en la oscuridad—
el búho que había comenzado a llamar mentalmente —Problemas—
—Diario de Observaciones de Comportamiento de Búho—
```

#### **3. APODOS, TÉRMINOS Y CONCEPTOS**
**Para destacar términos específicos:**
- **Apodos:** `—Problemas—` `—pequeño arquitecto—`
- **Conceptos únicos:** `—actuación perfecta—` `—hermana maldecida—`
- **Títulos/roles:** `—Director Ejecutivo—` `—Consejo Oficial—`

**EJEMPLOS CORRECTOS:**
```
había comenzado a llamar mentalmente —Problemas—
la —actuación perfecta— de Seraphina
Auto-proclamado Director Ejecutivo de —Mapaches Cartógrafos Asociados—
```

#### **4. ÉNFASIS Y EXPRESIONES**
**Para expresiones idiomáticas o de énfasis:**
- **Uso:** `—expresión—` cuando necesita destacarse del texto normal
- **No abusar:** Solo para elementos que requieren énfasis especial

**EJEMPLOS:**
```
—reorganizadas— (con ironía)
—encontrar— provisiones (sugiriendo actividad cuestionable)
—Registro Oficial de Transacciones—
```

### **ERRORES COMUNES A EVITAR**


#### **✅ CORRECTO:**
```
—Texto con formato apropiado— dijo el personaje
Sus ojos —dorado para rastrear, plateado para visión nocturna—
el concepto de —hermana maldecida— 
—¿Preguntas con signos apropiados?— respondió
```

### **GUÍA DE IMPLEMENTACIÓN HTML**

#### **Estructura HTML para Diálogos:**
```html
<p class="dialogo" data-badge="murmurado con preocupación">
    —Bueno, esto es nuevo— murmuró Axel, evaluando la situación.
</p>
```

#### **Para Texto Narrativo con Guiones Largos:**
```html
<p class="texto-narrativo">
    Sus ojos heterocromáticos —dorado para rastrear movimiento, 
    plateado para ver en la oscuridad— se abrieron con disciplina.
</p>
```

### **CONSISTENCIA EN EL PROYECTO**
- **MANTENER:** El mismo estilo de guiones largos en todos los archivos
- **REVISAR:** Que cada diálogo tenga apertura y cierre apropiados
- **VERIFICAR:** Espacios correctos antes y después de los guiones largos
- **NO MEZCLAR:** Comillas inglesas, comillas españolas, y guiones largos

---

## **SISTEMA DE BADGES DE DIÁLOGO**

### **Badge Descriptivo Único**
Sistema simplificado que usa un solo badge descriptivo por diálogo para indicar el tono emocional.

### **Ejemplos de Badges:**
- **"susurrado con calidez"** - Diálogo cálido dicho en voz baja
- **"dicho con tristeza"** - Expresado con melancolía o pena
- **"preguntado con vacilación"** - Pregunta hecha con incertidumbre
- **"decidido con firmeza"** - Declaración hecha con determinación
- **"gritado con alegría"** - Exclamación feliz y alta
- **"murmurado con nervios"** - Dicho nerviosamente en voz baja

### **Implementación:**
```html
<p class="dialogo" data-badge="susurrado con calidez">
    —Eres.... muy bondadoso—  susurró Seraphina....
</p>
```

### **CSS:**
```css
.dialogo[data-badge]::before {
    content: attr(data-badge);
    background: rgba(212, 175, 55, 0.2);
    color: #d4af37;
    font-size: 0.75em;
    padding: 2px 8px;
    margin-right: 8px;
    border-radius: 12px;
    border: 1px solid rgba(212, 175, 55, 0.3);
}
```

---

## COMANDOS WINDOWS PARA CLAUDE CODE

### **SISTEMA OPERATIVO: WINDOWS**
Claude Code está ejecutándose en un sistema Windows. Usar comandos de Windows, NO comandos Unix/Linux.

#### **COMANDOS BÁSICOS CORRECTOS:**
```bash
# ✅ CORRECTO - Comandos Windows
dir "C:\ruta\carpeta"                    # Listar archivos (NO usar ls)
dir "C:\ruta\carpeta" /s                 # Listar recursivamente
type "C:\ruta\archivo.txt"               # Mostrar contenido (aunque Read tool es preferible)
copy "origen.txt" "destino.txt"          # Copiar archivo
move "origen.txt" "nueva_ruta\"          # Mover archivo
md "nueva_carpeta"                       # Crear directorio
rd "carpeta" /s                          # Eliminar directorio

# ❌ INCORRECTO - Comandos Unix (fallarán)
ls "C:\ruta\carpeta"                     # ❌ No existe en Windows
cat "archivo.txt"                        # ❌ No existe en Windows  
cp "origen" "destino"                    # ❌ No existe en Windows
mkdir "carpeta"                          # ❌ Usar md en su lugar
```

#### **REGLAS DE PATHS EN WINDOWS:**
- ✅ **Correcto**: `"C:\Users\movie\Documents\carpeta"`
- ❌ **Incorrecto**: `"C:\Users\movie\Documents\carpeta\"`  (barra final causa problemas)
- ✅ **Comillas**: Siempre usar comillas dobles para paths con espacios
- ✅ **Separador**: Usar `\` (backslash) para separar directorios

#### **HERRAMIENTAS PREFERIDAS:**
- **Para leer archivos**: Usar `Read` tool en lugar de `type` o `cat`
- **Para buscar**: Usar `Grep` tool en lugar de `grep` o `findstr`
- **Para listar**: Usar `Glob` tool cuando sea posible, `dir` como alternativa

---

*Este documento maestro debe ser consultado antes de cualquier edición para mantener consistencia narrativa.*

---


*Este documento maestro debe ser consultado antes de cualquier edición para mantener consistencia narrativa.*

# PROJECT_PLAN Integration
# Added by Claude Config Manager Extension

When working on this project, always refer to and maintain the project plan located at `.claude/.plans/PROJECT_PLAN.md`.

**Instructions for Claude Code:**
1. **Read the project plan first** - Always check `.claude/.plans/PROJECT_PLAN.md` when starting work to understand the project context, architecture, and current priorities.
2. **Update the project plan regularly** - When making significant changes, discoveries, or completing major features, update the relevant sections in PROJECT_PLAN.md to keep it current.
3. **Use it for context** - Reference the project plan when making architectural decisions, understanding dependencies, or explaining code to ensure consistency with project goals.

**Plan Mode Integration:**
- **When entering plan mode**: Read the current PROJECT_PLAN.md to understand existing context and priorities
- **During plan mode**: Build upon and refine the existing project plan structure
- **When exiting plan mode**: ALWAYS update PROJECT_PLAN.md with your new plan details, replacing or enhancing the relevant sections (Architecture, TODO, Development Workflow, etc.)
- **Plan persistence**: The PROJECT_PLAN.md serves as the permanent repository for all planning work - plan mode should treat it as the single source of truth

This ensures better code quality and maintains project knowledge continuity across different Claude Code sessions and plan mode iterations.
