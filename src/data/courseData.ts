import type {
  CourseModule,
  DownloadableMaterial,
  ExportFormatItem,
  LiveClassSession,
  PowerPointZone,
  ShortcutItem,
  SlideItem,
  SlideLayoutType,
  SlideTheme,
} from '../types/course';

export const ASSETS = {
  appIcon: '/src/assets/images/app_icon_powerpoint_1796784267875.jpg',
  heroDesk: '/src/assets/images/hero_aula_powerpoint_1796784272748.jpg',
  liveClass: '/src/assets/images/live_class_studio_1796784270693.jpg',
  videoSlides: '/src/assets/images/video_thumb_slides_1796784270653.jpg',
};

export const ENTRY_STEPS = [
  {
    step: 1,
    title: 'Abre el Menú Inicio de tu computadora',
    subtitle: 'Windows o barra de búsqueda',
    description:
      'Haz clic en el botón de Inicio (esquina inferior izquierda de tu pantalla) o presiona la tecla Windows en tu teclado.',
    visualHint: 'También puedes usar PowerPoint gratis en la web entrando a office.com con tu correo.',
    actionLabel: 'Presionar botón Inicio',
  },
  {
    step: 2,
    title: 'Escribe "PowerPoint" en el buscador',
    subtitle: 'Localiza el icono rojo-naranja con la P',
    description:
      'En el cuadro de búsqueda escribe las primeras letras: "Power". Aparecerá el icono oficial color rojo-naranja con la letra P blanca.',
    visualHint: 'Consejo: haz clic derecho sobre el icono y elige "Anclar a la barra de tareas" para abrirlo con un solo clic.',
    actionLabel: 'Abrir aplicación PowerPoint',
  },
  {
    step: 3,
    title: 'Elige "Presentación en blanco" o una Plantilla',
    subtitle: 'Pantalla de bienvenida de PowerPoint',
    description:
      'Al entrar verás la pantalla de inicio con presentaciones recientes a la izquierda y opciones para empezar arriba. Para practicar desde cero, haz clic en "Presentación en blanco".',
    visualHint: 'Si necesitas ahorrar tiempo, usa la barra "Buscar plantillas y temas en línea" para encontrar diseños listos.',
    actionLabel: 'Crear Presentación en blanco',
  },
  {
    step: 4,
    title: '¡Listo! Ya estás en tu primera diapositiva',
    subtitle: 'Lienzo de trabajo preparado',
    description:
      'Verás dos cuadros punteados llamados "Marcadores de posición": uno arriba para el Título principal y otro debajo para tu Subtítulo o nombre. Haz clic dentro y escribe.',
    visualHint: 'Antes de avanzar mucho, presiona Ctrl + G (o Ctrl + S) para guardar tu archivo con un nombre claro.',
    actionLabel: 'Explorar partes de la interfaz',
  },
];

