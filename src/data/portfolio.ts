import type {
  ContactLink,
  EducationItem,
  NavItem,
  ProjectItem,
  ServiceItem,
  StandardItem,
  TechBenefitItem,
  WorkflowStage,
} from '../types/portfolio';

export const BRAND = {
  name: 'Gotei Code - Web Design & Development',
  shortMark: 'Gotei Code',
  tagline: 'Web Design & Development',
  ownerName: 'Matias Luna',
  ownerBio: 'Desarrollador web 100% personalizado - Estudiante en Analista de Sistemas',
  avatarImage: './avatar.jpg',
  role: 'Programador Vibecoder · Desarrollador Web a Medida',
  location: 'Santa Fe, Argentina',
  heroTitle: 'Diseño y Desarrollo de diseños web',
  heroDescription:
    'Soy programador vibecoder: combino velocidad asistida por agentes de ia, con análisis de requerimientos previo, arquitectura ordenada en TypeScript + React + MUI y acompañamiento técnico continuo después del lanzamiento.',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Stack', href: '#stack' },
  { label: 'Formación', href: '#formacion' },
  { label: 'Contacto', href: '#contacto' },
];

export const HERO_METRICS = [
  { value: '100%', label: 'Servicio personalizado' },
  { value: 'Backups', label: 'Diarios automatizados' },
  { value: 'Mensual', label: 'Mantenimiento y soporte' },
  { value: 'TS + React', label: 'Stack moderno con MUI' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'requirements',
    title: 'Análisis de Requerimientos',
    description:
      'Antes de escribir una sola línea de código, hacemos un relevamiento completo con cada cliente para entender objetivos, flujos y prioridades reales del negocio.',
    highlights: [
      'Definición clara de alcance y criterios de aceptación',
      'Documentación previa (specs y roadmap)',
      'Alineación de tiempos y entregables sin sorpresas',
    ],
    iconName: 'analytics',
  },
  {
    id: 'web-dev',
    title: 'Desarrollo Web a Medida',
    description:
      'Construcción de sitios institucionales y aplicaciones web modernas, rápidas y responsivas, pensadas específicamente para la identidad y necesidad de cada empresa.',
    highlights: [
      'Interfaces limpias con TypeScript, React y MUI',
      'Diseño adaptable a celulares, tablets y escritorio',
      'Enfoque en usabilidad y accesibilidad (WCAG 2.2 AA)',
    ],
    iconName: 'code',
  },
  {
    id: 'maintenance',
    title: 'Mantenimiento Mensual y Correcciones',
    description:
      'El proyecto no termina cuando se publica. Ofrezco acompañamiento mensual para resolver incidencias, actualizar contenidos y sumar mejoras evolutivas.',
    highlights: [
      'Correcciones ágiles y monitoreo continuo',
      'Actualizaciones preventivas y de seguridad',
      'Evolución del sitio según el crecimiento del cliente',
    ],
    iconName: 'build',
  },
  {
    id: 'corporate-email',
    title: 'Correos Corporativos',
    description:
      'Administración integral de cuentas de correo con dominio propio para proyectar una imagen profesional y garantizar la entrega confiable de cada mensaje.',
    highlights: [
      'Alta, baja y configuración de casillas empresariales',
      'Configuración técnica de DNS y seguridad básica',
      'Soporte directo al equipo del cliente',
    ],
    iconName: 'email',
  },
  {
    id: 'daily-backups',
    title: 'Copias de Seguridad (Backups Diarios)',
    description:
      'Resguardo diario automatizado de los sitios y datos clave para reducir al mínimo cualquier riesgo ante errores, fallas o imprevistos técnicos.',
    highlights: [
      'Backups diarios programados',
      'Plan de recuperación rápida ante incidentes',
      'Continuidad operativa y tranquilidad para la empresa',
    ],
    iconName: 'backup',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cebym',
    name: 'Laboratorio CEBYM',
    domain: 'cebymlab.com.ar',
    url: 'https://cebymlab.com.ar',
    category: 'Salud · Centro Bioquímico Molecular',
    status: 'Finalizado',
    previewImage: './previews/cebymlab.png',
    previewAlt: 'Vista previa del sitio web de Laboratorio CEBYM (cebymlab.com.ar)',
    summary:
      'Sitio web oficial del Laboratorio CEBYM en Santa Fe, Argentina. Presentación clara e institucional de sus áreas de análisis clínicos, hematología, hemostasia, infectología, oncohematología y biología molecular.',
    role: 'Desarrollo web y administración técnica continua',
    deliverables: [
      'Desarrollo y publicación del sitio web',
      'Mantenimiento mensual y correcciones',
      'Administración de correos corporativos',
      'Copias de seguridad (backups diarios)',
    ],
    tags: ['Institucional', 'Mantenimiento mensual', 'Correos corporativos', 'Backups diarios'],
    accentKey: 'primary',
  },
  {
    id: 'rutaligera',
    name: 'Ruta Ligera',
    domain: 'rutaligera.com',
    url: 'https://rutaligera.com',
    category: 'Educación & Viajes · Intercambios Culturales',
    status: 'Finalizado',
    previewImage: './previews/rutaligera.png',
    previewAlt: 'Vista previa del sitio web de Ruta Ligera (rutaligera.com)',
    summary:
      'Plataforma enfocada en experiencias de voluntariado e intercambios culturales en distintos destinos internacionales como Costa Rica, Brasil, Sudáfrica y Nicaragua.',
    role: 'Desarrollo web y soporte evolutivo',
    deliverables: [
      'Implementación web orientada a conversión',
      'Mantenimiento mensual y ajustes continuos',
      'Administración técnica y soporte',
      'Copias de seguridad (backups diarios)',
    ],
    tags: ['Plataforma web', 'Mantenimiento mensual', 'Soporte continuo', 'Backups diarios'],
    accentKey: 'secondary',
  },
];

