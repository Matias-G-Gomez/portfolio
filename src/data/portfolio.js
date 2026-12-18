
export const profile = {
  name: 'Matías Germán Gómez',
  role: 'Desarrollador Full Stack Jr.',
  focus: 'Full stack y backend con React, Node.js, Java y Spring Boot',
  location: 'Quilmes, Buenos Aires, Argentina',
  summary: [
    'Soy Técnico Universitario en Desarrollo de Software (UADE, 2026) y curso la Licenciatura en Gestión de Tecnología de la Información. Desarrollé proyectos full stack, backend y mobile con APIs REST, autenticación con JWT, bases de datos SQL y NoSQL, tests automatizados, Git y Docker.',
    'Busco sumarme como Desarrollador Junior a un equipo de desarrollo para aportar código prolijo y mantenible y crecer junto a profesionales con experiencia. Me apropio de mis desafíos, aprendo rápido y disfruto trabajar en equipo.',
  ],
  email: 'matiasggomez2001@gmail.com',
  github: 'https://github.com/Matias-G-Gomez',
  // Cuando cambies tu URL personalizada de LinkedIn, reemplazala acá.
  linkedin: 'https://www.linkedin.com/in/matias-german-gomez/',
  cv: 'CV_Matias_German_Gomez_Desarrollador.pdf',
}

// Cada proyecto puede tener código, demo e imagen

export const projects = [
  {
    title: 'EstoyBien, app de detección de caídas',
    description:
      'App Android para adultos mayores y personas con movilidad reducida. Detecta caídas con el acelerómetro y el giroscopio, incluso con la app cerrada, y pregunta "¿Estás bien?". Si la persona no responde o pide ayuda, avisa sola a sus contactos de emergencia por SMS y llamada con la ubicación, sin depender de internet. Proyecto en equipo de 3, donde me encargué de la arquitectura (MVVM, casos de uso e inyección de dependencias con Hilt), la interfaz y la integración. Tiene 211 tests unitarios, tests de UI, CI con GitHub Actions y pruebas en un celular real.',
    stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Hilt', 'Room', 'Coroutines', 'JUnit', 'GitHub Actions'],
    repo: 'https://github.com/Matias-G-Gomez/estoybien-app',
    demo: 'https://github.com/Matias-G-Gomez/estoybien-app/releases/latest',
    demoLabel: 'Descargar APK',
    image: '/projects/estoybien/pantallas.jpg',
  },
  {
    title: 'Plataforma de Datos Multimodelo',
    description:
        'Red profesional estilo LinkedIn construida sobre cuatro bases de datos: PostgreSQL para los datos de negocio, MongoDB para publicaciones con comentarios embebidos, Redis para rankings y Neo4j para la red de conexiones. Incluye una aplicación de consola que las sincroniza y un panel web con 7 casos de uso analíticos.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis', 'Neo4j', 'Docker'],
    repo: 'https://github.com/Matias-G-Gomez/Multidb-LinkedIn-UADE-Ingenieria-Datos-2',
    demo: 'https://red-profesional-multimodelo.onrender.com/',
    image: '/projects/multimodelo/panel.png',
  },

  {
    title: 'Sistema de Gestión de Turnos Médicos',
    description:
      'Aplicación web full stack para un consultorio de traumatología. Los pacientes piden turnos online y el personal los gestiona desde un panel con inicio de sesión JWT, permisos por rol, confirmación y cancelación de turnos, gestión de obras sociales y avisos automáticos por email.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Material UI'],
    repo: 'https://github.com/Matias-G-Gomez/Medical-Appointment-System',
    demo: 'https://medical-appointment-system-rosy.vercel.app/admin',
    image: '/projects/turnos-medicos/panel.png',
  },
  {
    title: 'Sistema de Planificación de Rutas',
    description:
      'Aplicación que modela lugares de Buenos Aires como un grafo en Neo4j y resuelve rutas, redes mínimas e itinerarios con 11 algoritmos, entre ellos Dijkstra, BFS, DFS, Prim, Kruskal y Branch and Bound. Tiene un backend en Spring Boot con API REST y una interfaz web que dibuja cada resultado sobre el mapa.',
    stack: ['Java', 'Spring Boot', 'Neo4j', 'API REST', 'JavaScript'],
    repo: 'https://github.com/Matias-G-Gomez/progra3-tpo-rutas',
    demo: 'https://planificador-rutas-036d.onrender.com/',
    image: '/projects/planificacion-rutas/dijkstra.png',
  },
]

export const experience = [
  {
    role: 'Administrativo y Atención al Cliente',
    company: 'Inmobiliaria en Quilmes',
    period: 'Oct 2024 – Mar 2025',
    mode: 'Presencial',
    tasks: [
      'Atención de clientes y acompañamiento en visitas a departamentos, casas y locales.',
      'Gestión y publicación de propiedades en venta y alquiler en Mercado Libre.',
      'Creación de contenido para redes sociales, con publicaciones y reels para promocionar propiedades.',
      'Cobro de alquileres y seguimiento administrativo de las propiedades.',
    ],
  },
  {
    role: 'Pasante de Soporte Técnico',
    company: 'GAOTEK',
    period: 'Mar 2024 – Sep 2024',
    mode: 'Remoto',
    tasks: [
      'Seguimiento, análisis y documentación de incidencias técnicas hasta su resolución.',
      'Control de calidad y validación de información en plataformas web antes de su publicación.',
      'Desarrollo y entrega de páginas web en WordPress según estándares definidos.',
      'Coordinación de tareas con equipos internacionales distribuidos.',
    ],
  },
]

export const education = [
  {
    degree: 'Técnico Universitario en Desarrollo de Software',
    school: 'UADE',
    progress: 100,
    status: 'Egresado',
    detail: 'Diciembre 2026 · Título en trámite',
  },
  {
    degree: 'Licenciatura en Gestión de Tecnología de la Información',
    school: 'UADE',
    progress: 65,
    detail: 'En curso',
  },
]

export const skills = [
  { group: 'Lenguajes', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'Kotlin', 'SQL'] },
  { group: 'Frontend', items: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Vite'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Spring Boot', 'APIs REST', 'JWT'] },
  { group: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Redis', 'Neo4j', 'Cassandra'] },
  { group: 'Mobile', items: ['Kotlin', 'Jetpack Compose', 'Room', 'Hilt'] },
  { group: 'Herramientas', items: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Postman', 'Jira', 'VS Code', 'IntelliJ IDEA'] },
  { group: 'Datos y calidad', items: ['Apache Spark', 'Jupyter', 'JUnit', 'Testing manual', 'Validación funcional'] },
]

export const certifications = [
  { name: 'Testing QA Manual', issuer: 'Coderhouse', year: 2025 },
  { name: 'Python para Análisis de Datos', issuer: 'EducaciónIT', year: 2024 },
  { name: 'Introducción a Bases de Datos y SQL', issuer: 'EducaciónIT', year: 2023 },
]

export const languages = [
  { name: 'Inglés', level: 'Intermedio' },
  { name: 'Alemán', level: 'Básico' },
]