export const POWERPOINT_ZONES: PowerPointZone[] = [
  {
    id: 'quick-access',
    code: 1,
    name: 'Barra de herramientas de acceso rápido',
    category: 'Superior izquierda',
    description:
      'Reúne los comandos que usas todo el tiempo sin importar en qué pestaña estés: Guardar, Deshacer (Ctrl+Z), Rehacer (Ctrl+Y) e Iniciar presentación (F5).',
    proTip: 'Haz clic en la pequeña flecha al final de esta barra para añadir botones frecuentes como "Alinear" o "Vista previa".',
    shortcut: 'Ctrl + Z / F5',
  },
  {
    id: 'title-bar',
    code: 2,
    name: 'Barra de título y Autoguardado',
    category: 'Superior central',
    description:
      'Muestra el nombre actual de tu archivo (por ejemplo "Proyecto_Final.pptx"). Si trabajas en OneDrive, permite activar el interruptor de Autoguardado.',
    proTip: 'Si dice "Presentación1", significa que aún no has guardado el archivo en tu equipo.',
    shortcut: 'Ctrl + G',
  },
  {
    id: 'ribbon',
    code: 3,
    name: 'Cinta de opciones (Ribbon)',
    category: 'Panel de herramientas',
    description:
      'Es el centro de mando de PowerPoint, dividido en pestañas lógicas: Archivo, Inicio, Insertar, Diseño, Transiciones, Animaciones, Presentación con diapositivas, Revisar y Vista.',
    proTip: 'Usa Ctrl + F1 para ocultar o mostrar la Cinta cuando necesites más espacio visual en pantallas pequeñas.',
    shortcut: 'Ctrl + F1',
  },
  {
    id: 'thumbnails',
    code: 4,
    name: 'Panel de miniaturas (Esquema)',
    category: 'Columna izquierda',
    description:
      'Muestra todas tus diapositivas numeradas en orden. Desde aquí puedes agregar nuevas diapositivas, duplicarlas, eliminarlas o arrastrarlas hacia arriba y abajo para cambiar el orden.',
    proTip: 'Haz clic derecho entre dos miniaturas para insertar una "Sección" y organizar presentaciones largas por capítulos.',
    shortcut: 'Ctrl + M',
  },
  {
    id: 'canvas',
    code: 5,
    name: 'Área de trabajo / Lienzo de diapositiva',
    category: 'Centro principal',
    description:
      'Es la diapositiva activa donde colocas textos, imágenes, iconos, gráficos y formas. Todo lo que quede dentro del rectángulo 16:9 será lo que vea tu audiencia.',
    proTip: 'Activa las Guías Inteligentes (Vista → Guías) para alinear automáticamente títulos e imágenes con precisión milimétrica.',
    shortcut: 'Shift + arrastrar',
  },
  {
    id: 'notes',
    code: 6,
    name: 'Panel de notas del orador',
    category: 'Inferior central',
    description:
      'Espacio privado debajo de cada diapositiva donde escribes tu guion o recordatorios. Al exponer en Modo Moderador, solo tú lees estas notas mientras el público ve la diapositiva limpia.',
    proTip: 'Escribe ideas clave breves en lugar de leer párrafos largos de la pantalla.',
    shortcut: 'Alt + F5',
  },
  {
    id: 'status-zoom',
    code: 7,
    name: 'Barra de estado, Vistas y Zoom',
    category: 'Franja inferior',
    description:
      'A la izquierda indica el número de diapositiva actual e idioma; a la derecha ofrece botones rápidos para cambiar entre Vista Normal, Clasificador de diapositivas, Vista de lectura, Presentación y control deslizante de Zoom.',
    proTip: 'Haz clic en el icono "Ajustar diapositiva a la ventana actual" (extremo inferior derecho) si te perdiste haciendo demasiado zoom.',
    shortcut: 'Ctrl + rueda ratón',
  },
];

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'mod-1',
    number: 1,
    title: 'Introducción y cómo entrar a PowerPoint paso a paso',
    shortTitle: 'Cómo entrar',
    summary:
      'Descubre qué es PowerPoint, cómo abrirlo desde Windows o la web, y cómo crear tu primera presentación en blanco sin confusiones.',
    durationLabel: '18 min',
    level: 'Inicial',
    objectives: [
      'Abrir Microsoft PowerPoint desde el escritorio, buscador o versión web.',
      'Diferenciar entre Presentación en blanco y Plantillas prediseñadas.',
      'Identificar los marcadores de posición de la portada inicial.',
    ],
    videoChapters: [
      {
        id: 'm1-c1',
        title: '¿Para qué sirve PowerPoint hoy?',
        durationSec: 18,
        narration:
          'Bienvenido a Aula Power Point. Microsoft PowerPoint es la herramienta visual líder para comunicar ideas claras mediante diapositivas. No es un documento de texto: es un apoyo visual que acompaña tu voz.',
        visualType: 'entry_windows',
        keyPoints: [
          'Apoya exposiciones escolares, universitarias y de negocios.',
          'Combina títulos breves, imágenes, gráficos y animaciones medidas.',
          'Disponible en computadora (Windows/Mac), celular y versión web.',
        ],
      },
      {
        id: 'm1-c2',
        title: 'Cómo entrar paso a paso en Windows y Web',
        durationSec: 20,
        narration:
          'Para entrar en Windows presiona el botón Inicio, escribe PowerPoint y haz clic en el icono rojo-naranja con la letra P. Luego selecciona Presentación en blanco para abrir tu primer lienzo limpio.',
        visualType: 'first_slide',
        keyPoints: [
          'Menú Inicio → escribir "PowerPoint" → Clic en el icono P.',
          'Alternativa sin instalar: office.com → icono de PowerPoint.',
          'Selecciona "Presentación en blanco" para iniciar desde cero.',
        ],
      },
    ],
    lessons: [
      {
        heading: 'Tres formas rápidas de abrir PowerPoint',
        body: 'Puedes abrir PowerPoint haciendo clic en el botón Inicio y escribiendo "PowerPoint", haciendo doble clic en su acceso directo del escritorio, o entrando desde cualquier navegador a office.com con tu cuenta gratuita de Microsoft.',
        tip: 'Si usas PowerPoint a diario, ancla el icono en la barra de tareas inferior para entrar con un solo clic.',
      },
      {
        heading: 'La Pantalla de Inicio y tu primer clic',
        body: 'Al abrir el programa verás tres zonas: a la izquierda los accesos Inicio, Nuevo y Abrir; arriba las plantillas rápidas empezando por "Presentación en blanco"; y abajo el historial de archivos recientes.',
        tip: 'Para principiantes recomendamos comenzar con "Presentación en blanco" o una plantilla limpia de máximo 2 colores.',
      },
    ],
    practicalTask: {
      id: 'prac-1',
      title: 'Ordena los pasos para entrar y crear tu primera presentación',
      instruction:
        'Haz clic en los pasos en el orden correcto desde que enciendes la computadora hasta escribir tu título.',
      type: 'sequence',
      items: [
        { id: 's1', label: 'Presionar Menú Inicio y buscar "PowerPoint"' },
        { id: 's2', label: 'Hacer clic en el icono rojo-naranja con la letra P' },
        { id: 's3', label: 'Elegir "Presentación en blanco" en la pantalla de bienvenida' },
        { id: 's4', label: 'Hacer clic en el marcador de título y escribir la portada' },
      ],
      correctOrderOrId: ['s1', 's2', 's3', 's4'],
      successFeedback:
        '¡Excelente! Ya dominas el recorrido completo para entrar a PowerPoint y comenzar una presentación limpia.',
    },
    quiz: [
      {
        id: 'm1-q1',
        type: 'dropdown',
        prompt: '¿Qué opción debes elegir en la pantalla de inicio si quieres comenzar una presentación completamente desde cero?',
        options: [
          'Presentación en blanco',
          'Exportar como video',
          'Clasificador de diapositivas',
          'Notas del orador',
        ],
        correctAnswer: 'Presentación en blanco',
        explanation:
          '"Presentación en blanco" abre un lienzo limpio con una portada lista para escribir tu título y subtítulo.',
      },
      {
        id: 'm1-q2',
        type: 'true_false',
        prompt: 'Verdadero o Falso: PowerPoint solo puede usarse si lo tienes instalado en Windows; no existe versión web.',
        correctAnswer: 'Falso',
        explanation:
          'Falso. Microsoft ofrece PowerPoint para la Web gratis en office.com desde cualquier navegador moderno.',
      },
      {
        id: 'm1-q3',
        type: 'dropdown',
        prompt: '¿Cómo se llaman los recuadros punteados donde haces clic para escribir el título y subtítulo en una diapositiva nueva?',
        options: [
          'Marcadores de posición',
          'Barras de desplazamiento',
          'Paneles de transición',
          'Extensiones de archivo',
        ],
        correctAnswer: 'Marcadores de posición',
        explanation:
          'Los marcadores de posición son los contenedores predefinidos que ordenan texto, imágenes o gráficos dentro del diseño.',
      },
      {
        id: 'm1-q4',
        type: 'true_false',
        prompt: 'Verdadero o Falso: Una buena presentación de PowerPoint debe funcionar como apoyo visual y no como un documento lleno de párrafos largos.',
        correctAnswer: 'Verdadero',
        explanation:
          'Verdadero. Las diapositivas comunican ideas clave visualmente mientras el expositor explica los detalles con su voz.',
      },
    ],
  },
  {
    id: 'mod-2',
    number: 2,
    title: 'Anatomía y partes esenciales de PowerPoint',
    shortTitle: 'Partes de PPT',
    summary:
      'Conoce cada zona de la ventana de PowerPoint: Cinta de opciones, Panel de miniaturas, Lienzo, Notas del orador y Vistas.',
    durationLabel: '22 min',
    level: 'Inicial',
    objectives: [
      'Ubicar las 7 zonas fundamentales de la interfaz de PowerPoint.',
      'Saber qué pestaña de la Cinta usar para cada tarea (Inicio, Insertar, Diseño, Transiciones).',
      'Utilizar el Panel de miniaturas y las Notas del orador con soltura.',
    ],
    videoChapters: [
      {
        id: 'm2-c1',
        title: 'Recorrido por las 7 partes de la pantalla',
        durationSec: 20,
        narration:
          'La pantalla de PowerPoint está organizada en siete zonas claras: arriba la Barra de Acceso Rápido y la Barra de Título; debajo la Cinta de Opciones con todas las pestañas; a la izquierda las Miniaturas; al centro el Lienzo; y abajo las Notas y el Zoom.',
        visualType: 'slide_anatomy',
        keyPoints: [
          'Barra de acceso rápido: Guardar, Deshacer, Rehacer, F5.',
          'Panel de miniaturas: ordena, duplica y elimina diapositivas.',
          'Lienzo central: todo lo visible para tu audiencia.',
        ],
      },
      {
        id: 'm2-c2',
        title: 'Domina la Cinta de Opciones (Ribbon)',
        durationSec: 18,
        narration:
          'Cada pestaña de la Cinta tiene un propósito claro: en Inicio das formato al texto y agregas diapositivas; en Insertar añades fotos, iconos y gráficos; en Diseño cambias los colores y el tamaño 16:9.',
        visualType: 'ribbon_tour',
        keyPoints: [
          'Inicio: nuevas diapositivas, fuentes, párrafos y formas.',
          'Insertar: imágenes, tablas, SmartArt, iconos y videos.',
          'Diseño: temas visuales, variantes de color y formato de fondo.',
        ],
      },
    ],
    lessons: [
      {
        heading: 'La Cinta de Opciones: tu caja de herramientas organizada',
        body: 'En lugar de buscar en menús ocultos, PowerPoint agrupa herramientas por pestañas: Inicio (texto y nuevas diapositivas), Insertar (imágenes, formas, tablas), Diseño (temas y tamaño de diapositiva), Transiciones (cambio entre diapositivas) y Animaciones (movimiento de objetos).',
        tip: 'Si ves que falta una herramienta de imagen o tabla, haz clic primero sobre la imagen o tabla: aparecerá una pestaña contextual automática arriba.',
      },
      {
        heading: 'Notas del orador y Vistas de trabajo',
        body: 'Las Notas del orador en la parte inferior guardan tu guion privado. Y en la barra inferior derecha puedes pasar de Vista Normal al Clasificador de diapositivas para ver toda tu historia de un vistazo.',
        tip: 'Usa la vista "Clasificador de diapositivas" antes de exponer para revisar si el ritmo visual de todas tus láminas es coherente.',
      },
    ],
    practicalTask: {
      id: 'prac-2',
      title: '¿Dónde encuentras cada herramienta en PowerPoint?',
      instruction:
        'Un compañero te pide agregar una fotografía y un gráfico de barras en su diapositiva. Selecciona la pestaña exacta de la Cinta donde están esas herramientas.',
      type: 'identify',
      items: [
        { id: 'inicio', label: 'Pestaña Inicio', detail: 'Fuentes, viñetas y nueva diapositiva' },
        { id: 'insertar', label: 'Pestaña Insertar', detail: 'Imágenes, tablas, formas, iconos y gráficos' },
        { id: 'transiciones', label: 'Pestaña Transiciones', detail: 'Efectos de paso entre una diapositiva y otra' },
        { id: 'revisar', label: 'Pestaña Revisar', detail: 'Ortografía, comentarios y traducción' },
      ],
      correctOrderOrId: 'insertar',
      successFeedback:
        '¡Correcto! Todo elemento visual nuevo (fotos, tablas, formas, gráficos, audio o video) se agrega desde la pestaña Insertar.',
    },
    quiz: [
      {
        id: 'm2-q1',
        type: 'dropdown',
        prompt: '¿En qué parte de la pantalla puedes arrastrar diapositivas hacia arriba o abajo para cambiar su orden rápidamente?',
        options: [
          'Panel de miniaturas (columna izquierda)',
          'Barra de título',
          'Panel de notas del orador',
          'Control de Zoom',
        ],
        correctAnswer: 'Panel de miniaturas (columna izquierda)',
        explanation:
          'El Panel de miniaturas te permite seleccionar, mover, duplicar y organizar la secuencia de todas las diapositivas.',
      },
      {
        id: 'm2-q2',
        type: 'true_false',
        prompt: 'Verdadero o Falso: El texto que escribes en el Panel de notas del orador aparece proyectado en grande frente al público durante el Modo Moderador.',
        correctAnswer: 'Falso',
        explanation:
          'Falso. En Modo Moderador las notas son privadas para el expositor en su monitor; el público solo ve la diapositiva.',
      },
      {
        id: 'm2-q3',
        type: 'dropdown',
        prompt: '¿Qué pestaña de la Cinta de Opciones utilizas para aplicar un Tema visual y cambiar la paleta de colores de toda la presentación?',
        options: ['Diseño', 'Revisar', 'Animaciones', 'Vista'],
        correctAnswer: 'Diseño',
        explanation:
          'La pestaña Diseño controla los temas, variantes de color, fuentes globales y el formato del fondo.',
      },
      {
        id: 'm2-q4',
        type: 'true_false',
        prompt: 'Verdadero o Falso: La Barra de herramientas de acceso rápido permanece visible sin importar en qué pestaña de la Cinta te encuentres.',
        correctAnswer: 'Verdadero',
        explanation:
          'Verdadero. Por eso alberga comandos universales como Guardar, Deshacer, Rehacer e Iniciar desde el principio.',
      },
    ],
  },
  {
    id: 'mod-3',
    number: 3,
    title: 'Tus primeras diapositivas, diseño y plantillas',
    shortTitle: 'Primeras slides',
    summary:
      'Aprende a estructurar diapositivas limpias, usar plantillas interactivas, aplicar la regla 6x6 y lograr jerarquía visual profesional.',
    durationLabel: '25 min',
    level: 'Inicial',
    objectives: [
      'Elegir el diseño (Layout) adecuado para portada, contenido, comparación y cierre.',
      'Aplicar la regla de legibilidad (máximo 6 viñetas, frases cortas y alto contraste).',
      'Crear diapositivas armoniosas usando una paleta de 2 a 3 colores consistentes.',
    ],
    videoChapters: [
      {
        id: 'm3-c1',
        title: 'Cómo construir tu primera portada y contenido',
        durationSec: 20,
        narration:
          'Toda gran presentación comienza con una portada clara: título de máximo siete palabras, subtítulo con autor y fecha, y espacio limpio para respirar. En las diapositivas de contenido usa la regla 6 por 6: pocos puntos y frases directas.',
        visualType: 'first_slide',
        keyPoints: [
          'Portada: título principal grande (36–48 pt) + subtítulo breve.',
          'Una idea principal por diapositiva para no saturar al público.',
          'Deja al menos 30% de espacio libre (espacio en blanco).',
        ],
      },
      {
        id: 'm3-c2',
        title: 'Reglas de oro de diseño para principiantes',
        durationSec: 20,
        narration:
          'Cuida tres pilares: contraste alto entre fondo y texto, máximo dos familias tipográficas en toda la presentación, y alineación consistente. Nunca pongas texto amarillo claro sobre fondo blanco.',
        visualType: 'design_rules',
        keyPoints: [
          'Contraste claro: texto oscuro en fondo claro o texto blanco en fondo oscuro.',
          'Tamaño mínimo recomendado para cuerpo: 18 a 24 puntos.',
          'Alinea todos los bloques a una misma cuadrícula visual.',
        ],
      },
    ],
    lessons: [
      {
        heading: 'Diseños (Layouts) integrados y por qué usarlos',
        body: 'En Inicio → Diseño puedes elegir estructuras listas: Diapositiva de título, Título y objetos, Dos objetos (ideal para comparar) y Encabezado de sección. Usar layouts integrados mantiene tus títulos siempre en la misma posición exacta.',
        tip: 'Evita mover el título a mano en cada diapositiva; si los títulos "saltan" al pasar de lámina, la presentación se ve amateur.',
      },
      {
        heading: 'La regla 6x6 y la jerarquía tipográfica',
        body: 'Intenta no superar 6 viñetas por diapositiva ni 6 a 8 palabras por viñeta. Usa el tamaño y el grosor (negrita) para que el ojo sepa qué leer primero: 1) Título, 2) Dato o imagen clave, 3) Puntos de apoyo.',
        tip: 'Si tienes demasiada información, divídela en dos diapositivas claras en lugar de reducir la letra a 11 puntos.',
      },
    ],
    practicalTask: {
      id: 'prac-3',
      title: 'Diagnóstico visual: detecta el error grave en una diapositiva',
      instruction:
        'Un estudiante creó una diapositiva con 18 líneas de texto en tamaño 11 pt, letra gris clara sobre fondo beige y 5 tipografías distintas. ¿Cuál es la acción prioritaria para transformarla en una diapositiva profesional?',
      type: 'fix_slide',
      items: [
        {
          id: 'fix-a',
          label: 'Añadir 4 animaciones de rebote para distraer del texto',
          detail: 'Empeora la fatiga visual',
        },
        {
          id: 'fix-b',
          label: 'Resumir en 4 ideas clave (20+ pt), usar alto contraste y 1–2 fuentes',
          detail: 'Aplica jerarquía, contraste y regla de legibilidad',
        },
        {
          id: 'fix-c',
          label: 'Poner todo el texto en MAYÚSCULAS y subrayado',
          detail: 'Dificulta la lectura rápida',
        },
      ],
      correctOrderOrId: 'fix-b',
      successFeedback:
        '¡Exacto! Resumir en ideas claras con buen contraste y tipografía consistente eleva al instante la calidad de cualquier diapositiva.',
    },
    quiz: [
      {
        id: 'm3-q1',
        type: 'dropdown',
        prompt: '¿Qué layout (diseño de diapositiva) es el más adecuado para comparar ventajas y desventajas lado a lado?',
        options: [
          'Dos objetos / Comparación',
          'Solo el título',
          'Diapositiva en blanco sin guías',
          'Portada de título',
        ],
        correctAnswer: 'Dos objetos / Comparación',
        explanation:
          'El diseño de Dos objetos o Comparación divide el lienzo en dos columnas perfectamente alineadas y equilibradas.',
      },
      {
        id: 'm3-q2',
        type: 'true_false',
        prompt: 'Verdadero o Falso: Usar 5 o 6 tipos de letra diferentes en la misma presentación mejora la apariencia profesional.',
        correctAnswer: 'Falso',
        explanation:
          'Falso. Lo recomendable es limitar la presentación a 1 o máximo 2 familias tipográficas (una para títulos y otra para cuerpo).',
      },
      {
        id: 'm3-q3',
        type: 'dropdown',
        prompt: '¿Cuál es el propósito principal de dejar espacio en blanco (espacio libre) alrededor de tus textos e imágenes?',
        options: [
          'Facilitar la lectura y dirigir la atención al mensaje clave',
          'Ahorrar tinta de impresora únicamente',
          'Hacer que el archivo pese menos megabytes',
          'Evitar usar imágenes en la presentación',
        ],
        correctAnswer: 'Facilitar la lectura y dirigir la atención al mensaje clave',
        explanation:
          'El espacio libre da respiro visual, evita la sobrecarga cognitiva y destaca el punto focal de la diapositiva.',
      },
      {
        id: 'm3-q4',
        type: 'true_false',
        prompt: 'Verdadero o Falso: La relación de aspecto panorámica estándar de PowerPoint moderno es 16:9.',
        correctAnswer: 'Verdadero',
        explanation:
          'Verdadero. El formato panorámico 16:9 coincide con televisores, proyectores modernos y pantallas de laptops actuales.',
      },
    ],
  },
  {
    id: 'mod-4',
    number: 4,
    title: 'Elementos visuales, transiciones y animaciones',
    shortTitle: 'Animaciones',
    summary:
      'Enriquece tus diapositivas con formas, SmartArt, imágenes nítidas, transiciones suaves como Transformación y animaciones con propósito.',
    durationLabel: '24 min',
    level: 'Intermedio',
    objectives: [
      'Distinguir con precisión entre Transiciones (entre diapositivas) y Animaciones (elementos internos).',
      'Usar SmartArt, formas alineadas e imágenes sin deformar proporciones.',
      'Aplicar animaciones sutiles (Desvanecer, Desplazar, Transformación) con el Panel de Animación.',
    ],
    videoChapters: [
      {
        id: 'm4-c1',
        title: 'Transición vs. Animación: nunca las confundas',
        durationSec: 20,
        narration:
          'Una Transición ocurre al pasar de una diapositiva completa a la siguiente, como Desvanecer o Transformación. Una Animación aplica movimiento a un objeto específico dentro de la diapositiva, como un título o una gráfica.',
        visualType: 'animations_demo',
        keyPoints: [
          'Transiciones = paso entre diapositivas (pestaña Transiciones).',
          'Animaciones = entrada, énfasis o salida de objetos (pestaña Animaciones).',
          'Menos es más: usa duraciones rápidas de 0.4 a 0.7 segundos.',
        ],
      },
      {
        id: 'm4-c2',
        title: 'El poder de Transformación (Morph) y SmartArt',
        durationSec: 18,
        narration:
          'Con SmartArt conviertes listas aburridas en diagramas de procesos o ciclos con un clic. Y con la transición Transformación, PowerPoint anima automáticamente los objetos que cambian de posición entre dos diapositivas.',
        visualType: 'design_rules',
        keyPoints: [
          'SmartArt: convierte viñetas en flujos visuales profesionales.',
          'Transformación (Morph): duplica la diapositiva y mueve el objeto.',
          'Mantén siempre Shift presionado al redimensionar para no estirar fotos.',
        ],
      },
    ],
    lessons: [
      {
        heading: 'Cuatro tipos de animaciones en PowerPoint',
        body: 'PowerPoint clasifica las animaciones por color: Verde (Entrada: cómo aparece el objeto), Amarillo (Énfasis: resalta algo ya visible), Rojo (Salida: cómo se retira) y Trayectorias de movimiento (desplaza un objeto de un punto A a un punto B).',
        tip: 'Abre siempre el "Panel de animación" en la pestaña Animaciones para controlar el orden exacto y decidir si inician "Al hacer clic" o "Con la anterior".',
      },
      {
        heading: 'Imágenes y formas limpias sin distorsión',
        body: 'Para cambiar el tamaño de una fotografía arrastra siempre desde las esquinas, nunca desde los bordes laterales o superior, o deformarás la imagen. Usa "Recortar a la forma" para dar acabados modernos.',
        tip: 'Usa la herramienta "Alinear → Distribuir horizontalmente" cuando tengas 3 o 4 tarjetas en fila para que los espacios sean idénticos.',
      },
    ],
    practicalTask: {
      id: 'prac-4',
      title: 'Elige la herramienta correcta para cada efecto visual',
      instruction:
        'Quieres que al pasar de la diapositiva 2 a la diapositiva 3, toda la lámina cambie con un fundido suave. ¿Qué herramienta debes configurar?',
      type: 'identify',
      items: [
        { id: 'trans-fade', label: 'Transición "Desvanecer"', detail: 'Controla el paso completo entre diapositivas' },
        { id: 'anim-spin', label: 'Animación de énfasis "Girar"', detail: 'Hace rotar un objeto suelto' },
        { id: 'smartart', label: 'Gráfico SmartArt', detail: 'Convierte texto en diagrama' },
      ],
      correctOrderOrId: 'trans-fade',
      successFeedback:
        '¡Perfecto! La transición "Desvanecer" crea un cambio elegante y profesional entre diapositivas sin distraer a la audiencia.',
    },
    quiz: [
      {
        id: 'm4-q1',
        type: 'dropdown',
        prompt: '¿Qué diferencia principal existe entre una Transición y una Animación?',
        options: [
          'La transición se aplica entre diapositivas; la animación a objetos dentro de una diapositiva',
          'La transición es solo para textos y la animación solo para videos',
          'No existe ninguna diferencia, son sinónimos',
          'Las animaciones solo funcionan al exportar a PDF',
        ],
        correctAnswer:
          'La transición se aplica entre diapositivas; la animación a objetos dentro de una diapositiva',
        explanation:
          'Las transiciones controlan cómo cambias de una lámina a otra; las animaciones dan entrada, énfasis o salida a objetos individuales.',
      },
      {
        id: 'm4-q2',
        type: 'true_false',
        prompt: 'Verdadero o Falso: Al redimensionar una fotografía desde su borde lateral derecho, mantienes intacta su proporción original sin deformarla.',
        correctAnswer: 'Falso',
        explanation:
          'Falso. Arrastrar los bordes laterales o superior estira o aplasta la imagen; siempre redimensiona desde las esquinas.',
      },
      {
        id: 'm4-q3',
        type: 'dropdown',
        prompt: 'En el menú de Animaciones, ¿de qué color son los iconos que representan animaciones de ENTRADA?',
        options: ['Verde', 'Rojo', 'Amarillo', 'Azul marino'],
        correctAnswer: 'Verde',
        explanation:
          'Verde indica Entrada, Amarillo indica Énfasis y Rojo indica Salida.',
      },
      {
        id: 'm4-q4',
        type: 'true_false',
        prompt: 'Verdadero o Falso: La herramienta SmartArt permite transformar rápidamente una lista con viñetas en un diagrama visual profesional.',
        correctAnswer: 'Verdadero',
        explanation:
          'Verdadero. Con clic derecho → "Convertir en SmartArt" puedes transformar listas en procesos, jerarquías o ciclos.',
      },
    ],
  },
  {
    id: 'mod-5',
    number: 5,
    title: 'Comandos rápidos y productividad profesional',
    shortTitle: 'Atajos rápidos',
    summary:
      'Multiplica tu velocidad dominando los atajos de teclado esenciales de PowerPoint para crear, duplicar, alinear y exponer sin perder tiempo.',
    durationLabel: '20 min',
    level: 'Intermedio',
    objectives: [
      'Usar los atajos esenciales de edición y diapositivas (Ctrl+M, Ctrl+D, Ctrl+Z, Ctrl+G).',
      'Controlar cualquier exposición en vivo con F5, Shift+F5, tecla B (pantalla negra) y W (pantalla blanca).',
      'Practicar combinaciones reales en el Laboratorio interactivo de Comandos Rápidos.',
    ],
    videoChapters: [
      {
        id: 'm5-c1',
        title: 'Los 8 comandos rápidos que ahorran horas',
        durationSec: 20,
        narration:
          'Los usuarios expertos casi no buscan botones con el ratón. Presiona Ctrl más M para nueva diapositiva, Ctrl más D para duplicar objetos o láminas en un instante, y Ctrl más G para agrupar elementos y moverlos juntos.',
        visualType: 'shortcuts_flow',
        keyPoints: [
          'Ctrl + M: Insertar nueva diapositiva.',
          'Ctrl + D: Duplicar objeto o diapositiva seleccionada.',
          'Ctrl + Z / Ctrl + Y: Deshacer y Rehacer al instante.',
        ],
      },
      {
        id: 'm5-c2',
        title: 'Atajos secretos durante tu presentación en vivo',
        durationSec: 18,
        narration:
          'Cuando expongas, presiona F5 para iniciar desde la diapositiva uno, o Shift más F5 para empezar desde la actual. Si necesitas que todos te miren a ti mientras respondes una pregunta, presiona la tecla B para poner la pantalla en negro.',
        visualType: 'shortcuts_flow',
        keyPoints: [
          'F5: Presentación desde el principio.',
          'Shift + F5: Presentación desde la diapositiva actual.',
          'Tecla B o W: Pausa visual en pantalla negra o blanca.',
        ],
      },
    ],
    lessons: [
      {
        heading: 'Atajos de creación y edición rápida',
        body: 'Ctrl + M inserta una nueva diapositiva inmediatamente. Ctrl + D duplica cualquier forma, texto o diapositiva seleccionada (y además recuerda la distancia a la que moviste la copia!). Ctrl + Shift + C y Ctrl + Shift + V copian y pegan solo el formato visual.',
        tip: 'Usa la pestaña "Laboratorio" del menú principal para entrenar todos los comandos rápidos con ejercicios en vivo sobre tu teclado.',
      },
      {
        heading: 'Control absoluto durante la exposición',
        body: 'Además de F5 (desde el principio) y Shift + F5 (desde la diapositiva actual), puedes escribir un número y presionar Enter durante la presentación para saltar directo a esa diapositiva (por ejemplo: 5 + Enter).',
        tip: 'Presiona Ctrl + L durante la presentación para convertir el puntero de tu ratón en un puntero láser rojo visible en pantalla.',
      },
    ],
    practicalTask: {
      id: 'prac-5',
      title: 'Reto de escenario en vivo: atajo de emergencia',
      instruction:
        'Estás exponiendo en la diapositiva 7 y quieres que el público deje de leer la pantalla para prestar atención a tu historia personal durante 20 segundos. ¿Qué tecla rápida oscurece temporalmente la pantalla?',
      type: 'identify',
      items: [
        { id: 'key-b', label: 'Tecla B (Pantalla negra)', detail: 'Oculta temporalmente la diapositiva; vuelve al presionar B otra vez' },
        { id: 'key-m', label: 'Ctrl + M', detail: 'Inserta una nueva diapositiva en modo edición' },
        { id: 'key-esc', label: 'Tecla Esc', detail: 'Cierra completamente la presentación y vuelve al editor' },
      ],
      correctOrderOrId: 'key-b',
      successFeedback:
        '¡Dominado! La tecla B (de Black) pone la pantalla en negro sin salir de la presentación; al pulsarla de nuevo retomas exactamente donde ibas.',
    },
    quiz: [
      {
        id: 'm5-q1',
        type: 'dropdown',
        prompt: '¿Qué comando rápido inserta una NUEVA DIAPOSITIVA en PowerPoint?',
        options: ['Ctrl + M', 'Ctrl + N', 'Ctrl + P', 'Alt + F4'],
        correctAnswer: 'Ctrl + M',
        explanation:
          'Ctrl + M agrega una nueva diapositiva en la presentación actual (mientras que Ctrl + N crea una presentación completamente nueva).',
      },
      {
        id: 'm5-q2',
        type: 'true_false',
        prompt: 'Verdadero o Falso: Presionar Shift + F5 inicia la presentación desde la diapositiva en la que estás trabajando actualmente.',
        correctAnswer: 'Verdadero',
        explanation:
          'Verdadero. F5 inicia desde la primera diapositiva y Shift + F5 inicia directamente desde la diapositiva actual.',
      },
      {
        id: 'm5-q3',
        type: 'dropdown',
        prompt: '¿Qué combinación de teclas te permite DUPLICAR rápidamente una forma, texto o diapositiva seleccionada?',
        options: ['Ctrl + D', 'Ctrl + K', 'Ctrl + E', 'Ctrl + J'],
        correctAnswer: 'Ctrl + D',
        explanation:
          'Ctrl + D duplica de forma instantánea el elemento o la diapositiva seleccionada.',
      },
      {
        id: 'm5-q4',
        type: 'true_false',
        prompt: 'Verdadero o Falso: Presionar Ctrl + Z elimina definitivamente tu archivo de PowerPoint.',
        correctAnswer: 'Falso',
        explanation:
          'Falso. Ctrl + Z es el comando universal para Deshacer la última acción realizada.',
      },
    ],
  },
  {
    id: 'mod-6',
    number: 6,
    title: 'Guardar, exportar en varios formatos y presentar',
    shortTitle: 'Guardar y exportar',
    summary:
      'Aprende a guardar correctamente tu trabajo y exportarlo como PPTX, PDF, Video MP4, Imágenes PNG/JPG o Presentación directa PPSX.',
    durationLabel: '22 min',
    level: 'Avanzado',
    objectives: [
      'Guardar en formato editable (.pptx) y activar copias seguras con nombres claros.',
      'Exportar presentaciones a PDF para enviar por correo o WhatsApp sin que se muevan las fuentes.',
      'Convertir tu presentación en Video MP4, imágenes PNG/JPG o archivo autoejecutable PPSX.',
    ],
    videoChapters: [
      {
        id: 'm6-c1',
        title: 'Guardar vs. Guardar como vs. Exportar',
        durationSec: 20,
        narration:
          'Usa Guardar para actualizar tu archivo editable punto PPTX cada pocos minutos. Usa Archivo, luego Exportar, cuando necesites transformar tu trabajo en PDF bloqueado, video MP4 con narración o imágenes individuales de alta calidad.',
        visualType: 'export_formats',
        keyPoints: [
          '.PPTX: formato principal editable que conserva todo.',
          '.PDF: ideal para enviar por correo/móvil sin desajustes de tipografía.',
          '.MP4: convierte tus diapositivas y transiciones en un video listo para redes.',
        ],
      },
      {
        id: 'm6-c2',
        title: 'Cuándo elegir PPSX, PNG o Plantilla POTX',
        durationSec: 18,
        narration:
          'Si deseas que al abrir tu archivo comience directo en pantalla completa sin mostrar el editor, guarda como PPSX. Si quieres compartir una lámina como infografía en WhatsApp o Instagram, exporta como PNG.',
        visualType: 'export_formats',
        keyPoints: [
          '.PPSX: abre directo en pantalla completa (solo presentación).',
          '.PNG / .JPG: exporta una o todas las diapositivas como imágenes.',
          '.POTX: guarda tu diseño corporativo como plantilla reutilizable.',
        ],
      },
    ],
    lessons: [
      {
        heading: 'Guía rápida para elegir el formato perfecto',
        body: 'Nunca envíes un .pptx editable a un cliente o profesor si solo necesitan leerlo y existe riesgo de que no tengan tus fuentes instaladas: exporta a PDF. En cambio, si vas a exponer con animaciones y transiciones en otra PC, lleva el .pptx con las fuentes incrustadas (Archivo → Opciones → Guardar → Incrustar fuentes).',
        tip: 'En Archivo → Exportar → Crear un video puedes elegir calidad Full HD (1080p) y definir cuántos segundos dura cada diapositiva.',
      },
      {
        heading: 'Checklist final antes de tu exposición',
        body: '1) Revisa ortografía con F7. 2) Prueba tu presentación completa con F5. 3) Guarda una copia en PDF de respaldo en tu correo o memoria USB por si el equipo del auditorio tiene una versión distinta de Office.',
        tip: 'Una buena práctica profesional es nombrar tus archivos así: "Tema_Nombre_v1.pptx" en lugar de "final_final2.pptx".',
      },
    ],
    practicalTask: {
      id: 'prac-6',
      title: 'Elige el formato de exportación ideal para el cliente',
      instruction:
        'Debes enviar tu propuesta de 10 diapositivas por WhatsApp y correo a un cliente que la leerá desde su celular, y necesitas asegurarte de que nadie edite el texto ni se descuadren las tipografías. ¿Qué formato eliges?',
      type: 'scenario_select',
      items: [
        { id: 'pdf', label: 'Documento PDF (.pdf)', detail: 'Mantiene el diseño exacto en cualquier celular o PC y evita ediciones accidentales' },
        { id: 'pptx', label: 'Presentación editable (.pptx)', detail: 'Requiere PowerPoint y puede cambiar fuentes en otros equipos' },
        { id: 'potx', label: 'Plantilla de PowerPoint (.potx)', detail: 'Sirve para crear nuevos archivos basados en un diseño maestro' },
      ],
      correctOrderOrId: 'pdf',
      successFeedback:
        '¡Decisión de experto! Exportar a PDF garantiza que el diseño, fuentes y márgenes se vean idénticos en cualquier celular o computadora.',
    },
    quiz: [
      {
        id: 'm6-q1',
        type: 'dropdown',
        prompt: '¿Qué formato debes exportar si quieres subir tu presentación con animaciones y tiempos automáticos a YouTube o compartirla como video?',
        options: [
          'Video MPEG-4 (.mp4)',
          'Documento PDF (.pdf)',
          'Imagen PNG (.png)',
          'Plantilla (.potx)',
        ],
        correctAnswer: 'Video MPEG-4 (.mp4)',
        explanation:
          'Archivo → Exportar → Crear un video genera un archivo .mp4 compatible con celulares, YouTube y cualquier reproductor.',
      },
      {
        id: 'm6-q2',
        type: 'true_false',
        prompt: 'Verdadero o Falso: Al exportar una presentación de PowerPoint a formato PDF se conservan todas las animaciones y transiciones en movimiento.',
        correctAnswer: 'Falso',
        explanation:
          'Falso. El formato PDF guarda páginas estáticas con gran fidelidad visual, pero no reproduce animaciones ni transiciones.',
      },
      {
        id: 'm6-q3',
        type: 'dropdown',
        prompt: '¿Qué extensión tiene el archivo que al hacerle doble clic abre directamente en modo presentación a pantalla completa?',
        options: ['.ppsx', '.pptx', '.docx', '.xlsx'],
        correctAnswer: '.ppsx',
        explanation:
          'PPSX (PowerPoint Show) inicia inmediatamente la proyección en pantalla completa sin abrir el editor.',
      },
      {
        id: 'm6-q4',
        type: 'true_false',
        prompt: 'Verdadero o Falso: PowerPoint permite exportar una sola diapositiva o todas las diapositivas como imágenes individuales en formato PNG o JPG.',
        correctAnswer: 'Verdadero',
        explanation:
          'Verdadero. En Archivo → Guardar como (o Exportar → Cambiar el tipo de archivo) puedes elegir PNG o JPEG para una sola lámina o todas.',
      },
    ],
  },
];

