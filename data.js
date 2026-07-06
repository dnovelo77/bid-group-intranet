// Datos de ejemplo para el prototipo de intranet

const EMPLOYEES = [
  { id: 1, name: "Ava Martinez", role: "Directora General", dept: "Ejecutivo", email: "ava.martinez@bidgroup.com", location: "Nueva York", manager: null, avatar: "AM" },
  { id: 2, name: "Liam Chen", role: "VP de Ingeniería", dept: "Ingeniería", email: "liam.chen@bidgroup.com", location: "Remoto", manager: 1, avatar: "LC" },
  { id: 3, name: "Sofia Rossi", role: "VP de Personas", dept: "RRHH", email: "sofia.rossi@bidgroup.com", location: "Nueva York", manager: 1, avatar: "SR" },
  { id: 4, name: "Noah Kim", role: "VP de Ventas", dept: "Ventas", email: "noah.kim@bidgroup.com", location: "Chicago", manager: 1, avatar: "NK" },
  { id: 5, name: "Maya Patel", role: "Gerente de Ingeniería", dept: "Ingeniería", email: "maya.patel@bidgroup.com", location: "Remoto", manager: 2, avatar: "MP" },
  { id: 6, name: "Ethan Brooks", role: "Ingeniero de Software", dept: "Ingeniería", email: "ethan.brooks@bidgroup.com", location: "Austin", manager: 5, avatar: "EB" },
  { id: 7, name: "Grace Lee", role: "Ingeniera de Software", dept: "Ingeniería", email: "grace.lee@bidgroup.com", location: "Remoto", manager: 5, avatar: "GL" },
  { id: 8, name: "Oliver Diaz", role: "Socio de Negocio de RRHH", dept: "RRHH", email: "oliver.diaz@bidgroup.com", location: "Nueva York", manager: 3, avatar: "OD" },
  { id: 9, name: "Isabella Wong", role: "Ejecutiva de Cuentas", dept: "Ventas", email: "isabella.wong@bidgroup.com", location: "Chicago", manager: 4, avatar: "IW" },
  { id: 10, name: "Lucas Ferreira", role: "Especialista de Soporte TI", dept: "TI", email: "lucas.ferreira@bidgroup.com", location: "Nueva York", manager: 1, avatar: "LF" },
  { id: 11, name: "Chloe Anderson", role: "Diseñadora de Producto", dept: "Diseño", email: "chloe.anderson@bidgroup.com", location: "Remoto", manager: 2, avatar: "CA" },
  { id: 12, name: "Mateo Silva", role: "Gerente de Marketing", dept: "Marketing", email: "mateo.silva@bidgroup.com", location: "Chicago", manager: 1, avatar: "MS" },
];

