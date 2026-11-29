/* ============================================================
   TODO EL CONTENIDO DEL PORTAFOLIO VIVE AQUÍ.
   Edita solo este archivo para cambiar textos, proyectos, etc.
   Los valores marcados con [ ] son placeholders — reemplázalos.
   ============================================================ */

// con Vite es la base del sitio; fuera de Vite (la función api/chat.js, los
// tests) import.meta.env no existe y se usa la raíz
const BASE = import.meta.env?.BASE_URL ?? '/'

export const identity = {
  nombre: 'Yair',
  apellido: 'Vergara',
  rol: 'Desarrollador de Software',
  especialidad: 'Full-Stack',
  handle: '@yair.dev',
  descripcion:
    'Construyo aplicaciones web para resolver problemas de gestión, desde plataformas académicas hasta sistemas de citas e historiales clínicos.',
  disponible: 'Disponible para proyectos',
  cv: '#', // ruta a tu CV en /public, ej: '/cv-yair.pdf' — mientras valga '#' el botón de descarga se oculta
  foto: `${BASE}foto.webp`,
  stackHero: ['React', 'TypeScript', 'Laravel', 'Node.js', 'MySQL', 'Three.js'],
}

export const zones = [
  { id: 'z01', code: 'Z-01', name: 'Recepción' },
  { id: 'z02', code: 'Z-02', name: 'Perfil' },
  { id: 'z03', code: 'Z-03', name: 'Capacidades' },
  { id: 'z04', code: 'Z-04', name: 'Expedientes' },
  { id: 'z05', code: 'Z-05', name: 'Fuera de horario' },
  { id: 'z06', code: 'Z-06', name: 'Contacto' },
]

export const perfil = {
  titulo: 'Detrás de la credencial',
  parrafos: [
    'Soy un desarrollador apasionado por crear soluciones que resuelven problemas reales. Empecé por curiosidad y me quedé por el oficio: entender un problema, desarmarlo y construir algo que funcione de verdad.',
    'Me muevo con la misma comodidad en una consulta SQL que en una animación de entrada. Creo que el detalle no es un lujo — es lo que separa un producto usable de uno que la gente disfruta usar.',
  ],
  stats: [
    { n: '+2', l: 'Años construyendo' },
    { n: '20+', l: 'Proyectos entregados' },
    { n: '100%', l: 'Compromiso' },
    { n: '∞', l: 'Por aprender' },
  ],
}

export const capacidades = [
  { titulo: 'Frontend', nivel: 92, ejemplo: 'Construí este portafolio con React y una interfaz adaptable a pantallas pequeñas.', items: ['React', 'Interfaces responsive', 'Componentes reutilizables', 'TypeScript', 'Consumo de APIs'] },
  { titulo: 'Backend', nivel: 85, ejemplo: 'En Sistema Escolar trabajé con roles y permisos para separar los accesos de cada usuario.', items: ['Laravel', 'Roles y permisos', 'APIs REST', 'Node.js', 'Lógica de negocio en servidor'] },
  { titulo: 'Datos', nivel: 80, ejemplo: 'En VetWilling relacioné pacientes, citas e historiales clínicos.', items: ['MySQL', 'Modelado relacional', 'Consultas optimizadas', 'PostgreSQL'] },
  { titulo: 'Infraestructura', nivel: 70, ejemplo: 'Este portafolio ejecuta pruebas y compila antes de publicar en GitHub Pages.', items: ['Git', 'Despliegues en Vercel', 'Docker', 'Integración continua'] },
  { titulo: 'Interfaz', nivel: 78, ejemplo: 'En el archivo diseñé filtros y fichas para facilitar la exploración de proyectos.', items: ['Figma', 'Diseño responsive', 'Accesibilidad', 'Prototipado UI/UX'] },
  { titulo: 'Movimiento', nivel: 74, ejemplo: 'En este portafolio usé Three.js para la credencial y GSAP para coordinar animaciones con el desplazamiento.', items: ['GSAP', 'Animaciones de scroll', 'Three.js', 'Framer Motion'] },
]

/* Los 3 primeros aparecen destacados en la home. Todos aparecen en /expedientes.
   imagen: ruta a una captura del proyecto en /public (ej. '/proyectos/sistema-escolar.webp').
   Si se deja vacío, se usa el degradado de `tono` como placeholder. */