export const SHORTCUTS_CATALOG: ShortcutItem[] = [
  {
    id: 'sc-new-slide',
    keys: ['Control', 'm'],
    keyComboDisplay: 'Ctrl + M',
    category: 'Diapositivas',
    action: 'Insertar nueva diapositiva',
    description: 'Agrega instantáneamente una diapositiva nueva debajo de la actual.',
    example: 'Úsalo cada vez que termines una idea y quieras avanzar al siguiente tema.',
  },
  {
    id: 'sc-duplicate',
    keys: ['Control', 'd'],
    keyComboDisplay: 'Ctrl + D',
    category: 'Diapositivas',
    action: 'Duplicar objeto o diapositiva',
    description: 'Crea una copia idéntica de la diapositiva o figura seleccionada.',
    example: 'Ideal para crear tarjetas uniformes manteniendo el mismo tamaño exacto.',
  },
  {
    id: 'sc-save',
    keys: ['Control', 's'],
    keyComboDisplay: 'Ctrl + S',
    category: 'Archivo',
    action: 'Guardar presentación',
    description: 'Guarda los cambios recientes (en español en Office también funciona Ctrl + G).',
    example: 'Presiónalo cada 5 minutos para no perder nunca tu avance.',
  },
  {
    id: 'sc-undo',
    keys: ['Control', 'z'],
    keyComboDisplay: 'Ctrl + Z',
    category: 'Edición',
    action: 'Deshacer última acción',
    description: 'Revierte el último cambio o error cometido en tu diapositiva.',
    example: 'Si borras una imagen por accidente, Ctrl + Z la recupera al instante.',
  },
  {
    id: 'sc-redo',
    keys: ['Control', 'y'],
    keyComboDisplay: 'Ctrl + Y',
    category: 'Edición',
    action: 'Rehacer acción',
    description: 'Vuelve a aplicar el último cambio que habías deshecho.',
    example: 'También repite el último formato o acción realizada.',
  },
  {
    id: 'sc-copy',
    keys: ['Control', 'c'],
    keyComboDisplay: 'Ctrl + C',
    category: 'Edición',
    action: 'Copiar elemento',
    description: 'Copia al portapapeles el texto, imagen o diapositiva seleccionada.',
    example: 'Combínalo con Ctrl + V para pegar en otra lámina.',
  },
  {
    id: 'sc-paste',
    keys: ['Control', 'v'],
    keyComboDisplay: 'Ctrl + V',
    category: 'Edición',
    action: 'Pegar elemento',
    description: 'Pega el contenido copiado en la diapositiva actual.',
    example: 'Pega iconos o gráficas copiadas exactamente en la misma coordenada.',
  },
  {
    id: 'sc-bold',
    keys: ['Control', 'b'],
    keyComboDisplay: 'Ctrl + B',
    category: 'Formato',
    action: 'Aplicar Negrita',
    description: 'Resalta palabras clave en negrita (Ctrl + N en Office en español).',
    example: 'Destaca una cifra o palabra importante dentro de una viñeta.',
  },
  {
    id: 'sc-group',
    keys: ['Control', 'g'],
    keyComboDisplay: 'Ctrl + G',
    category: 'Formato',
    action: 'Agrupar objetos',
    description: 'Une varios elementos seleccionados para moverlos o animarlos como uno solo.',
    example: 'Agrupa un icono + su tarjeta de texto para animarlos juntos.',
  },
  {
    id: 'sc-present-start',
    keys: ['F5'],
    keyComboDisplay: 'F5',
    category: 'Presentación',
    action: 'Presentar desde el principio',
    description: 'Inicia la proyección en pantalla completa desde la diapositiva 1.',
    example: 'Tu comando de arranque justo cuando comienzas a exponer.',
  },
  {
    id: 'sc-present-current',
    keys: ['Shift', 'F5'],
    keyComboDisplay: 'Shift + F5',
    category: 'Presentación',
    action: 'Presentar desde la diapositiva actual',
    description: 'Proyecta inmediatamente la diapositiva que estás editando para probarla.',
    example: 'Ahorra tiempo probando animaciones de la diapositiva 8 sin pasar por la 1.',
  },
  {
    id: 'sc-black-screen',
    keys: ['b'],
    keyComboDisplay: 'Tecla B',
    category: 'Presentación',
    action: 'Pantalla en negro (en vivo)',
    description: 'Pausa visual durante la presentación para centrar toda la atención en el orador.',
    example: 'Presiona B de nuevo para volver exactamente a tu diapositiva.',
  },
];

