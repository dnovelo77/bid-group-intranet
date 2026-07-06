// Datos de ejemplo para el prototipo de intranet de BID Group
// BID Group opera 7 unidades de negocio en los sectores financiero, energético,
// de infraestructura, construcción, farmacéutico, tecnológico y de capital humano.

const EMPLOYEES = [
  { id: 1, name: "Alejandra Ibarra Torres", role: "Directora General", dept: "Ejecutivo", email: "alejandra.ibarra@bidg.mx", location: "Ciudad de México", manager: null },
  { id: 2, name: "Rodrigo Salcedo Peña", role: "Director de BID Financiero", dept: "BID Financiero", email: "rodrigo.salcedo@bidg.mx", location: "Ciudad de México", manager: 1 },
  { id: 3, name: "Fernanda Camacho Ruiz", role: "Directora de BID Energía", dept: "BID Energía", email: "fernanda.camacho@bidg.mx", location: "Monterrey", manager: 1 },
  { id: 4, name: "Emilio Duarte Rangel", role: "Director de BID Infraestructura", dept: "BID Infraestructura", email: "emilio.duarte@bidg.mx", location: "Ciudad de México", manager: 1 },
  { id: 5, name: "Patricia Solano Vega", role: "Directora de BID Construcción", dept: "BID Construcción", email: "patricia.solano@bidg.mx", location: "Guadalajara", manager: 1 },
  { id: 6, name: "Héctor Villanueva Cruz", role: "Director de BID Farma", dept: "BID Farma", email: "hector.villanueva@bidg.mx", location: "Querétaro", manager: 1 },
  { id: 7, name: "Daniela Reyes Molina", role: "Directora de BID Tecnología", dept: "BID Tecnología", email: "daniela.reyes@bidg.mx", location: "Ciudad de México", manager: 1 },
  { id: 8, name: "Ricardo Montemayor Luna", role: "Director de BID Capital Humano", dept: "BID Capital Humano", email: "ricardo.montemayor@bidg.mx", location: "Ciudad de México", manager: 1 },
  { id: 9, name: "Sofía Elizondo Marín", role: "Gerente de Ingeniería de Software", dept: "BID Tecnología", email: "sofia.elizondo@bidg.mx", location: "Remoto", manager: 7 },
  { id: 10, name: "Diego Aranda Castillo", role: "Ingeniero de Software", dept: "BID Tecnología", email: "diego.aranda@bidg.mx", location: "Ciudad de México", manager: 9 },
  { id: 11, name: "Valentina Nájera Ochoa", role: "Ingeniera de Software", dept: "BID Tecnología", email: "valentina.najera@bidg.mx", location: "Remoto", manager: 9 },
  { id: 12, name: "Andrés Quintero Beltrán", role: "Socio de Negocio de Capital Humano", dept: "BID Capital Humano", email: "andres.quintero@bidg.mx", location: "Ciudad de México", manager: 8 },
  { id: 13, name: "Camila Restrepo Vidal", role: "Ejecutiva de Cuentas", dept: "BID Financiero", email: "camila.restrepo@bidg.mx", location: "Monterrey", manager: 2 },
  { id: 14, name: "Mauricio Bravo Serrano", role: "Especialista de Soporte TI", dept: "BID Tecnología", email: "mauricio.bravo@bidg.mx", location: "Ciudad de México", manager: 7 },
  { id: 15, name: "Isabel Cortés Delgado", role: "Diseñadora de Producto", dept: "BID Tecnología", email: "isabel.cortes@bidg.mx", location: "Remoto", manager: 7 },
  { id: 16, name: "Javier Peralta Nieto", role: "Gerente de Marketing Corporativo", dept: "Marketing Corporativo", email: "javier.peralta@bidg.mx", location: "Guadalajara", manager: 1 },
];