export const TECH_BENEFITS: TechBenefitItem[] = [
  {
    id: 'typescript',
    name: 'TypeScript',
    subtitle: 'JavaScript con tipado estático estricto',
    whatItIs:
      'Es una evolución de JavaScript que agrega tipos de datos explícitos y validación antes de ejecutar el código. En nuestros proyectos se utiliza en modo estricto (strict: true).',
    benefits: [
      'Detecta errores antes de que el sitio llegue al usuario final',
      'Hace el código mucho más fácil de leer, escalar y mantener',
      'Permite realizar cambios y mejoras sin romper funciones existentes',
      'Facilita la incorporación de nuevos desarrolladores al proyecto',
    ],
    businessImpact: 'Menos fallos en producción y menores costos de mantenimiento a mediano plazo.',
    badge: 'Calidad & Seguridad',
  },
  {
    id: 'react',
    name: 'React',
    subtitle: 'Biblioteca líder para interfaces modulares',
    whatItIs:
      'Es la tecnología estándar de la industria para construir interfaces web divididas en componentes reutilizables, reactivos y fáciles de actualizar.',
    benefits: [
      'Navegación fluida e instantánea sin recargas bruscas de página',
      'Componentes reutilizables que evitan duplicar trabajo',
      'Fácil integración con APIs, formularios y paneles administrativos',
      'Gran comunidad y soporte empresarial a largo plazo',
    ],
    businessImpact: 'Mejor experiencia de usuario y entregas más rápidas al sumar nuevas funciones.',
    badge: 'Velocidad & Escalabilidad',
  },
  {
    id: 'mui',
    name: 'MUI (Material UI)',
    subtitle: 'Sistema de componentes UI profesional',
    whatItIs:
      'Es una biblioteca de componentes de interfaz probados en producción que permite centralizar colores, tipografías y espaciados en un único tema (Design System).',
    benefits: [
      'Identidad visual consistente en cada pantalla y botón',
      'Adaptación nativa a pantallas móviles, tablets y escritorio',
      'Cumplimiento base de accesibilidad (WCAG 2.2 AA)',
      'Acelera drásticamente el diseño y evita estilos desordenados',
    ],
    businessImpact: 'Imagen corporativa sólida y consistente con menor tiempo de desarrollo.',
    badge: 'Diseño & Consistencia',
  },
];