export const EXPORT_FORMATS: ExportFormatItem[] = [
  {
    id: 'pptx',
    extension: '.pptx',
    name: 'Presentación de PowerPoint',
    bestFor: 'Seguir editando, colaborar con tu equipo o presentar en vivo con animaciones completas.',
    keepsAnimations: true,
    editable: true,
    steps: [
      'Haz clic en Archivo (esquina superior izquierda).',
      'Selecciona "Guardar como" y elige la carpeta en tu PC o OneDrive.',
      'Verifica que el tipo sea "Presentación de PowerPoint (*.pptx)" y haz clic en Guardar.',
    ],
    warning: 'Si usas fuentes descargadas de internet, activa "Incrustar fuentes en el archivo" en Opciones → Guardar.',
  },
  {
    id: 'pdf',
    extension: '.pdf',
    name: 'Documento PDF',
    bestFor: 'Enviar por correo, WhatsApp, subir a plataformas académicas o imprimir sin que nada se mueva.',
    keepsAnimations: false,
    editable: false,
    steps: [
      'Haz clic en Archivo → Exportar.',
      'Elige "Crear documento PDF/XPS".',
      'Selecciona calidad "Estándar (publicación en línea e impresión)" y presiona Publicar.',
    ],
    warning: 'El PDF no reproduce animaciones ni videos incrustados; cada diapositiva queda fija como una página.',
  },
  {
    id: 'mp4',
    extension: '.mp4',
    name: 'Video Full HD (MP4)',
    bestFor: 'Publicar en YouTube, aulas virtuales, redes sociales o enviar una explicación narrada automática.',
    keepsAnimations: true,
    editable: false,
    steps: [
      'Ve a Archivo → Exportar → Crear un video.',
      'Elige resolución "Full HD (1080p)" para máxima nitidez.',
      'Configura los segundos por diapositiva (o usa tus narraciones grabadas) y pulsa "Crear video".',
    ],
    warning: 'La exportación a video tarda unos minutos según el número de diapositivas y efectos.',
  },
  {
    id: 'ppsx',
    extension: '.ppsx',
    name: 'Presentación directa (Show)',
    bestFor: 'Entregar una exposición lista que se abre de inmediato en pantalla completa al hacer doble clic.',
    keepsAnimations: true,
    editable: false,
    steps: [
      'Haz clic en Archivo → Guardar como.',
      'Despliega el selector de "Tipo" debajo del nombre del archivo.',
      'Elige "Presentación con diapositivas de PowerPoint (*.ppsx)" y guarda.',
    ],
    warning: 'Conserva siempre tu archivo original .pptx por separado por si necesitas hacer cambios después.',
  },
  {
    id: 'png',
    extension: '.png / .jpg',
    name: 'Imágenes de alta resolución',
    bestFor: 'Carruseles de Instagram/LinkedIn, portadas o enviar una lámina puntual como imagen.',
    keepsAnimations: false,
    editable: false,
    steps: [
      'Ve a Archivo → Exportar → Cambiar el tipo de archivo.',
      'Elige "PNG (Formato de gráficos de red portátiles)" para mejor nitidez en textos.',
      'Haz clic en Guardar como y selecciona "Todas las diapositivas" o "Solo esta".',
    ],
    warning: 'Prefiere PNG sobre JPG cuando tus diapositivas tengan texto fino, logotipos o gráficos.',
  },
  {
    id: 'potx',
    extension: '.potx',
    name: 'Plantilla reutilizable',
    bestFor: 'Guardar tus colores, tipografías y diseños maestros para usarlos en futuros proyectos.',
    keepsAnimations: true,
    editable: true,
    steps: [
      'Diseña tu patrón de diapositivas y deja marcadores limpios.',
      'Ve a Archivo → Guardar como → Tipo "Plantilla de PowerPoint (*.potx)".',
      'Cada vez que la abras se creará una presentación nueva sin sobrescribir tu plantilla.',
    ],
    warning: 'Ideal para empresas, docentes y estudiantes que presentan informes frecuentes con la misma identidad.',
  },
];