const NEWS = [
  {
    id: 1,
    title: "BID Financiero reporta crecimiento de doble dígito en el primer semestre",
    author: "Rodrigo Salcedo Peña",
    date: "2026-07-01",
    category: "BID Financiero",
    image: "https://picsum.photos/seed/bidg-financiero/800/420",
    excerpt: "La unidad de servicios financieros cerró el primer semestre con un crecimiento del 18% en su cartera, impulsado por nuevos clientes institucionales.",
    body: "La unidad de servicios financieros cerró el primer semestre con un crecimiento del 18% en su cartera, impulsado por la incorporación de nuevos clientes institucionales en el sector público y privado. Este resultado consolida a BID Financiero como uno de los motores de crecimiento del grupo. Rodrigo Salcedo, Director de la unidad, destacó el trabajo del equipo comercial y de riesgo, y adelantó que en el segundo semestre se lanzarán nuevos productos de financiamiento para pequeñas y medianas empresas. El reporte completo está disponible en la Wiki, en la sección de Reportes Financieros.",
  },
  {
    id: 2,
    title: "BID Energía firma alianza estratégica para proyectos de energía renovable",
    author: "Fernanda Camacho Ruiz",
    date: "2026-06-28",
    category: "BID Energía",
    image: "https://picsum.photos/seed/bidg-energia/800/420",
    excerpt: "La alianza permitirá desarrollar proyectos de generación solar y eólica en tres estados durante los próximos dos años.",
    body: "BID Energía anunció una alianza estratégica con un consorcio internacional para el desarrollo de proyectos de generación solar y eólica en tres estados del país durante los próximos dos años. Fernanda Camacho, Directora de la unidad, señaló que esta colaboración fortalece la posición de BID Group en la transición energética y abre nuevas oportunidades de negocio en el sector. Los primeros proyectos iniciarán operaciones a finales de 2027.",
  },
  {
    id: 3,
    title: "Avanza a buen ritmo el corredor carretero a cargo de BID Infraestructura",
    author: "Emilio Duarte Rangel",
    date: "2026-06-24",
    category: "BID Infraestructura",
    image: "https://picsum.photos/seed/bidg-infraestructura/800/420",
    excerpt: "El proyecto lleva un avance del 62% y se espera que la primera etapa esté lista antes de lo previsto.",
    body: "El proyecto del corredor carretero que BID Infraestructura desarrolla en conjunto con autoridades estatales lleva un avance del 62%, por encima de lo programado. Emilio Duarte, Director de la unidad, felicitó al equipo de obra por mantener los estándares de seguridad y calidad durante la construcción. Se espera que la primera etapa esté lista antes de lo previsto, lo que representará un ahorro significativo en costos de operación para el proyecto completo.",
  },
  {
    id: 4,
    title: "BID Farma obtiene certificación internacional de buenas prácticas de manufactura",
    author: "Héctor Villanueva Cruz",
    date: "2026-06-20",
    category: "BID Farma",
    image: "https://picsum.photos/seed/bidg-farma/800/420",
    excerpt: "La certificación reconoce los estándares de calidad en la planta de Querétaro y abre la puerta a nuevos mercados de exportación.",
    body: "BID Farma obtuvo la certificación internacional de buenas prácticas de manufactura para su planta en Querétaro, un reconocimiento a los altos estándares de calidad y seguridad en sus procesos productivos. Héctor Villanueva, Director de la unidad, comentó que esta certificación abre la puerta a nuevos mercados de exportación en Centroamérica y Sudamérica, y agradeció al equipo de calidad y producción por el esfuerzo sostenido durante el proceso de auditoría.",
  },
  {
    id: 5,
    title: "BID Tecnología lanza la nueva plataforma interna de gestión de proyectos",
    author: "Daniela Reyes Molina",
    date: "2026-06-15",
    category: "BID Tecnología",
    image: "https://picsum.photos/seed/bidg-tecnologia/800/420",
    excerpt: "La nueva plataforma unifica el seguimiento de proyectos de las siete unidades de negocio en un solo lugar.",
    body: "BID Tecnología lanzó oficialmente la nueva plataforma interna de gestión de proyectos, desarrollada para unificar el seguimiento de iniciativas de las siete unidades de negocio en un solo lugar. Daniela Reyes, Directora de la unidad, explicó que la herramienta permitirá mayor visibilidad para la Dirección General y facilitará la colaboración entre equipos de distintas regiones. La capacitación para todos los equipos comenzará la próxima semana; consulta la Wiki para conocer el calendario.",
  },
  {
    id: 6,
    title: "Arranca la segunda generación del programa de desarrollo de talento",
    author: "Ricardo Montemayor Luna",
    date: "2026-06-10",
    category: "BID Capital Humano",
    image: "https://picsum.photos/seed/bidg-capitalhumano/800/420",
    excerpt: "El programa busca preparar a futuros líderes de las siete unidades de negocio a través de rotaciones y mentoría.",
    body: "BID Capital Humano dio inicio a la segunda generación del programa de desarrollo de talento, que busca preparar a futuros líderes de las siete unidades de negocio a través de rotaciones entre áreas y mentoría directa con directores. Ricardo Montemayor, Director de la unidad, señaló que este programa es clave para asegurar la continuidad del liderazgo del grupo a largo plazo. Las postulaciones para la próxima generación abrirán en el primer trimestre de 2027.",
  },
  {
    id: 7,
    title: "Actualización de Wi-Fi en la oficina corporativa de Ciudad de México",
    author: "Mauricio Bravo Serrano",
    date: "2026-06-06",
    category: "TI",
    image: "https://picsum.photos/seed/bidg-ti/800/420",
    excerpt: "El equipo de TI actualizará el hardware de red el sábado de 9am a 2pm. Se esperan interrupciones breves.",
    body: "El equipo de TI actualizará el hardware de red en la oficina corporativa de Ciudad de México este sábado de 9am a 2pm. Es posible que se presenten interrupciones breves de Wi-Fi durante este período; la VPN y el correo electrónico no se verán afectados. Si notas algún problema después de este horario, contacta al Soporte de TI a través de la sección correspondiente en la intranet.",
  },
  {
    id: 8,
    title: "BID Group celebra 25 años de operaciones con evento para colaboradores",
    author: "Javier Peralta Nieto",
    date: "2026-06-01",
    category: "Eventos",
    image: "https://picsum.photos/seed/bidg-aniversario/800/420",
    excerpt: "Únete a la celebración por el 25 aniversario del grupo, con actividades en las oficinas de las principales ciudades.",
    body: "Este año BID Group celebra 25 años de operaciones y presencia en 32 estados del país. Para conmemorarlo, se realizarán eventos para colaboradores en las oficinas de Ciudad de México, Monterrey y Guadalajara durante la última semana de julio, con actividades, reconocimientos a la antigüedad y una transmisión en vivo para quienes trabajan de forma remota. Confirma tu asistencia en la sección de Eventos.",
  },
];