export const expedientes = [
  {
    slug: 'sistema-escolar',
    evidencia: { ruta: '/proyectos/sistema-escolar', etiqueta: 'Caso de estudio' },
    nombre: 'Sistema Escolar',
    anio: '2024',
    estado: 'live',
    categoria: 'Plataforma',
    resumen: 'Gestión académica completa con roles, evaluaciones, asistencia y reportes en tiempo real.',
    problema:
      'La institución llevaba evaluaciones, asistencia y reportes en sistemas o planillas desconectadas entre sí, sin un control de acceso claro según el rol de cada usuario (docente, administrativo, directivo).',
    resultado: 'Cada rol puede consultar sus evaluaciones, asistencia y reportes desde la plataforma.',
    stack: ['Laravel', 'MySQL', 'Vue.js'],
    imagen: `${BASE}proyectos/sistema-escolar.webp`,
    tono: ['#3B1D8F', '#7C3AED'],
    demo: '#',
    repo: 'https://github.com/yairV1/sistema-escolar',
    arquitectura: [
      'Backend monolítico en Laravel con capas de servicio',
      'Autenticación por roles y permisos granulares',
      'Reportes generados en cola con jobs asíncronos',
    ],
    aprendizajes: [
      'Modelar permisos sin acoplar la lógica de negocio',
      'Optimizar consultas N+1 en listados grandes',
      'Diseñar para usuarios no técnicos',
    ],
  },
  {
    slug: 'vetwilling',
    evidencia: { ruta: '/proyectos/vetwilling', etiqueta: 'Demo interactiva' },
    nombre: 'VetWilling',
    anio: '2024',
    estado: 'live',
    categoria: 'Plataforma',
    resumen: 'Sistema veterinario para pacientes, citas, historias clínicas e inventario de insumos.',
    problema:
      'La clínica agendaba citas y llevaba el historial clínico de cada paciente por separado, sin control de solapamiento de horarios ni visibilidad del inventario de insumos médicos disponible.',
    resultado: 'La clínica puede detectar cruces de citas, consultar el historial por paciente y recibir alertas de inventario.',
    stack: ['Laravel', 'MySQL', 'Alpine.js'],
    imagen: `${BASE}proyectos/vetwilling.webp`,
    tono: ['#0E3B4C', '#22D3EE'],
    demo: '#',
    repo: '#',
    arquitectura: [
      'Historias clínicas versionadas por consulta',
      'Agenda con validación de solapamiento de citas',
      'Módulo de inventario con alertas de stock',
    ],
    aprendizajes: [
      'Estructurar datos médicos sin perder trazabilidad',
      'Validaciones de negocio complejas en el servidor',
    ],
  },
  {
    slug: 'bordados-web',
    nombre: 'Bordados Web',
    anio: '2023',
    estado: 'live',
    categoria: 'E-commerce',
    resumen: 'Tienda en línea para venta de productos personalizados con configurador de bordado.',
    problema:
      'El negocio vendía productos con bordado personalizado pero no tenía forma de mostrar en línea cómo quedaría cada diseño antes de la compra, ni de centralizar la gestión de pedidos.',
    resultado: 'El cliente puede previsualizar su personalización y el negocio puede gestionar los pedidos desde un panel.',
    stack: ['PHP', 'MySQL', 'JavaScript'],
    imagen: '',
    tono: ['#4A1060', '#DB2777'],
    demo: '#',
    repo: '#',
    arquitectura: [
      'Carrito persistente en sesión y base de datos',
      'Configurador de personalización con vista previa',
      'Panel de administración de pedidos',
    ],
    aprendizajes: ['Manejo de estado de carrito sin framework', 'Flujos de pago y estados de pedido'],
  },
  {
    slug: 'gestor-tareas',
    nombre: 'Gestor de Tareas',
    anio: '2023',
    estado: 'arch',
    categoria: 'Herramienta',
    resumen: 'Aplicación de organización personal con recordatorios, etiquetas y estadísticas de hábitos.',
    problema:
      'Las listas de tareas genéricas no mostraban recordatorios programados ni daban ninguna visibilidad sobre el progreso de un hábito a lo largo del tiempo.',
    resultado: 'Los usuarios pueden programar recordatorios y consultar estadísticas de sus hábitos.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    imagen: '',
    tono: ['#101A3A', '#8B5CF6'],
    demo: '#',
    repo: '#',
    arquitectura: ['API REST con Express', 'Estado global en cliente', 'Notificaciones programadas'],
    aprendizajes: ['Diseño de API pensando en el cliente', 'Manejo de zonas horarias'],
  },
  {
    slug: 'portafolio-3d',
    nombre: 'Este portafolio',
    anio: '2026',
    estado: 'live',
    categoria: 'Experimento',
    resumen: 'Experiencia 3D con física real, scroll cinematográfico y un concepto de credencial de acceso.',
    problema:
      'Un portafolio que solo lista tecnologías no demuestra qué tan bien se dominan — necesitaba que la propia interacción (física, render 3D, animación) fuera la prueba de lo que sé construir.',
    resultado: 'El visitante puede explorar el trabajo por proyecto y usar el sitio con una credencial estática si el navegador no inicia el 3D.',
    stack: ['React', 'Three.js', 'GSAP'],
    imagen: '',
    tono: ['#1B1140', '#C4B5FD'],
    demo: 'https://yairv1.github.io/Portafolio_profesional/',
    repo: 'https://github.com/yairV1/Portafolio_profesional',
    arquitectura: [
      'Física de cuerpo rígido con Rapier para el carné',
      'Scroll suavizado con Lenis sincronizado con GSAP',
      'Texturas del carné dibujadas en runtime con canvas',
    ],
    aprendizajes: [
      'Presupuesto de rendimiento en escenas 3D',
      'Degradación elegante en dispositivos limitados',
    ],
  },
]

export const fueraDeHorario = [
  { k: 'H-01', t: 'Videojuegos', d: 'Estrategia y mundos abiertos. Buena parte de mi interés por los sistemas empezó ahí.' },
  { k: 'H-02', t: 'Música', d: 'Casi nunca programo en silencio. La playlist cambia según lo que esté construyendo.' },
  { k: 'H-03', t: 'Lectura', d: 'Tecnología, ciencia ficción y libros sobre cómo se construyen las cosas.' },
  { k: 'H-04', t: 'Deporte', d: 'Salir a moverme es lo que desbloquea los problemas que no salen frente a la pantalla.' },
  { k: 'H-05', t: 'Viajar', d: 'Cambiar de contexto siempre me devuelve ideas que no aparecen en el escritorio.' },
  { k: 'H-06', t: 'Trastear', d: 'Proyectos pequeños sin objetivo comercial, solo por ver si funcionan.' },
]

export const contacto = {
  email: 'yandrey2007@gmail.com',
  telefono: '+57 321 256 9376',
  ubicacion: 'Guaduas, Cundinamarca',
  web3formsKey: '56505350-989a-4b4a-8b63-1118e8b83bf4',
  redes: [
    { n: 'GitHub', u: 'https://github.com/yairV1' },
    { n: 'LinkedIn', u: 'https://www.linkedin.com/in/yair-vergara-163043309/' },
  ],
}