export const SLIDE_LAYOUTS: SlideLayoutType[] = [
  { id: 'portada', name: 'Portada de impacto', description: 'Título protagonista, subtítulo y autor.' },
  { id: 'contenido', name: 'Título y puntos clave', description: 'Estructura clara con hasta 4–5 viñetas concisas.' },
  { id: 'dos_columnas', name: 'Dos columnas', description: 'Ideal para comparar antes/después o problema/solución.' },
  { id: 'datos', name: 'Dato destacado + gráfico', description: 'Métrica protagonista acompañada de barras visuales.' },
  { id: 'linea_tiempo', name: 'Línea de tiempo', description: 'Secuencia de 3 a 4 hitos o pasos ordenados.' },
  { id: 'cierre', name: 'Cierre y llamado a la acción', description: 'Mensaje final memorable y contacto.' },
];

export const SLIDE_THEMES: SlideTheme[] = [
  {
    id: 'editorial-coral',
    name: 'PowerPoint Editorial',
    bgClass: 'bg-white',
    textClass: 'text-slate-900',
    subTextClass: 'text-slate-600',
    accentHex: '#C43E1C',
    surfaceBg: '#F8FAFC',
  },
  {
    id: 'nocturno-slate',
    name: 'Ejecutivo Nocturno',
    bgClass: 'bg-[#0F172A]',
    textClass: 'text-white',
    subTextClass: 'text-slate-300',
    accentHex: '#F97316',
    surfaceBg: '#1E293B',
  },
  {
    id: 'academico-azul',
    name: 'Académico Cobalto',
    bgClass: 'bg-[#F8FAFC]',
    textClass: 'text-[#0F2942]',
    subTextClass: 'text-slate-600',
    accentHex: '#1D4ED8',
    surfaceBg: '#EFF6FF',
  },
  {
    id: 'verde-estrategia',
    name: 'Sostenible Esmeralda',
    bgClass: 'bg-[#06281E]',
    textClass: 'text-emerald-50',
    subTextClass: 'text-emerald-200/80',
    accentHex: '#10B981',
    surfaceBg: '#0D3B2E',
  },
];