const WIKI_CATEGORIES = [
  {
    name: "Primeros Pasos",
    articles: [
      { id: 1, title: "Lista de Verificación de Incorporación para Nuevos Ingresos", updated: "2026-05-10", content: "¡Bienvenido a BID Group! Esto es lo que debes hacer en tu primera semana: 1) Completa la configuración de TI con tu equipo asignado, 2) Registra tu nómina y beneficios en Workday, 3) Reúnete con tu gerente para revisar tu plan de 30/60/90 días, 4) Únete a los canales de Slack de tu unidad de negocio, 5) Completa la capacitación de cumplimiento obligatoria dentro de las primeras 2 semanas." },
      { id: 2, title: "Estructura del Grupo y Organigrama", updated: "2026-06-01", content: "BID Group está integrado por siete unidades de negocio — BID Financiero, BID Energía, BID Infraestructura, BID Construcción, BID Farma, BID Tecnología y BID Capital Humano — cada una liderada por un Director o Directora que reporta directamente a la Dirección General. Consulta la sección de Directorio para ver el organigrama interactivo completo." },
    ],
  },
  {
    name: "Políticas de Capital Humano",
    articles: [
      { id: 3, title: "Política de Tiempo Libre y Licencias", updated: "2026-06-27", content: "Los colaboradores de tiempo completo acumulan 15 días de vacaciones al año, además de 4 días de bienestar y los días festivos oficiales. La licencia parental es de 16 semanas pagadas para la persona cuidadora principal y 8 semanas para la cuidadora secundaria." },
      { id: 4, title: "Lineamientos de Trabajo Remoto", updated: "2026-04-18", content: "Los colaboradores de las unidades administrativas pueden trabajar de forma remota hasta 3 días por semana, salvo que su función requiera presencia en sitio (obra, planta o atención a clientes). El horario principal de colaboración es de 10am a 3pm hora local de cada equipo." },
      { id: 5, title: "Proceso de Reembolso de Gastos", updated: "2026-03-22", content: "Los gastos deben registrarse en el portal de finanzas dentro de los 30 días posteriores a la compra. Los reembolsos superiores a $10,000 MXN requieren aprobación previa del Director o Directora de la unidad correspondiente." },
    ],
  },
  {
    name: "TI y Seguridad",
    articles: [
      { id: 6, title: "Configuración de VPN y Acceso Remoto", updated: "2026-05-30", content: "Instala el cliente VPN corporativo desde la página de Recursos de TI. Usa tus credenciales de inicio de sesión único (SSO) para acceder. Si el sistema te solicita un certificado con error, contacta al Soporte de TI." },
      { id: 7, title: "Política de Contraseñas y Seguridad", updated: "2026-02-14", content: "Las contraseñas deben tener al menos 12 caracteres y renovarse cada 180 días. La autenticación multifactor es obligatoria para todos los sistemas que manejan información financiera o de clientes." },
    ],
  },
];