const NEWS = [
  {
    id: 1,
    title: "Resumen de la Reunión General del Q3: Crecimiento Récord y Lanzamiento de Nuevo Producto",
    author: "Ava Martinez",
    date: "2026-07-01",
    category: "Empresa",
    excerpt: "Gracias a todos los que se unieron a la reunión general de esta semana. Aquí están los aspectos más destacados, las métricas clave y lo que viene para el Q4.",
    body: "Gracias a todos los que se unieron a la reunión general de esta semana. Cerramos el Q3 con un crecimiento del 23% en ingresos respecto al trimestre anterior, impulsado en gran parte por el lanzamiento de nuestro nuevo módulo de analítica. Ingeniería lanzó 14 funcionalidades principales, Soporte mantuvo la satisfacción de clientes por encima del 96%, y Ventas cerró el trato empresarial más grande hasta la fecha. De cara al Q4, nos enfocaremos en la expansión internacional y en fortalecer la incorporación de clientes. Las diapositivas y la grabación completa están disponibles en la Wiki, en Empresa > Archivo de Reuniones Generales.",
  },
  {
    id: 2,
    title: "Nuevo Beneficio de Bienestar: Días de Salud Mental",
    author: "Sofia Rossi",
    date: "2026-06-27",
    category: "RRHH",
    excerpt: "A partir de este mes, todos los empleados de tiempo completo tendrán 4 días de bienestar adicionales al año, sin necesidad de justificación.",
    body: "A partir de este mes, todos los empleados de tiempo completo tendrán 4 días de bienestar adicionales al año, sin necesidad de justificación, además de las vacaciones existentes. Estos se pueden tomar con un solo clic desde la sección de Tiempo Libre, sin necesidad de aprobación del gerente, solo avisando a tu equipo. Consulta la página de Beneficios en la Wiki para más detalles.",
  },
  {
    id: 3,
    title: "Actualización de Wi-Fi de Oficina Este Fin de Semana",
    author: "Lucas Ferreira",
    date: "2026-06-25",
    category: "TI",
    excerpt: "TI actualizará el hardware de red en la oficina de Nueva York el sábado de 9am a 2pm. Se esperan interrupciones breves.",
    body: "TI actualizará el hardware de red en la oficina de Nueva York este sábado de 9am a 2pm. Es posible que experimentes interrupciones breves de Wi-Fi durante este período. La VPN y el correo electrónico no se verán afectados. Contacta al Soporte de TI si notas algún problema después.",
  },
  {
    id: 4,
    title: "Démosle la Bienvenida a Nuestra Nueva Diseñadora de Producto, Chloe Anderson",
    author: "Sofia Rossi",
    date: "2026-06-20",
    category: "Personas",
    excerpt: "Únete a nosotros para darle la bienvenida a Chloe Anderson, quien se incorpora al equipo de Diseño esta semana.",
    body: "Únete a nosotros para darle la bienvenida a Chloe Anderson, quien se incorpora al equipo de Diseño esta semana como Diseñadora de Producto. Chloe trabajó anteriormente en una startup fintech y trabaja de forma remota. ¡Salúdala en el canal #diseño!",
  },
  {
    id: 5,
    title: "Social de Verano en la Terraza — 18 de Julio",
    author: "Mateo Silva",
    date: "2026-06-15",
    category: "Eventos",
    excerpt: "Únete a nosotros para comida, bebidas y juegos en la terraza. Confirma tu asistencia en la página de Eventos.",
    body: "Únete a nosotros para comida, bebidas y juegos en la terraza de la oficina de Nueva York el 18 de julio, a partir de las 4pm. Los empleados remotos pueden unirse a una sesión de trivia virtual a las 4:30pm. Confirma tu asistencia en la página de Eventos para que podamos organizar el catering.",
  },
];

const WIKI_CATEGORIES = [
  {
    name: "Primeros Pasos",
    articles: [
      { id: 1, title: "Lista de Verificación de Incorporación para Nuevos Ingresos", updated: "2026-05-10", content: "¡Bienvenido a Bid Group! Esto es lo que debes hacer en tu primera semana: 1) Completa la configuración de TI con tu laptop asignada, 2) Configura nómina y beneficios en Workday, 3) Reúnete con tu gerente para revisar tu plan de 30/60/90 días, 4) Únete a los canales de Slack de tu equipo, 5) Completa la capacitación de cumplimiento obligatoria en un plazo de 2 semanas." },
      { id: 2, title: "Resumen del Organigrama de la Empresa", updated: "2026-06-01", content: "Bid Group está organizada en cinco departamentos: Ingeniería, Ventas, Marketing, RRHH y TI, cada uno liderado por un VP que reporta a la Directora General. Consulta la sección de Directorio para ver el organigrama interactivo completo." },
    ],
  },
  {
    name: "Políticas de RRHH",
    articles: [
      { id: 3, title: "Política de Tiempo Libre y Licencias", updated: "2026-06-27", content: "Los empleados de tiempo completo acumulan 15 días de vacaciones al año, además de 4 días de bienestar y los días festivos oficiales. La licencia parental es de 16 semanas pagadas para el cuidador principal y 8 semanas para el cuidador secundario." },
      { id: 4, title: "Lineamientos de Trabajo Remoto", updated: "2026-04-18", content: "Los empleados pueden trabajar de forma remota hasta 3 días por semana, a menos que su rol requiera presencia presencial. El horario principal de colaboración es de 10am a 3pm hora local de tu equipo." },
      { id: 5, title: "Proceso de Reembolso de Gastos", updated: "2026-03-22", content: "Envía tus gastos a través del portal de finanzas dentro de los 30 días posteriores a la compra. Los reembolsos superiores a $500 requieren aprobación previa del gerente." },
    ],
  },
  {
    name: "TI y Seguridad",
    articles: [
      { id: 6, title: "Configuración de VPN y Acceso Remoto", updated: "2026-05-30", content: "Instala el cliente VPN de la empresa desde la página de Recursos de TI. Usa tus credenciales de inicio de sesión único (SSO) para acceder. Contacta al Soporte de TI si se te solicita un certificado con error." },
      { id: 7, title: "Política de Contraseñas y Seguridad", updated: "2026-02-14", content: "Las contraseñas deben tener al menos 12 caracteres y renovarse cada 180 días. La autenticación multifactor es obligatoria para todos los sistemas que manejan datos de clientes." },
    ],
  },
];