export const BEGINNER_TEMPLATES: {
  id: string;
  name: string;
  category: string;
  themeId: string;
  slide: SlideItem;
}[] = [
  {
    id: 'tpl-portada',
    name: 'Portada Ejecutiva Moderna',
    category: 'Portada',
    themeId: 'editorial-coral',
    slide: {
      id: 'demo-1',
      layout: 'portada',
      title: 'Estrategia Digital 2026',
      subtitle: 'Propuesta de crecimiento y presentación de resultados · Ana Sofía Morales',
      bullets: ['Objetivos claros', 'Métricas reales', 'Plan en 3 fases'],
      accentNote: 'Presentación trimestral',
      transition: 'desvanecer',
      animation: 'aparecer',
    },
  },
  {
    id: 'tpl-proyecto-escolar',
    name: 'Exposición Académica Clara',
    category: 'Educación',
    themeId: 'academico-azul',
    slide: {
      id: 'demo-2',
      layout: 'contenido',
      title: 'Energías Renovables en Latinoamérica',
      subtitle: 'Tres pilares de la transición energética actual',
      bullets: [
        'Energía solar fotovoltaica: costo reducido en 60% en la última década',
        'Energía eólica: liderazgo en parques costeros y de alta montaña',
        'Almacenamiento inteligente: baterías de respaldo para redes locales',
      ],
      accentNote: 'Fuente: Informe Energético Regional',
      transition: 'empujar',
      animation: 'desplazar',
    },
  },
  {
    id: 'tpl-comparacion',
    name: 'Antes vs. Después (Comparativa)',
    category: 'Negocios',
    themeId: 'nocturno-slate',
    slide: {
      id: 'demo-3',
      layout: 'dos_columnas',
      title: 'Transformación de Nuestras Diapositivas',
      subtitle: 'Cómo pasar de saturación de texto a impacto visual',
      bullets: [
        'Antes: párrafos de 15 líneas en fuente 12 pt sin imágenes',
        'Antes: 5 colores distintos y animaciones lentas en cada palabra',
        'Después: máximo 4 ideas clave con tipografía legible de 22 pt',
        'Después: paleta consistente, espacio en blanco y gráficos claros',
      ],
      accentNote: 'Regla 6x6 aplicada',
      transition: 'transformar',
      animation: 'aparecer',
    },
  },
  {
    id: 'tpl-datos',
    name: 'Impacto con Datos y Gráfica',
    category: 'Resultados',
    themeId: 'editorial-coral',
    slide: {
      id: 'demo-4',
      layout: 'datos',
      title: 'Retención del Público con Apoyo Visual',
      subtitle: 'Porcentaje de ideas recordadas después de 48 horas',
      bullets: ['Solo texto hablado: 22%', 'Texto + viñetas: 48%', 'Diseño visual + datos: 84%'],
      accentNote: '+84% de recordación visual',
      transition: 'desvanecer',
      animation: 'zoom',
    },
  },
  {
    id: 'tpl-timeline',
    name: 'Hoja de Ruta en 4 Pasos',
    category: 'Planificación',
    themeId: 'verde-estrategia',
    slide: {
      id: 'demo-5',
      layout: 'linea_tiempo',
      title: 'Plan de Lanzamiento en 4 Semanas',
      subtitle: 'Del borrador inicial a la presentación final aprobada',
      bullets: [
        'Semana 1: Guion y estructura de 5 ideas clave',
        'Semana 2: Diseño de plantilla y paleta visual',
        'Semana 3: Gráficos, imágenes y transiciones',
        'Semana 4: Ensayo con Modo Moderador y exportación',
      ],
      accentNote: 'Cronograma de proyecto',
      transition: 'empujar',
      animation: 'desplazar',
    },
  },
  {
    id: 'tpl-cierre',
    name: 'Cierre Memorable y Contacto',
    category: 'Cierre',
    themeId: 'nocturno-slate',
    slide: {
      id: 'demo-6',
      layout: 'cierre',
      title: '¿Listos para llevar tus ideas al siguiente nivel?',
      subtitle: 'Gracias por tu atención · Espacio abierto para preguntas',
      bullets: ['contacto@aulapowerpoint.edu', 'Material descargable incluido'],
      accentNote: 'Muchas gracias',
      transition: 'desvanecer',
      animation: 'aparecer',
    },
  },
];