const EVENTS = [
  { id: 1, title: "Celebración 25 Aniversario de BID Group", date: "2026-07-18", time: "4:00 PM", location: "Oficinas CDMX, Monterrey y Guadalajara", type: "Empresa" },
  { id: 2, title: "Foro de Innovación en Infraestructura y Energía", date: "2026-07-09", time: "11:00 AM", location: "Virtual (Zoom)", type: "Foro" },
  { id: 3, title: "Orientación para Nuevos Ingresos", date: "2026-07-07", time: "9:00 AM", location: "Oficina CDMX, Sala 4B", type: "Incorporación" },
  { id: 4, title: "Cierre de Inscripción Abierta de Beneficios Q3", date: "2026-07-31", time: "11:59 PM", location: "En línea", type: "Fecha Límite" },
  { id: 5, title: "Retiro del Equipo de BID Tecnología", date: "2026-08-05", time: "Todo el día", location: "Oficina Guadalajara", type: "Equipo" },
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
  { name: "Slack", url: "#", icon: "💬", desc: "Chat de equipo y canales por unidad de negocio" },
  { name: "Workday", url: "#", icon: "📄", desc: "Nómina, beneficios y tiempo libre" },
  { name: "SAP", url: "#", icon: "📊", desc: "Planeación de recursos empresariales (ERP)" },
  { name: "Jira", url: "#", icon: "📋", desc: "Seguimiento de proyectos de BID Tecnología" },
  { name: "Figma", url: "#", icon: "🎨", desc: "Archivos y prototipos de diseño" },
  { name: "Google Drive", url: "#", icon: "📁", desc: "Documentos y archivos compartidos" },
  { name: "Zoom", url: "#", icon: "🎥", desc: "Videoconferencias" },
];