const EVENTS = [
  { id: 1, title: "Social de Verano en la Terraza", date: "2026-07-18", time: "4:00 PM", location: "Terraza Oficina NY / Trivia Virtual", type: "Social" },
  { id: 2, title: "Reunión General de Ingeniería", date: "2026-07-09", time: "11:00 AM", location: "Virtual (Zoom)", type: "Reunión" },
  { id: 3, title: "Orientación para Nuevos Ingresos", date: "2026-07-07", time: "9:00 AM", location: "Oficina NY, Sala 4B", type: "Incorporación" },
  { id: 4, title: "Cierre de Inscripción Abierta de Beneficios Q3", date: "2026-07-31", time: "11:59 PM", location: "En línea", type: "Fecha Límite" },
  { id: 5, title: "Retiro del Equipo de Diseño", date: "2026-08-05", time: "Todo el día", location: "Oficina Chicago", type: "Equipo" },
];

const TIME_OFF_HISTORY = [
  { id: 1, type: "Vacaciones", start: "2026-05-20", end: "2026-05-22", status: "Aprobado" },
  { id: 2, type: "Día de Bienestar", start: "2026-06-10", end: "2026-06-10", status: "Aprobado" },
  { id: 3, type: "Vacaciones", start: "2026-08-14", end: "2026-08-18", status: "Pendiente" },
];

const IT_TICKETS = [
  { id: 101, subject: "Laptop lenta después de la actualización", status: "Abierto", priority: "Media", created: "2026-07-02" },
  { id: 102, subject: "No puedo conectarme a la VPN desde casa", status: "En Progreso", priority: "Alta", created: "2026-06-29" },
  { id: 103, subject: "Solicitud de acceso a Figma", status: "Resuelto", priority: "Baja", created: "2026-06-15" },
];

const RESOURCES = [
  { name: "Correo", url: "#", icon: "✉️", desc: "Correo electrónico corporativo vía Outlook" },
  { name: "Slack", url: "#", icon: "💬", desc: "Chat de equipo y canales" },
  { name: "Workday", url: "#", icon: "📄", desc: "Nómina, beneficios y tiempo libre" },
  { name: "Jira", url: "#", icon: "📋", desc: "Seguimiento de proyectos de Ingeniería" },
  { name: "Figma", url: "#", icon: "🎨", desc: "Archivos y prototipos de diseño" },
  { name: "Google Drive", url: "#", icon: "📁", desc: "Documentos y archivos compartidos" },
  { name: "Zoom", url: "#", icon: "🎥", desc: "Videoconferencias" },
  { name: "Salesforce", url: "#", icon: "📈", desc: "CRM y pipeline de ventas" },
];

const KUDOS = [
  { id: 1, from: "Maya Patel", to: "Ethan Brooks", message: "¡Muchas gracias por resolver el incidente de producción anoche antes de que los clientes lo notaran!", date: "2026-07-02" },
  { id: 2, from: "Noah Kim", to: "Isabella Wong", message: "¡Felicidades por cerrar el trato más grande del trimestre! Tu preparación en esa presentación marcó la diferencia.", date: "2026-06-30" },
  { id: 3, from: "Sofia Rossi", to: "Oliver Diaz", message: "Gracias por llevar a cabo una semana de incorporación tan fluida para nuestros nuevos ingresos, los comentarios han sido excelentes.", date: "2026-06-24" },
  { id: 4, from: "Liam Chen", to: "Grace Lee", message: "Un reconocimiento por mentorear a dos becarios este verano además de tu carga de trabajo habitual. Muy apreciado.", date: "2026-06-19" },
];

// ---------- Funcionalidad estilo Viva Engage ----------