export const DEFAULT_FINAL_PROJECT_SLIDES: SlideItem[] = [
  {
    id: 'fp-1',
    layout: 'portada',
    title: 'Mi Proyecto Final en PowerPoint',
    subtitle: 'Presentación profesional diseñada en AULA POWER POINT',
    bullets: ['Diseño limpio', 'Jerarquía visual'],
    accentNote: 'Proyecto de certificación',
    transition: 'desvanecer',
    animation: 'aparecer',
  },
  {
    id: 'fp-2',
    layout: 'contenido',
    title: 'El Reto que Vamos a Resolver',
    subtitle: 'Contexto principal explicado con claridad',
    bullets: [
      'Define el problema central en una frase directa',
      'Presenta un ejemplo concreto que tu audiencia entienda',
      'Evita párrafos extensos: prioriza palabras clave',
    ],
    accentNote: 'Diapositiva de contexto',
    transition: 'empujar',
    animation: 'desplazar',
  },
  {
    id: 'fp-3',
    layout: 'datos',
    title: 'Solución Propuesta y Resultados Clave',
    subtitle: 'Evidencia visual que respalda tu propuesta',
    bullets: [
      'Fase 1 · Diagnóstico: 40%',
      'Fase 2 · Implementación: 75%',
      'Fase 3 · Impacto esperado: 95%',
    ],
    accentNote: 'Indicadores medibles',
    transition: 'transformar',
    animation: 'zoom',
  },
  {
    id: 'fp-4',
    layout: 'cierre',
    title: 'Conclusiones y Próximos Pasos',
    subtitle: 'Resumen accionable y cierre profesional',
    bullets: [
      'Acción inmediata recomendada para la audiencia',
      'Gracias por su atención · Preguntas y respuestas',
    ],
    accentNote: 'Cierre de impacto',
    transition: 'desvanecer',
    animation: 'aparecer',
  },
];

export const LIVE_CLASS_SESSIONS: LiveClassSession[] = [
  {
    id: 'live-1',
    title: 'Diseño de Portadas y Diapositivas de Alto Impacto en Vivo',
    instructor: 'Prof. Valeria Mendoza',
    role: 'Especialista en Comunicación Visual y Microsoft Office',
    schedule: 'En transmisión interactiva · Hoy 19:00 hrs',
    duration: '45 min',
    status: 'En vivo ahora',
    topicSummary:
      'Aprende paso a paso cómo transformar una presentación aburrida llena de texto en un deck visual digno de una conferencia profesional usando guías, contraste y la transición Transformación.',
    agenda: [
      '00:00 — Errores más frecuentes en principiantes',
      '12:00 — Construcción en vivo de una portada 16:9',
      '25:00 — Cómo usar SmartArt y alineación exacta',
      '35:00 — Preguntas de estudiantes y consejos para el Proyecto Final',
    ],
    demoSlides: [
      {
        heading: '1. Empieza siempre por la estructura, no por los efectos',
        points: [
          'Define 1 objetivo claro para toda tu presentación.',
          'Boceta tus 4 a 6 títulos antes de elegir colores.',
          'Cada diapositiva debe responder una sola idea.',
        ],
        highlight: 'Regla del 30%: deja espacio libre para que el diseño respire.',
      },
      {
        heading: '2. Jerarquía tipográfica instantánea',
        points: [
          'Título principal: 36–44 pt en Negrita.',
          'Subtítulo de apoyo: 20–24 pt en tono neutro.',
          'Viñetas: 18–20 pt, máximo 4 a 5 puntos cortos.',
        ],
        highlight: 'Nunca uses texto menor a 16 pt si vas a proyectar en sala.',
      },
      {
        heading: '3. Exportación inteligente según tu público',
        points: [
          'Envío por WhatsApp o correo → Exporta en PDF.',
          'Exposición presencial con animaciones → Guarda en PPTX con fuentes incrustadas.',
          'Publicación en video o clase grabada → Exporta en MP4 1080p.',
        ],
        highlight: 'Lleva siempre un respaldo en PDF en tu celular o USB.',
      },
    ],
  },
  {
    id: 'live-2',
    title: 'Taller Práctico: Comandos Rápidos y Modo Moderador sin Nervios',
    instructor: 'Ing. Mateo Castillo',
    role: 'Instructor Certificado de Productividad Digital',
    schedule: 'Jueves · 18:30 hrs',
    duration: '40 min',
    status: 'Próxima sesión',
    topicSummary:
      'Domina los 15 atajos de teclado más veloces, configura doble pantalla con Notas del Orador y controla el ritmo de tu exposición con teclas en vivo (B, W, Ctrl+L).',
    agenda: [
      'Configuración rápida del Modo Moderador',
      'Rutina de duplicación y alineación con Ctrl+D y Shift',
      'Cómo usar el puntero láser y el zoom en vivo',
    ],
    demoSlides: [
      {
        heading: 'Atajos imprescindibles antes de subir al escenario',
        points: [
          'F5: Inicia desde la portada al instante.',
          'Shift + F5: Prueba la diapositiva actual.',
          'Tecla B: Pausa visual en negro para hablar cara a cara.',
        ],
        highlight: 'Ctrl + L activa el puntero láser rojo en pantalla.',
      },
    ],
  },
  {
    id: 'live-3',
    title: 'Revisión de Proyectos Finales y Preparación para Certificado',
    instructor: 'Prof. Valeria Mendoza',
    role: 'Especialista en Comunicación Visual y Microsoft Office',
    schedule: 'Disponible bajo demanda',
    duration: '35 min',
    status: 'Grabación disponible',
    topicSummary:
      'Recorremos la rúbrica oficial del Proyecto Final de AULA POWER POINT y revisamos ejemplos aprobados con calificación sobresaliente.',
    agenda: [
      'Checklist de los 5 criterios obligatorios de calidad',
      'Cómo variar layouts (Portada, Datos, Dos Columnas, Cierre)',
      'Cómo descargar y verificar tu certificado oficial',
    ],
    demoSlides: [
      {
        heading: 'Los 5 criterios para aprobar tu Proyecto Final (80+ pts)',
        points: [
          'Mínimo 4 diapositivas completas y bien redactadas.',
          'Al menos 2 tipos de diseño (layouts) distintos.',
          'Viñetas concisas y transiciones/animaciones aplicadas con equilibrio.',
        ],
        highlight: 'Al aprobar tus módulos y el proyecto final, tu certificado se desbloquea al instante.',
      },
    ],
  },
];