const KUDOS = [
  {
    id: 1, from: "Sofía Elizondo Marín", to: "Diego Aranda Castillo",
    message: "¡Muchas gracias por resolver el incidente de producción anoche antes de que los clientes lo notaran!",
    date: "2026-07-02",
    portrait: "https://i.pravatar.cc/300?img=12",
    reactions: {
      heart: { count: 9, reactedByMe: false, people: ["Liam", "Grace"] },
      thumbsup: { count: 4, reactedByMe: false, people: ["Mauricio Bravo Serrano"] },
    },
  },
  {
    id: 2, from: "Rodrigo Salcedo Peña", to: "Camila Restrepo Vidal",
    message: "¡Felicidades por cerrar la cuenta institucional más grande del semestre! Tu preparación marcó la diferencia.",
    date: "2026-06-30",
    portrait: "https://i.pravatar.cc/300?img=47",
    reactions: {
      heart: { count: 15, reactedByMe: false, people: ["Alejandra Ibarra Torres", "Rodrigo Salcedo Peña"] },
      thumbsup: { count: 11, reactedByMe: false, people: ["Emilio Duarte Rangel"] },
    },
  },
  {
    id: 3, from: "Ricardo Montemayor Luna", to: "Andrés Quintero Beltrán",
    message: "Gracias por llevar a cabo una semana de incorporación tan fluida para los nuevos ingresos, los comentarios han sido excelentes.",
    date: "2026-06-24",
    portrait: "https://i.pravatar.cc/300?img=33",
    reactions: {
      heart: { count: 7, reactedByMe: false, people: ["Sofía Elizondo Marín"] },
      thumbsup: { count: 5, reactedByMe: false, people: ["Camila Restrepo Vidal", "Isabel Cortés Delgado"] },
    },
  },
  {
    id: 4, from: "Daniela Reyes Molina", to: "Valentina Nájera Ochoa",
    message: "Un reconocimiento por mentorear a dos becarios este verano además de tu carga de trabajo habitual. Muy apreciado.",
    date: "2026-06-19",
    portrait: "https://i.pravatar.cc/300?img=44",
    reactions: {
      heart: { count: 12, reactedByMe: false, people: ["Diego Aranda Castillo", "Sofía Elizondo Marín"] },
      thumbsup: { count: 6, reactedByMe: false, people: ["Isabel Cortés Delgado"] },
    },
  },
  {
    id: 5, from: "Ricardo Montemayor Luna", to: "Javier Peralta Nieto",
    message: "¡Felicidades a Javier por ganar la carrera de 10K representando a BID Group en el torneo interempresarial! Un gran ejemplo de disciplina y espíritu de equipo.",
    date: "2026-06-14",
    image: "https://loremflickr.com/800/420/marathon,runner?lock=21",
    reactions: {
      heart: { count: 34, reactedByMe: false, people: ["Alejandra Ibarra Torres", "Patricia Solano Vega"] },
      thumbsup: { count: 22, reactedByMe: false, people: ["Fernanda Camacho Ruiz", "Héctor Villanueva Cruz"] },
    },
  },
  {
    id: 6, from: "Alejandra Ibarra Torres", to: "Patricia Solano Vega",
    message: "En representación de BID Construcción, Patricia recibió el Premio a la Innovación en Construcción por el proyecto del corredor carretero. ¡Enhorabuena por este reconocimiento a todo su equipo!",
    date: "2026-06-08",
    image: "https://loremflickr.com/800/420/award,trophy,ceremony?lock=8",
    reactions: {
      heart: { count: 41, reactedByMe: false, people: ["Emilio Duarte Rangel", "Rodrigo Salcedo Peña"] },
      thumbsup: { count: 18, reactedByMe: false, people: ["Daniela Reyes Molina"] },
    },
  },
];

// ---------- Funcionalidad estilo Viva Engage ----------

const COMMUNITIES = [
  { id: 1, name: "Entusiastas de Tecnología", category: "Intereses", description: "Un espacio para compartir noticias de tecnología, herramientas favoritas y proyectos personales.", members: 84, icon: "💻", joined: true },
  { id: 2, name: "Bienestar y Vida Sana", category: "Bienestar", description: "Consejos de bienestar, retos de actividad física y apoyo mutuo para una vida más sana.", members: 132, icon: "🧘", joined: false },
  { id: 3, name: "Papás y Mamás en BID Group", category: "Comunidad", description: "Espacio para compartir experiencias y consejos entre colegas que son padres y madres.", members: 46, icon: "👨‍👩‍👧", joined: false },
  { id: 4, name: "Voluntariado y Responsabilidad Social", category: "Cultura", description: "Coordina y súmate a actividades de voluntariado en las comunidades donde operamos.", members: 61, icon: "🤲", joined: true },
  { id: 5, name: "Diversidad e Inclusión", category: "Cultura", description: "Conversaciones, recursos y eventos para construir una cultura más inclusiva en BID Group.", members: 97, icon: "🤝", joined: false },
  { id: 6, name: "Nuevos Ingresos", category: "Onboarding", description: "Conéctate con otras personas que se unieron recientemente al grupo.", members: 28, icon: "🌱", joined: false },
];