const COMMUNITIES = [
  { id: 1, name: "Entusiastas de Tecnología", category: "Intereses", description: "Un espacio para compartir noticias de tecnología, herramientas favoritas y proyectos personales.", members: 84, icon: "💻", joined: true },
  { id: 2, name: "Bienestar y Vida Sana", category: "Bienestar", description: "Consejos de bienestar, retos de actividad física y apoyo mutuo para una vida más sana.", members: 132, icon: "🧘", joined: false },
  { id: 3, name: "Papás y Mamás en Bid Group", category: "Comunidad", description: "Espacio para compartir experiencias y consejos entre colegas que son padres y madres.", members: 46, icon: "👨‍👩‍👧", joined: false },
  { id: 4, name: "Fotografía y Viajes", category: "Intereses", description: "Comparte tus mejores fotos de viajes, tips de fotografía y planes de escapadas.", members: 61, icon: "📷", joined: true },
  { id: 5, name: "Diversidad e Inclusión", category: "Cultura", description: "Conversaciones, recursos y eventos para construir una cultura más inclusiva en Bid Group.", members: 97, icon: "🤝", joined: false },
  { id: 6, name: "Nuevos Ingresos", category: "Onboarding", description: "Conéctate con otras personas que se unieron recientemente a la empresa.", members: 28, icon: "🌱", joined: false },
];

const FEED_POSTS = [
  {
    id: 1, authorId: 5, communityId: 1, date: "2026-07-03",
    content: "¡Terminamos la migración a la nueva arquitectura de microservicios! Gracias a todo el equipo de Ingeniería por el esfuerzo estas últimas semanas 🚀",
    likes: 18, likedByMe: false,
    comments: [
      { author: "Ethan Brooks", text: "¡Gran trabajo equipo!" },
      { author: "Liam Chen", text: "Excelente hito 👏" },
    ],
  },
  {
    id: 2, authorId: 11, communityId: 4, date: "2026-07-02",
    content: "Compartiendo algunas fotos de mi última escapada a la playa 🏖️ ¡Necesitaba desconectar antes del sprint final!",
    likes: 24, likedByMe: true,
    comments: [{ author: "Mateo Silva", text: "¡Qué envidia! Se ve hermoso." }],
  },
  {
    id: 3, authorId: 3, communityId: null, date: "2026-07-01",
    content: "Hoy lanzamos oficialmente nuestro nuevo programa de mentoría interna. Si quieres ser mentor o mentee, revisa los detalles en la Wiki.",
    likes: 31, likedByMe: false, comments: [],
  },
  {
    id: 4, authorId: 8, communityId: null, date: "2026-06-29",
    content: "Recordatorio: la inscripción abierta de beneficios cierra el 31 de julio. No dejes pasar la fecha ✅",
    likes: 12, likedByMe: false,
    comments: [{ author: "Isabella Wong", text: "¡Gracias por el recordatorio!" }],
  },
  {
    id: 5, authorId: 6, communityId: 2, date: "2026-06-27",
    content: "¿Alguien más está participando en el reto de caminata de este mes? Vamos por los 10,000 pasos diarios 🏃",
    likes: 9, likedByMe: false, comments: [],
  },
];

const LEADERSHIP_POSTS = [
  {
    id: 1, authorId: 1, date: "2026-07-01",
    title: "Reflexiones sobre nuestro Q3",
    content: "Quiero agradecer personalmente a cada persona en Bid Group por un trimestre extraordinario. Superamos nuestras metas de crecimiento gracias al esfuerzo de todos los equipos, y estoy muy emocionada por lo que viene en el segundo semestre. Sigamos con este impulso.",
    likes: 45,
  },
  {
    id: 2, authorId: 4, date: "2026-06-20",
    title: "Lo que estamos viendo en el mercado",
    content: "El equipo de Ventas ha notado una tendencia interesante entre nuestros clientes empresariales este trimestre: una demanda creciente por integraciones personalizadas. Estamos trabajando de cerca con Ingeniería para responder a esta necesidad en los próximos meses.",
    likes: 19,
  },
];

const UPCOMING_AMA = {
  execId: 1,
  date: "2026-07-15",
  time: "10:00 AM",
  topic: "Visión y Estrategia para el Segundo Semestre",
  description: "Únete a esta sesión abierta de preguntas y respuestas con nuestra Directora General sobre los planes estratégicos para el resto del año.",
};

const AMA_QUESTIONS = [
  { id: 1, question: "¿Cuáles son las prioridades de contratación para el próximo semestre?", author: "Grace Lee", upvotes: 14 },
  { id: 2, question: "¿Habrá actualizaciones sobre la política de trabajo híbrido?", author: "Lucas Ferreira", upvotes: 9 },
  { id: 3, question: "¿Cómo está pensando la empresa en la expansión internacional?", author: "Isabella Wong", upvotes: 6 },
];

const CURRENT_USER = EMPLOYEES[5]; // Ethan Brooks, usado como contexto de "sesión iniciada"
