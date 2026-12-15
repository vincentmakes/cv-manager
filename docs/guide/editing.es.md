# Edición de contenido

## Perfil / Encabezado

Haga clic en el **ícono de edición** en la sección del encabezado. Puede configurar:

- **Nombre** e **Iniciales** (se muestran en el círculo del avatar si no se ha subido una foto)
- **Título** (su cargo o puesto principal)
- **Subtítulo** (contexto adicional, por ejemplo, departamento o especialización)
- **Biografía** (resumen profesional — se preservan los saltos de línea)
- **Ubicación**
- **Correo electrónico**, **Teléfono**, **LinkedIn** (se muestran como insignias de contacto)
- **Idiomas** (idiomas hablados, por ejemplo, "Inglés, Francés, Alemán" — se muestra como una insignia con un ícono de globo)

## Texto en negrita

En cualquier campo de texto largo — **Biografía**, **Resumen** y **Puntos destacados** de la experiencia, **Descripción** de estudios, **Descripción** de proyectos y descripciones de secciones personalizadas — puede resaltar palabras encerrándolas entre dos asteriscos.

- Escriba `**tiempo real**` → se muestra como **tiempo real**
- Funciona en la misma línea; un `**` sin su `**` de cierre se deja como texto literal
- Se renderiza en la vista previa del admin, en el sitio público y en la exportación PDF ATS (como negrita real, no como asteriscos)
- La exportación **ATS en texto plano** y las meta-descripciones SEO eliminan los asteriscos para que no aparezcan en fragmentos de búsqueda o analizadores ATS

!!! tip
    Use la negrita con moderación — una o dos frases resaltadas por viñeta dirigen la atención a lo importante. Poner demasiado en negrita diluye la señal.

## Foto de perfil

En el diálogo de edición del perfil, puede subir una foto de perfil (JPEG, PNG o WebP). La imagen reemplaza el círculo de iniciales. Para eliminarla, utilice la opción de eliminar en el mismo diálogo.

## Insignia "Open to Work"

Muestre una insignia verde "Open to Work" en su CV público para señalar su disponibilidad a los reclutadores:

1. Haga clic en el **ícono de edición** en el encabezado para abrir el editor de perfil
2. Encuentre el interruptor **Open to Work**
3. Actívelo y guarde

La insignia aparece como una superposición circular sobre su foto de perfil (o junto a su avatar si no hay foto). Es visible en el sitio público pero **se oculta en la exportación de impresión/PDF**.

## Experiencia laboral

Cada entrada de experiencia incluye:

- **Cargo** y **Nombre de la empresa**
- **Fecha de inicio** y **Fecha de fin** (deje la fecha de fin vacía para puestos actuales — se muestra "Present")
- **Ubicación** y **Código de país** (código de 2 letras como `us`, `ch`, `fr` — se usa para los íconos de bandera en la línea de tiempo)
- **Logros destacados** — viñetas que describen sus logros (uno por línea)

## Logotipos de empresas

Cada entrada de experiencia puede tener un **logotipo de empresa**. Los logotipos aparecen en la línea de tiempo como imágenes en lugar de nombres de empresa en texto plano.

### Subir un logotipo

1. Edite una entrada de experiencia
2. En la sección **Company Logo**, haga clic en **Choose image** para subir un archivo (JPEG, PNG o WebP, máximo 5MB)
3. Una imagen cuadrada pequeña funciona mejor

### Reutilizar logotipos

Haga clic en **Use existing** para abrir la cuadrícula del selector de logotipos, que muestra todos los logotipos subidos previamente. Haga clic en uno para reutilizarlo — esto evita subir el mismo logotipo varias veces.

### Autocompletado

Cuando escribe un nombre de empresa que ya tiene un logotipo (de una experiencia actual o guardada), el logotipo se completa automáticamente. Esto funciona entre conjuntos de datos.

### Propagación global

Cuando se establece un logotipo, aparece un interruptor: **"Sync logo across all [Company] experiences"**. Cuando está activado:

- El logotipo se aplica a **todas** las experiencias con el mismo nombre de empresa — incluyendo las de conjuntos de datos guardados
- Las experiencias futuras de la misma empresa heredarán automáticamente el logotipo
- Desactivarlo **no** elimina los logotipos ya aplicados — solo detiene la propagación automática futura

### Eliminar un logotipo

Haga clic en el botón **Remove** en la sección del logotipo para desvincular un logotipo de una experiencia. El archivo se conserva en disco para su reutilización. Para eliminar permanentemente un archivo de logotipo no utilizado, abra el selector de logotipos y haga clic en el botón de eliminar en cualquier logotipo que no esté en uso.

## Certificaciones

Cada certificación tiene un **nombre**, **proveedor**, **fecha de emisión**, y opcionalmente una **fecha de expiración** y un **ID de credencial**. Cuando ambas fechas están definidas, la tarjeta muestra el periodo de validez (p. ej. *01/2023 - 01/2026*); sin fecha de expiración, solo se muestra la fecha de emisión.

## Educación

Cada entrada tiene un **título/grado**, **institución**, **fechas de inicio/fin**, y una **descripción** opcional.

## Logotipos de instituciones

Las entradas de educación pueden tener un **logotipo de institución**, igual que los logotipos de empresa en las experiencias laborales.

### Subir un logotipo

1. Edite una entrada de educación
2. En la sección **Logotipo de la institución**, haga clic en **Choose image** para subir un archivo (JPEG, PNG o WebP, máximo 5MB)
3. Una imagen cuadrada pequeña funciona mejor

### Reutilizar logotipos

Haga clic en **Use existing** para abrir la cuadrícula del selector de logotipos, que muestra todos los logotipos subidos previamente (incluyendo logotipos de empresas). Haga clic en uno para reutilizarlo.

### Propagación global

Cuando se establece un logotipo, aparece un interruptor: **"Sincronizar logotipo en todas las entradas de educación de [Institución]"**. Cuando está activado, el logotipo se aplica a todas las entradas de educación con el mismo nombre de institución — incluyendo las de conjuntos de datos guardados.

### Eliminar un logotipo

Haga clic en el botón **Remove** en la sección del logotipo para desvincular un logotipo de una entrada de educación.

## Habilidades

Las habilidades se organizan en **categorías** (por ejemplo, "Lenguajes de programación", "Herramientas y plataformas"). Cada categoría contiene etiquetas de habilidades individuales. Las categorías pueden tener un **ícono** seleccionado de una lista predefinida: code, server, database, cloud, settings, users, briefcase, cpu, layers o default. Si no se elige un ícono, el sistema detecta automáticamente uno basado en el nombre de la categoría (por ejemplo, una categoría llamada "Programming" obtiene automáticamente el ícono code).

## Proyectos

Cada proyecto tiene un **título**, **descripción**, **tecnologías** (mostradas como etiquetas) y un **enlace externo** opcional. Los proyectos también pueden tener una **fecha de inicio** y una **fecha de fin** opcionales, que se muestran bajo el título como en la experiencia laboral. Deje la fecha de fin vacía para un proyecto en curso, que se mostrará como *04/2023 - Actualidad*; deje ambas vacías para no mostrar fechas.

## Visibilidad de elementos

Cada elemento individual (experiencia, certificación, entrada de educación, etc.) tiene un **interruptor de visibilidad**. Los elementos ocultos se excluyen de la impresión/PDF y de la vista pública, pero permanecen en el panel de administración para uso futuro.

## Reordenamiento con arrastrar y soltar

Dentro de la mayoría de las secciones, los elementos se pueden reordenar arrastrándolos. El orden se guarda automáticamente.