export const DOWNLOADABLE_MATERIALS: DownloadableMaterial[] = [
  {
    id: 'mat-guia-inicio',
    title: 'Guía Visual: Partes de PowerPoint y Primeros Pasos',
    moduleRef: 'Módulos 1 y 2',
    format: 'Documento imprimible (.html)',
    sizeLabel: 'Guía práctica',
    description:
      'Manual ilustrado con los pasos para abrir PowerPoint, el mapa de las 7 partes de la interfaz y el diccionario de pestañas de la Cinta de Opciones.',
    fileName: 'AULA-POWERPOINT-Guia-Partes-y-Primeros-Pasos.html',
    mimeType: 'text/html;charset=utf-8',
    content: `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Guía Visual — AULA POWER POINT</title><style>body{font-family:system-ui,sans-serif;max-width:820px;margin:40px auto;padding:0 24px;color:#0f172a;line-height:1.6}h1{color:#C43E1C;border-bottom:2px solid #C43E1C;padding-bottom:8px}h2{margin-top:28px;color:#1e293b}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{border:1px solid #cbd5e1;padding:10px;text-align:left}th{background:#f8fafc}</style></head><body><h1>AULA POWER POINT — Guía Visual de Inicio y Partes de la Interfaz</h1><p>Material oficial descargable del curso interactivo AULA POWER POINT.</p><h2>1. Cómo entrar a PowerPoint paso a paso</h2><ol><li>Presiona el botón <strong>Inicio</strong> de Windows o la tecla Windows.</li><li>Escribe <strong>PowerPoint</strong> y haz clic en el icono rojo-naranja con la letra P.</li><li>Elige <strong>Presentación en blanco</strong> para empezar desde cero o selecciona una plantilla limpia.</li><li>Haz clic dentro de los marcadores de posición para escribir tu título y subtítulo.</li><li>Guarda tu archivo desde el inicio con <strong>Ctrl + G</strong> (o Ctrl + S).</li></ol><h2>2. Las 7 partes esenciales de la pantalla</h2><table><tr><th>Parte</th><th>Función principal</th></tr><tr><td>1. Barra de acceso rápido</td><td>Guardar, Deshacer, Rehacer e Iniciar presentación (F5).</td></tr><tr><td>2. Barra de título</td><td>Muestra el nombre de tu archivo y el estado de Autoguardado.</td></tr><tr><td>3. Cinta de opciones</td><td>Pestañas Inicio, Insertar, Diseño, Transiciones, Animaciones y Vista.</td></tr><tr><td>4. Panel de miniaturas</td><td>Lista visual de diapositivas para agregar, mover o duplicar.</td></tr><tr><td>5. Lienzo central</td><td>Área de diseño 16:9 visible para el público.</td></tr><tr><td>6. Notas del orador</td><td>Guion privado visible solo para ti en Modo Moderador.</td></tr><tr><td>7. Barra de estado y Zoom</td><td>Número de lámina, modos de vista y acercamiento.</td></tr></table></body></html>`,
  },
  {
    id: 'mat-atajos',
    title: 'Hoja de Trucos: Todos los Comandos Rápidos de PowerPoint',
    moduleRef: 'Módulo 5',
    format: 'Referencia imprimible (.html)',
    sizeLabel: '12 atajos clave',
    description:
      'Tabla lista para imprimir o tener en tu escritorio con los comandos rápidos de archivo, diapositivas, edición, formato y exposición en vivo.',
    fileName: 'AULA-POWERPOINT-Comandos-Rapidos.html',
    mimeType: 'text/html;charset=utf-8',
    content: `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Comandos Rápidos — AULA POWER POINT</title><style>body{font-family:system-ui,sans-serif;max-width:820px;margin:40px auto;padding:0 24px;color:#0f172a;line-height:1.6}h1{color:#C43E1C}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #cbd5e1;padding:10px;text-align:left}th{background:#fef2ee;color:#9a2b10}kbd{background:#f1f5f9;border:1px solid #94a3b8;border-radius:4px;padding:2px 6px;font-family:monospace;font-weight:700}</style></head><body><h1>Hoja de Trucos: Comandos Rápidos de PowerPoint</h1><p>AULA POWER POINT · Guarda esta guía o imprímela junto a tu teclado.</p><table><tr><th>Atajo</th><th>Categoría</th><th>Acción</th></tr><tr><td><kbd>Ctrl + M</kbd></td><td>Diapositivas</td><td>Insertar nueva diapositiva</td></tr><tr><td><kbd>Ctrl + D</kbd></td><td>Diapositivas</td><td>Duplicar objeto o diapositiva</td></tr><tr><td><kbd>Ctrl + S</kbd> / <kbd>Ctrl + G</kbd></td><td>Archivo</td><td>Guardar cambios</td></tr><tr><td><kbd>Ctrl + Z</kbd></td><td>Edición</td><td>Deshacer última acción</td></tr><tr><td><kbd>Ctrl + Y</kbd></td><td>Edición</td><td>Rehacer acción</td></tr><tr><td><kbd>Ctrl + C</kbd> / <kbd>Ctrl + V</kbd></td><td>Edición</td><td>Copiar y Pegar</td></tr><tr><td><kbd>Ctrl + B</kbd></td><td>Formato</td><td>Aplicar Negrita</td></tr><tr><td><kbd>Ctrl + G</kbd></td><td>Formato</td><td>Agrupar objetos seleccionados</td></tr><tr><td><kbd>F5</kbd></td><td>Presentación</td><td>Iniciar presentación desde el principio</td></tr><tr><td><kbd>Shift + F5</kbd></td><td>Presentación</td><td>Iniciar desde la diapositiva actual</td></tr><tr><td><kbd>Tecla B</kbd> / <kbd>Tecla W</kbd></td><td>Presentación</td><td>Pantalla en negro o blanco durante la charla</td></tr><tr><td><kbd>Ctrl + L</kbd></td><td>Presentación</td><td>Activar puntero láser en vivo</td></tr></table></body></html>`,
  },
  {
    id: 'mat-exportacion',
    title: 'Manual de Formatos de Guardado y Exportación (PPTX, PDF, MP4)',
    moduleRef: 'Módulo 6',
    format: 'Guía práctica (.txt)',
    sizeLabel: '6 formatos',
    description:
      'Cuadro comparativo completo para decidir cuándo exportar a PDF, video MP4, presentación autoejecutable PPSX, imágenes PNG o plantilla POTX.',
    fileName: 'AULA-POWERPOINT-Guia-Guardar-y-Exportar.txt',
    mimeType: 'text/plain;charset=utf-8',
    content: `AULA POWER POINT — MANUAL DE GUARDADO Y EXPORTACIÓN\n=====================================================\n\n1. .PPTX (Presentación estándar editable)\n   - Cuándo usar: para editar, presentar en vivo con animaciones y colaborar.\n   - Consejo: activa "Incrustar fuentes" en Archivo > Opciones > Guardar.\n\n2. .PDF (Documento portátil bloqueado)\n   - Cuándo usar: enviar por correo, WhatsApp o subir a plataformas sin desajustes.\n   - Ruta: Archivo > Exportar > Crear documento PDF/XPS.\n\n3. .MP4 (Video Full HD 1080p)\n   - Cuándo usar: subir a YouTube, aulas virtuales o compartir presentación narrada.\n   - Ruta: Archivo > Exportar > Crear un video.\n\n4. .PPSX (Presentación directa a pantalla completa)\n   - Cuándo usar: abrir directo en proyección al hacer doble clic.\n   - Ruta: Archivo > Guardar como > Tipo: Presentación con diapositivas de PowerPoint.\n\n5. .PNG / .JPG (Imágenes de alta calidad)\n   - Cuándo usar: redes sociales, infografías o compartir láminas sueltas.\n   - Consejo: prefiere PNG para conservar textos nítidos.\n\n6. .POTX (Plantilla maestra reutilizable)\n   - Cuándo usar: guardar tu diseño corporativo o académico para futuros decks.\n`,
  },
  {
    id: 'mat-rubrica',
    title: 'Checklist y Rúbrica del Proyecto Final Certificado',
    moduleRef: 'Proyecto Final',
    format: 'Checklist (.html)',
    sizeLabel: 'Evaluación 100 pts',
    description:
      'Lista de verificación exacta con los 5 criterios que evalúa AULA POWER POINT para aprobar tu presentación final y otorgar el certificado.',
    fileName: 'AULA-POWERPOINT-Rubrica-Proyecto-Final.html',
    mimeType: 'text/html;charset=utf-8',
    content: `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Rúbrica Proyecto Final — AULA POWER POINT</title><style>body{font-family:system-ui,sans-serif;max-width:780px;margin:40px auto;padding:0 24px;color:#0f172a;line-height:1.6}h1{color:#C43E1C}li{margin-bottom:10px}</style></head><body><h1>Rúbrica Oficial del Proyecto Final — AULA POWER POINT</h1><p>Para obtener tu certificado debes aprobar los módulos y alcanzar al menos <strong>80/100 puntos</strong> en tu proyecto final:</p><ul><li><strong>1. Estructura completa (25 pts):</strong> Mínimo 4 diapositivas bien definidas (Portada, Desarrollo, Datos/Solución y Cierre).</li><li><strong>2. Claridad en títulos y subtítulos (20 pts):</strong> Cada diapositiva posee título conciso y subtítulo informativo.</li><li><strong>3. Regla de legibilidad 6x6 (20 pts):</strong> Viñetas breves, directas y sin bloques excesivos de texto.</li><li><strong>4. Variedad visual y coherencia (20 pts):</strong> Uso de al menos 2 layouts distintos con un tema de color armonioso.</li><li><strong>5. Transiciones y animaciones medidas (15 pts):</strong> Efectos profesionales aplicados en las diapositivas sin saturar.</li></ul></body></html>`,
  },
];