const FEED_POSTS = [
  {
    id: 1, authorId: 9, communityId: 1, date: "2026-07-03",
    content: "¡Terminamos la migración de la nueva plataforma de gestión de proyectos a producción! Gracias a todo el equipo de BID Tecnología por el esfuerzo estas últimas semanas 🚀",
    likes: 18, likedByMe: false,
    comments: [
      { author: "Diego Aranda Castillo", text: "¡Gran trabajo equipo!" },
      { author: "Daniela Reyes Molina", text: "Excelente hito 👏" },
    ],
  },
  {
    id: 2, authorId: 15, communityId: 4, date: "2026-07-02",
    content: "Compartiendo fotos de la jornada de reforestación que organizamos con voluntarios de las siete unidades de negocio 🌳 ¡Gracias a quienes se sumaron!",
    likes: 27, likedByMe: true,
    comments: [{ author: "Javier Peralta Nieto", text: "¡Qué gran iniciativa! Nos apuntamos a la siguiente." }],
  },
  {
    id: 3, authorId: 8, communityId: null, date: "2026-07-01",
    content: "Hoy lanzamos oficialmente la segunda generación de nuestro programa de mentoría interna entre unidades de negocio. Si quieres ser mentor o mentee, revisa los detalles en la Wiki.",
    likes: 31, likedByMe: false, comments: [],
  },
  {
    id: 4, authorId: 12, communityId: null, date: "2026-06-29",
    content: "Recordatorio: la inscripción abierta de beneficios cierra el 31 de julio. No dejes pasar la fecha ✅",
    likes: 14, likedByMe: false,
    comments: [{ author: "Camila Restrepo Vidal", text: "¡Gracias por el recordatorio!" }],
  },
  {
    id: 5, authorId: 10, communityId: 2, date: "2026-06-27",
    content: "¿Alguien más está participando en el reto de caminata de este mes? Vamos por los 10,000 pasos diarios 🏃",
    likes: 9, likedByMe: false, comments: [],
  },
];

const LEADERSHIP_POSTS = [
  {
    id: 1, authorId: 1, date: "2026-07-01",
    title: "Reflexiones sobre nuestro primer semestre",
    content: "Quiero agradecer personalmente a cada persona en BID Group por un semestre extraordinario. Las siete unidades de negocio superaron sus metas gracias al esfuerzo de todos los equipos, y estoy muy emocionada por lo que viene en la segunda mitad del año, incluyendo la celebración de nuestro 25 aniversario. Sigamos con este impulso.",
    likes: 52,
  },
  {
    id: 2, authorId: 4, date: "2026-06-20",
    title: "Lo que estamos viendo en infraestructura",
    content: "El equipo de BID Infraestructura ha identificado una oportunidad importante en proyectos de movilidad urbana para los próximos dos años. Estamos trabajando de cerca con BID Financiero para estructurar el esquema de inversión adecuado y con BID Tecnología para incorporar herramientas de monitoreo de obra en tiempo real.",
    likes: 21,
  },
];

const UPCOMING_AMA = {
  execId: 1,
  date: "2026-07-15",
  time: "10:00 AM",
  topic: "Visión y Estrategia para el Segundo Semestre",
  description: "Únete a esta sesión abierta de preguntas y respuestas con nuestra Directora General sobre los planes estratégicos para el resto del año y la celebración del 25 aniversario del grupo.",
};

const AMA_QUESTIONS = [
  { id: 1, question: "¿Cuáles son las prioridades de contratación para las siete unidades el próximo semestre?", author: "Valentina Nájera Ochoa", upvotes: 14 },
  { id: 2, question: "¿Habrá actualizaciones sobre la política de trabajo híbrido para las áreas administrativas?", author: "Mauricio Bravo Serrano", upvotes: 9 },
  { id: 3, question: "¿Cómo está pensando el grupo la expansión hacia otros países de la región?", author: "Camila Restrepo Vidal", upvotes: 6 },
];

const CURRENT_USER = EMPLOYEES.find((e) => e.id === 10); // Diego Aranda Castillo, usado como contexto de "sesión iniciada"