export const COMPLEMENTARY_STACK = [
  'Vite',
  'TanStack Query',
  'React Hook Form + Zod',
  'Go (chi + sqlc)',
  'Node (Fastify)',
  'MariaDB / MySQL LTS',
  'Docker Compose',
  'Caddy',
  'API REST / OpenAPI',
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'po',
    step: '01',
    role: 'PO',
    title: 'Producto y Requerimientos',
    description: 'Relevamiento con el cliente, definición del roadmap, especificaciones claras y criterios de aceptación.',
    artifact: 'Spec + Roadmap',
  },
  {
    id: 'ux',
    step: '02',
    role: 'UX',
    title: 'Diseño y Flujos UI',
    description: 'Design thinking, flujos de usuario, arquitectura visual y componentes coherentes con theme centralizado MUI.',
    artifact: 'Flujo + Theme MUI',
  },
  {
    id: 'dba',
    step: '03',
    role: 'DBA',
    title: 'Datos y Migraciones',
    description: 'Cuando el proyecto requiere persistencia: modelado eficiente (MariaDB/MySQL lean), índices y migraciones versionadas.',
    artifact: 'Esquema + Migrations',
  },
  {
    id: 'dev',
    step: '04',
    role: 'Dev',
    title: 'Implementación',
    description: 'Desarrollo modular en React + TypeScript + MUI y backend en Go o Node (Fastify), estrictamente alineado al spec.',
    artifact: 'Código tipado',
  },
  {
    id: 'guardian',
    step: '05',
    role: 'Guardian',
    title: 'Revisión de Integridad',
    description: 'Gate de calidad, seguridad y anti-sobrescritura: validación de entradas, secretos por env y cambios mínimos.',
    artifact: 'APROBADO',
  },
];

export const ENGINEERING_STANDARDS: StandardItem[] = [
  {
    title: 'Código limpio y modular',
    detail: 'Un componente por archivo, funciones con una sola responsabilidad y TypeScript en modo estricto.',
  },
  {
    title: 'Seguridad desde el diseño',
    detail: 'Validación en backend, consultas SQL parametrizadas, headers de seguridad (CSP, HSTS) y cero secretos en el repositorio.',
  },
  {
    title: 'Cambios seguros y trazables',
    detail: 'Ediciones localizadas sin sobrescrituras masivas, decisiones documentadas en ADRs y commits atómicos.',
  },
  {
    title: 'Base de datos eficiente',
    detail: 'Prioridad en bajo consumo de recursos con MariaDB/MySQL lean, contenedores aislados con Docker Compose y proxy Caddy.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'davinci',
    institution: 'Escuela Da Vinci',
    location: 'Argentina (Primera Escuela de Arte Multimedial)',
    degree: 'Analista en Sistemas',
    period: 'En curso',
    status: 'Cursando actualmente',
    description:
      'Formación orientada al análisis de sistemas, diseño de soluciones informáticas, arquitectura de software, bases de datos y gestión integral de proyectos tecnológicos.',
    highlights: [
      'Análisis y levantamiento de requerimientos',
      'Diseño lógico y modelado de sistemas',
      'Enfoque práctico orientado a empresas',
    ],
  },
  {
    id: 'ies',
    institution: 'IES — Instituto de Estudios Superiores',
    location: 'Santa Fe, Argentina',
    degree: 'Desarrollo de Software',
    period: '1 año cursado',
    status: 'Base sólida completada',
    description:
      'Primer año completo de la carrera de Desarrollo de Software en institución privada de Santa Fe, consolidando los fundamentos de programación, lógica y resolución de problemas.',
    highlights: [
      'Fundamentos de programación estructurada',
      'Lógica algorítmica y resolución de problemas',
      'Primeros pasos en desarrollo web y software',
    ],
  },
];

// Reemplazá estos valores por tus datos reales de contacto antes de publicar.
export const CONTACT_LINKS: ContactLink[] = [
  {
    id: 'email',
    label: 'Email de Contacto',
    value: 'devmatiluna22@gmail.com',
    href: 'mailto:devmatiluna22@gmail.com',
    note: 'Escribime para coordinar una reunión o análisis inicial.',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/matiluna22',
    href: 'https://github.com/matiluna22',
    note: 'Repositorios, código y despliegue gratuito en GitHub Pages.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'https://www.linkedin.com/in/matias-luna-03a576459/',
    href: 'https://linkedin.com',
    note: 'Perfil profesional para empresas y recruiters.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+54 9 342 440-0441',
    href: 'https://wa.me/5493424400441',
    note: 'Escribime directo por WhatsApp para coordinar una consulta.',
  },
];
