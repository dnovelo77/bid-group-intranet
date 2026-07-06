const { useState, useEffect, useMemo } = React;

// ---------- mini enrutador basado en hash ----------
function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash || "#/");
  useEffect(() => {
    const onChange = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  const parts = hash.replace(/^#\//, "").split("/").filter(Boolean);
  return { section: parts[0] || "home", param: parts[1] || null };
}

function navigate(path) {
  window.location.hash = "/" + path;
}

// ---------- utilidades compartidas ----------
function initials(name) {
  return name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
}

function employeeById(id) {
  return EMPLOYEES.find((e) => e.id === id);
}

function timeAgo(dateStr) {
  return dateStr;
}

function Avatar({ name, size }) {
  const s = size || 40;
  return (
    <div className="avatar" style={{ width: s, height: s, fontSize: s * 0.4 }} title={name}>
      {initials(name)}
    </div>
  );
}

function Card({ title, children, className }) {
  return (
    <div className={"card " + (className || "")}>
      {title && <h3 className="card-title">{title}</h3>}
      {children}
    </div>
  );
}

function Badge({ children, tone }) {
  return <span className={"badge badge-" + (tone || "default")}>{children}</span>;
}

const NAV_ITEMS = [
  { key: "home", label: "Inicio", icon: "🏠" },
  { key: "feed", label: "Feed", icon: "📣" },
  { key: "comunidades", label: "Comunidades", icon: "🧩" },
  { key: "directory", label: "Directorio", icon: "👥" },
  { key: "news", label: "Noticias", icon: "📰" },
  { key: "wiki", label: "Wiki", icon: "📚" },
  { key: "events", label: "Eventos", icon: "📅" },
  { key: "hr", label: "Autoservicio de RRHH", icon: "🗂️" },
  { key: "it", label: "Soporte de TI", icon: "🛠️" },
  { key: "resources", label: "Recursos", icon: "🔗" },
  { key: "recognition", label: "Reconocimientos", icon: "🌟" },
  { key: "leadership", label: "Rincón de Liderazgo", icon: "🎤" },
];

// ---------- INICIO ----------
function HomePage() {
  const upcomingEvents = EVENTS.slice(0, 3);
  const recentNews = NEWS.slice(0, 3);
  const recentKudos = KUDOS.slice(0, 2);
  return (
    <div className="page">
      <div className="page-header">
        <h1>Qué bueno verte, {CURRENT_USER.name.split(" ")[0]} 👋</h1>
        <p className="muted">Esto es lo que está pasando hoy en BID Group.</p>
      </div>

      <div className="home-grid">
        <Card title="Últimos Anuncios" className="span-2">
          {recentNews.map((n) => (
            <div key={n.id} className="list-row" onClick={() => navigate(`news/${n.id}`)}>
              <div>
                <div className="list-row-title">{n.title}</div>
                <div className="muted small">{n.date} · {n.category}</div>
              </div>
              <Badge>{n.category}</Badge>
            </div>
          ))}
          <a className="link-more" onClick={() => navigate("news")}>Ver todas las noticias →</a>
        </Card>

        <Card title="Próximos Eventos">
          {upcomingEvents.map((e) => (
            <div key={e.id} className="list-row">
              <div>
                <div className="list-row-title">{e.title}</div>
                <div className="muted small">{e.date} · {e.time}</div>
              </div>
            </div>
          ))}
          <a className="link-more" onClick={() => navigate("events")}>Ver calendario →</a>
        </Card>

        <Card title="Accesos Rápidos">
          <div className="quick-links">
            {RESOURCES.slice(0, 6).map((r) => (
              <div key={r.name} className="quick-link">
                <span className="quick-link-icon">{r.icon}</span>
                <span>{r.name}</span>
              </div>
            ))}
          </div>
          <a className="link-more" onClick={() => navigate("resources")}>Ver todos los recursos →</a>
        </Card>

        <Card title="Reconocimientos Recientes" className="span-2">
          {recentKudos.map((k) => (
            <div key={k.id} className="kudo-row">
              <Avatar name={k.from} size={32} />
              <div>
                <div><b>{k.from}</b> → <b>{k.to}</b></div>
                <div className="muted small">{k.message}</div>
              </div>
            </div>
          ))}
          <a className="link-more" onClick={() => navigate("recognition")}>Ver muro de reconocimientos →</a>
        </Card>
      </div>
    </div>
  );
}

// ---------- FEED (Storyline) ----------
function FeedPage() {
  const [posts, setPosts] = useState(FEED_POSTS);
  const [draft, setDraft] = useState("");
  const [commentDrafts, setCommentDrafts] = useState({});

  function publish(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    setPosts([
      { id: Date.now(), authorId: CURRENT_USER.id, communityId: null, date: new Date().toISOString().slice(0, 10), content: draft, likes: 0, likedByMe: false, comments: [] },
      ...posts,
    ]);
    setDraft("");
  }

  function toggleLike(postId) {
    setPosts(posts.map((p) => {
      if (p.id !== postId) return p;
      const likedByMe = !p.likedByMe;
      return { ...p, likedByMe, likes: p.likes + (likedByMe ? 1 : -1) };
    }));
  }

  function addComment(postId) {
    const text = (commentDrafts[postId] || "").trim();
    if (!text) return;
    setPosts(posts.map((p) => {
      if (p.id !== postId) return p;
      return { ...p, comments: [...p.comments, { author: CURRENT_USER.name, text }] };
    }));
    setCommentDrafts({ ...commentDrafts, [postId]: "" });
  }

  return (
    <div className="page narrow">
      <div className="page-header">
        <h1>Feed</h1>
        <p className="muted">Novedades y actualizaciones de tus colegas y comunidades</p>
      </div>

      <Card>
        <form onSubmit={publish} className="form">
          <textarea
            rows="3"
            placeholder={`¿Qué está pasando, ${CURRENT_USER.name.split(" ")[0]}?`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit" className="btn-primary">Publicar</button>
        </form>
      </Card>

      {posts.map((p) => {
        const author = employeeById(p.authorId);
        const community = COMMUNITIES.find((c) => c.id === p.communityId);
        return (
          <Card key={p.id} className="post-card">
            <div className="post-header">
              <Avatar name={author.name} size={40} />
              <div>
                <div className="list-row-title">{author.name}</div>
                <div className="muted small">
                  {author.role} · {p.date}
                  {community && <> · <span className="community-tag" onClick={() => navigate(`comunidades/${community.id}`)}>{community.icon} {community.name}</span></>}
                </div>
              </div>
            </div>
            <p className="post-body">{p.content}</p>
            <div className="post-actions">
              <button className={"like-btn " + (p.likedByMe ? "liked" : "")} onClick={() => toggleLike(p.id)}>
                {p.likedByMe ? "❤️" : "🤍"} {p.likes}
              </button>
              <span className="muted small">{p.comments.length} comentario{p.comments.length !== 1 ? "s" : ""}</span>
            </div>
            {p.comments.length > 0 && (
              <div className="comments">
                {p.comments.map((c, i) => (
                  <div key={i} className="comment-row">
                    <b>{c.author}:</b> {c.text}
                  </div>
                ))}
              </div>
            )}
            <div className="comment-input-row">
              <input
                type="text"
                placeholder="Escribe un comentario..."
                value={commentDrafts[p.id] || ""}
                onChange={(e) => setCommentDrafts({ ...commentDrafts, [p.id]: e.target.value })}
                onKeyDown={(e) => { if (e.key === "Enter") addComment(p.id); }}
              />
              <button className="btn-secondary" onClick={() => addComment(p.id)}>Enviar</button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

// ---------- COMUNIDADES ----------
function ComunidadesPage({ param }) {
  const [communities, setCommunities] = useState(COMMUNITIES);

  function toggleJoin(id) {
    setCommunities(communities.map((c) => (c.id === id ? { ...c, joined: !c.joined, members: c.members + (c.joined ? -1 : 1) } : c)));
  }

  if (param) {
    const community = communities.find((c) => String(c.id) === param);
    if (!community) return <div className="page">Comunidad no encontrada.</div>;
    const posts = FEED_POSTS.filter((p) => p.communityId === community.id);
    return (
      <div className="page narrow">
        <a className="link-more" onClick={() => navigate("comunidades")}>← Volver a comunidades</a>
        <div className="profile-header">
          <div className="community-icon-large">{community.icon}</div>
          <div>
            <h1>{community.name}</h1>
            <p className="muted">{community.members} miembros · {community.category}</p>
          </div>
        </div>
        <p className="muted">{community.description}</p>
        <button className={"btn-primary " + (community.joined ? "btn-joined" : "")} onClick={() => toggleJoin(community.id)}>
          {community.joined ? "Unido ✓" : "Unirse"}
        </button>

        <h3 style={{ marginTop: 24 }}>Publicaciones de la comunidad</h3>
        {posts.length === 0 && <p className="muted">Aún no hay publicaciones en esta comunidad.</p>}
        {posts.map((p) => {
          const author = employeeById(p.authorId);
          return (
            <Card key={p.id} className="post-card">
              <div className="post-header">
                <Avatar name={author.name} size={36} />
                <div>
                  <div className="list-row-title">{author.name}</div>
                  <div className="muted small">{p.date}</div>
                </div>
              </div>
              <p className="post-body">{p.content}</p>
              <div className="post-actions">
                <span className="muted small">{p.likedByMe ? "❤️" : "🤍"} {p.likes} · {p.comments.length} comentarios</span>
              </div>
            </Card>
          );
        })}
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Comunidades</h1>
        <p className="muted">Únete a grupos de interés y conecta con colegas de toda la empresa</p>
      </div>
      <div className="directory-grid">
        {communities.map((c) => (
          <div key={c.id} className="community-card">
            <div className="community-icon" onClick={() => navigate(`comunidades/${c.id}`)}>{c.icon}</div>
            <div className="list-row-title" onClick={() => navigate(`comunidades/${c.id}`)}>{c.name}</div>
            <div className="muted small">{c.members} miembros</div>
            <p className="muted small community-desc">{c.description}</p>
            <Badge tone="dept">{c.category}</Badge>
            <button className={"btn-primary btn-small " + (c.joined ? "btn-joined" : "")} onClick={() => toggleJoin(c.id)}>
              {c.joined ? "Unido ✓" : "Unirse"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- DIRECTORIO ----------
function DirectoryPage({ param }) {
  const [query, setQuery] = useState("");
  if (param) {
    const emp = EMPLOYEES.find((e) => String(e.id) === param);
    if (!emp) return <div className="page">Empleado no encontrado.</div>;
    const manager = EMPLOYEES.find((e) => e.id === emp.manager);
    const reports = EMPLOYEES.filter((e) => e.manager === emp.id);
    return (
      <div className="page">
        <a className="link-more" onClick={() => navigate("directory")}>← Volver al directorio</a>
        <div className="profile-header">
          <Avatar name={emp.name} size={72} />
          <div>
            <h1>{emp.name}</h1>
            <p className="muted">{emp.role} · {emp.dept}</p>
            <p className="muted small">{emp.email} · {emp.location}</p>
          </div>
        </div>
        <div className="home-grid">
          {manager && (
            <Card title="Gerente">
              <div className="list-row" onClick={() => navigate(`directory/${manager.id}`)}>
                <Avatar name={manager.name} size={32} />
                <div>
                  <div className="list-row-title">{manager.name}</div>
                  <div className="muted small">{manager.role}</div>
                </div>
              </div>
            </Card>
          )}
          {reports.length > 0 && (
            <Card title={`Reportes Directos (${reports.length})`}>
              {reports.map((r) => (
                <div key={r.id} className="list-row" onClick={() => navigate(`directory/${r.id}`)}>
                  <Avatar name={r.name} size={32} />
                  <div>
                    <div className="list-row-title">{r.name}</div>
                    <div className="muted small">{r.role}</div>
                  </div>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>
    );
  }

  const filtered = EMPLOYEES.filter(
    (e) =>
      e.name.toLowerCase().includes(query.toLowerCase()) ||
      e.dept.toLowerCase().includes(query.toLowerCase()) ||
      e.role.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <h1>Directorio de Empleados</h1>
        <p className="muted">{EMPLOYEES.length} personas en {new Set(EMPLOYEES.map((e) => e.dept)).size} unidades de negocio</p>
      </div>
      <input
        className="search-input"
        placeholder="Buscar por nombre, rol o departamento..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="directory-grid">
        {filtered.map((e) => (
          <div key={e.id} className="employee-card" onClick={() => navigate(`directory/${e.id}`)}>
            <Avatar name={e.name} size={56} />
            <div className="list-row-title">{e.name}</div>
            <div className="muted small">{e.role}</div>
            <Badge tone="dept">{e.dept}</Badge>
          </div>
        ))}
        {filtered.length === 0 && <p className="muted">No se encontraron resultados.</p>}
      </div>
    </div>
  );
}

// ---------- NOTICIAS ----------
function NewsPage({ param }) {
  if (param) {
    const post = NEWS.find((n) => String(n.id) === param);
    if (!post) return <div className="page">Artículo no encontrado.</div>;
    return (
      <div className="page narrow">
        <a className="link-more" onClick={() => navigate("news")}>← Volver a noticias</a>
        {post.image && <img className="news-hero" src={post.image} alt={post.title} />}
        <Badge>{post.category}</Badge>
        <h1>{post.title}</h1>
        <p className="muted small">Por {post.author} · {post.date}</p>
        <p className="article-body">{post.body}</p>
      </div>
    );
  }
  return (
    <div className="page">
      <div className="page-header">
        <h1>Noticias de la Empresa</h1>
        <p className="muted">Anuncios de toda la organización BID Group</p>
      </div>
      {NEWS.map((n) => (
        <Card key={n.id} className="news-card">
          <div className="list-row news-row" onClick={() => navigate(`news/${n.id}`)}>
            {n.image && <img className="news-thumb" src={n.image} alt={n.title} />}
            <div>
              <Badge>{n.category}</Badge>
              <div className="list-row-title" style={{ marginTop: 6 }}>{n.title}</div>
              <div className="muted small">{n.author} · {n.date}</div>
              <p className="muted" style={{ marginTop: 6 }}>{n.excerpt}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

// ---------- WIKI ----------
function WikiPage() {
  const [openArticle, setOpenArticle] = useState(null);
  if (openArticle) {
    const article = WIKI_CATEGORIES.flatMap((c) => c.articles).find((a) => a.id === openArticle);
    return (
      <div className="page narrow">
        <a className="link-more" onClick={() => setOpenArticle(null)}>← Volver a la wiki</a>
        <h1>{article.title}</h1>
        <p className="muted small">Última actualización {article.updated}</p>
        <p className="article-body">{article.content}</p>
      </div>
    );
  }
  return (
    <div className="page">
      <div className="page-header">
        <h1>Base de Conocimiento</h1>
        <p className="muted">Políticas, guías e instructivos</p>
      </div>
      {WIKI_CATEGORIES.map((cat) => (
        <Card key={cat.name} title={cat.name}>
          {cat.articles.map((a) => (
            <div key={a.id} className="list-row" onClick={() => setOpenArticle(a.id)}>
              <div>
                <div className="list-row-title">{a.title}</div>
                <div className="muted small">Actualizado {a.updated}</div>
              </div>
            </div>
          ))}
        </Card>
      ))}
    </div>
  );
}

// ---------- EVENTOS ----------
function EventsPage() {
  const monthNames = { Jan: "ene", Feb: "feb", Mar: "mar", Apr: "abr", May: "may", Jun: "jun", Jul: "jul", Aug: "ago", Sep: "sep", Oct: "oct", Nov: "nov", Dec: "dic" };
  const sorted = [...EVENTS].sort((a, b) => new Date(a.date) - new Date(b.date));
  return (
    <div className="page">
      <div className="page-header">
        <h1>Calendario de Eventos</h1>
        <p className="muted">Próximos eventos de la empresa y de los equipos</p>
      </div>
      <div className="events-list">
        {sorted.map((e) => {
          const enMonth = new Date(e.date).toLocaleString("en-US", { month: "short" });
          return (
            <div key={e.id} className="event-row">
              <div className="event-date">
                <div className="event-day">{new Date(e.date).getDate()}</div>
                <div className="event-month">{monthNames[enMonth] || enMonth}</div>
              </div>
              <div className="event-info">
                <div className="list-row-title">{e.title}</div>
                <div className="muted small">{e.time} · {e.location}</div>
              </div>
              <Badge tone="dept">{e.type}</Badge>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------- RRHH ----------
function HRPage() {
  const [form, setForm] = useState({ type: "Vacaciones", start: "", end: "" });
  const [submitted, setSubmitted] = useState(false);
  const [requests, setRequests] = useState(TIME_OFF_HISTORY);

  function submit(e) {
    e.preventDefault();
    if (!form.start || !form.end) return;
    setRequests([
      { id: Date.now(), type: form.type, start: form.start, end: form.end, status: "Pendiente" },
      ...requests,
    ]);
    setSubmitted(true);
    setForm({ type: "Vacaciones", start: "", end: "" });
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Autoservicio de RRHH</h1>
        <p className="muted">Gestiona tiempo libre, beneficios y políticas</p>
      </div>
      <div className="home-grid">
        <Card title="Solicitar Tiempo Libre">
          <form onSubmit={submit} className="form">
            <label>
              Tipo
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option>Vacaciones</option>
                <option>Día de Bienestar</option>
                <option>Incapacidad</option>
                <option>Licencia Parental</option>
              </select>
            </label>
            <label>
              Fecha de inicio
              <input type="date" value={form.start} onChange={(e) => setForm({ ...form, start: e.target.value })} />
            </label>
            <label>
              Fecha de fin
              <input type="date" value={form.end} onChange={(e) => setForm({ ...form, end: e.target.value })} />
            </label>
            <button type="submit" className="btn-primary">Enviar Solicitud</button>
            {submitted && <p className="success-text">¡Solicitud enviada!</p>}
          </form>
        </Card>

        <Card title="Saldo de Tiempo Libre">
          <div className="balance-grid">
            <div className="balance-item">
              <div className="balance-num">12.5</div>
              <div className="muted small">Días de vacaciones restantes</div>
            </div>
            <div className="balance-item">
              <div className="balance-num">3</div>
              <div className="muted small">Días de bienestar restantes</div>
            </div>
          </div>
        </Card>

        <Card title="Historial de Solicitudes" className="span-2">
          {requests.map((r) => (
            <div key={r.id} className="list-row">
              <div>
                <div className="list-row-title">{r.type}</div>
                <div className="muted small">{r.start} → {r.end}</div>
              </div>
              <Badge tone={r.status === "Aprobado" ? "success" : r.status === "Pendiente" ? "warning" : "default"}>
                {r.status}
              </Badge>
            </div>
          ))}
        </Card>

        <Card title="Beneficios y Políticas">
          <div className="list-row" onClick={() => navigate("wiki")}>Beneficios de Salud y Bienestar</div>
          <div className="list-row" onClick={() => navigate("wiki")}>Plan de Retiro (401k)</div>
          <div className="list-row" onClick={() => navigate("wiki")}>Política de Licencia Parental</div>
        </Card>
      </div>
    </div>
  );
}

// ---------- SOPORTE DE TI ----------
function ITPage() {
  const [tickets, setTickets] = useState(IT_TICKETS);
  const [form, setForm] = useState({ subject: "", priority: "Media", description: "" });
  const [submitted, setSubmitted] = useState(false);

  function submit(e) {
    e.preventDefault();
    if (!form.subject) return;
    setTickets([
      { id: Date.now(), subject: form.subject, status: "Abierto", priority: form.priority, created: new Date().toISOString().slice(0, 10) },
      ...tickets,
    ]);
    setForm({ subject: "", priority: "Media", description: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Soporte de TI</h1>
        <p className="muted">Envía y da seguimiento a tickets de soporte</p>
      </div>
      <div className="home-grid">
        <Card title="Enviar un Nuevo Ticket">
          <form onSubmit={submit} className="form">
            <label>
              Asunto
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Describe brevemente el problema"
              />
            </label>
            <label>
              Prioridad
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                <option>Baja</option>
                <option>Media</option>
                <option>Alta</option>
              </select>
            </label>
            <label>
              Descripción
              <textarea
                rows="3"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Agrega cualquier detalle relevante..."
              />
            </label>
            <button type="submit" className="btn-primary">Enviar Ticket</button>
            {submitted && <p className="success-text">¡Ticket enviado!</p>}
          </form>
        </Card>

        <Card title="Mis Tickets" className="span-2">
          {tickets.map((t) => (
            <div key={t.id} className="list-row">
              <div>
                <div className="list-row-title">{t.subject}</div>
                <div className="muted small">#{t.id} · Abierto el {t.created} · Prioridad {t.priority}</div>
              </div>
              <Badge tone={t.status === "Resuelto" ? "success" : t.status === "En Progreso" ? "warning" : "default"}>
                {t.status}
              </Badge>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ---------- RECURSOS ----------
function ResourcesPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Recursos</h1>
        <p className="muted">Acceso rápido a las herramientas que tu equipo usa todos los días</p>
      </div>
      <div className="quick-links large">
        {RESOURCES.map((r) => (
          <a key={r.name} href={r.url} className="quick-link-card">
            <span className="quick-link-icon large">{r.icon}</span>
            <div>
              <div className="list-row-title">{r.name}</div>
              <div className="muted small">{r.desc}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

// ---------- RECONOCIMIENTOS ----------
const REACTION_TYPES = [
  { key: "heart", icon: "❤️" },
  { key: "thumbsup", icon: "👍" },
];

function emptyReactions() {
  return {
    heart: { count: 0, reactedByMe: false, people: [] },
    thumbsup: { count: 0, reactedByMe: false, people: [] },
  };
}

function reactionLine(reaction) {
  if (reaction.count === 0) return null;
  const names = reaction.reactedByMe ? ["Tú", ...reaction.people] : reaction.people;
  const shown = names.slice(0, 2);
  const remaining = reaction.count - shown.length;
  return shown.join(", ") + (remaining > 0 ? ` y ${remaining} más` : "");
}

function RecognitionPage() {
  const [kudos, setKudos] = useState(KUDOS);
  const [form, setForm] = useState({ to: EMPLOYEES[0].name, message: "", photo: null });

  function submit(e) {
    e.preventDefault();
    if (!form.message) return;
    setKudos([
      {
        id: Date.now(), from: CURRENT_USER.name, to: form.to, message: form.message,
        date: new Date().toISOString().slice(0, 10),
        image: form.photo, reactions: emptyReactions(),
      },
      ...kudos,
    ]);
    setForm({ to: form.to, message: "", photo: null });
  }

  function handlePhotoChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setForm({ ...form, photo: URL.createObjectURL(file) });
  }

  function toggleReaction(kudoId, type) {
    setKudos(kudos.map((k) => {
      if (k.id !== kudoId) return k;
      const r = k.reactions[type];
      const reactedByMe = !r.reactedByMe;
      return { ...k, reactions: { ...k.reactions, [type]: { ...r, reactedByMe, count: r.count + (reactedByMe ? 1 : -1) } } };
    }));
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Muro de Reconocimientos</h1>
        <p className="muted">Celebra los logros y reconoce a tus compañeros</p>
      </div>
      <div className="home-grid">
        <Card title="Dar Reconocimiento">
          <form onSubmit={submit} className="form">
            <label>
              Para
              <select value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })}>
                {EMPLOYEES.map((e) => (
                  <option key={e.id}>{e.name}</option>
                ))}
              </select>
            </label>
            <label>
              Mensaje
              <textarea
                rows="3"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="¿Qué hizo bien esta persona?"
              />
            </label>
            <label>
              Foto (opcional)
              <input type="file" accept="image/*" onChange={handlePhotoChange} />
            </label>
            {form.photo && (
              <div className="photo-preview">
                <img src={form.photo} alt="Vista previa" />
                <button type="button" className="btn-secondary" onClick={() => setForm({ ...form, photo: null })}>Quitar foto</button>
              </div>
            )}
            <button type="submit" className="btn-primary">Publicar Reconocimiento</button>
          </form>
        </Card>

        <Card title="Reconocimientos Recientes" className="span-2">
          {kudos.map((k) => (
            <div key={k.id} className="kudo-card">
              <div className="kudo-row">
                {k.portrait ? (
                  <img className="kudo-portrait" src={k.portrait} alt={k.to} />
                ) : (
                  <Avatar name={k.from} size={36} />
                )}
                <div>
                  <div><b>{k.from}</b> → <b>{k.to}</b> <span className="muted small">{k.date}</span></div>
                  <div className="muted">{k.message}</div>
                </div>
              </div>
              {k.image && <img className="kudo-photo" src={k.image} alt={`Logro de ${k.to}`} />}
              <div className="reaction-row">
                {REACTION_TYPES.map((rt) => {
                  const r = k.reactions[rt.key];
                  return (
                    <button
                      key={rt.key}
                      className={"reaction-btn " + (r.reactedByMe ? "reacted" : "")}
                      onClick={() => toggleReaction(k.id, rt.key)}
                    >
                      {rt.icon} {r.count}
                    </button>
                  );
                })}
              </div>
              <div className="muted small reaction-people">
                {REACTION_TYPES.map((rt) => reactionLine(k.reactions[rt.key])).filter(Boolean).join(" · ")}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ---------- RINCÓN DE LIDERAZGO ----------
function LeadershipPage() {
  const [questions, setQuestions] = useState(AMA_QUESTIONS);
  const [newQuestion, setNewQuestion] = useState("");
  const exec = employeeById(UPCOMING_AMA.execId);

  function submitQuestion(e) {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    setQuestions([
      { id: Date.now(), question: newQuestion, author: CURRENT_USER.name, upvotes: 1 },
      ...questions,
    ]);
    setNewQuestion("");
  }

  function upvote(id) {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, upvotes: q.upvotes + 1 } : q)));
  }

  const sortedQuestions = [...questions].sort((a, b) => b.upvotes - a.upvotes);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Rincón de Liderazgo</h1>
        <p className="muted">Actualizaciones directas del equipo ejecutivo y sesiones de preguntas y respuestas</p>
      </div>

      <Card title="Próxima Sesión de Preguntas y Respuestas" className="ama-card">
        <div className="post-header">
          <Avatar name={exec.name} size={44} />
          <div>
            <div className="list-row-title">{exec.name} · {exec.role}</div>
            <div className="muted small">{UPCOMING_AMA.date} · {UPCOMING_AMA.time}</div>
          </div>
        </div>
        <h3 style={{ marginTop: 12 }}>{UPCOMING_AMA.topic}</h3>
        <p className="muted">{UPCOMING_AMA.description}</p>

        <form onSubmit={submitQuestion} className="form" style={{ marginTop: 12 }}>
          <label>
            Envía tu pregunta
            <input
              type="text"
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="Escribe tu pregunta para la sesión..."
            />
          </label>
          <button type="submit" className="btn-primary">Enviar Pregunta</button>
        </form>

        <h3 style={{ marginTop: 20 }}>Preguntas de la comunidad</h3>
        {sortedQuestions.map((q) => (
          <div key={q.id} className="list-row question-row">
            <div>
              <div className="list-row-title">{q.question}</div>
              <div className="muted small">— {q.author}</div>
            </div>
            <button className="upvote-btn" onClick={() => upvote(q.id)}>▲ {q.upvotes}</button>
          </div>
        ))}
      </Card>

      <Card title="Publicaciones de Liderazgo">
        {LEADERSHIP_POSTS.map((p) => {
          const author = employeeById(p.authorId);
          return (
            <div key={p.id} className="post-card leadership-post">
              <div className="post-header">
                <Avatar name={author.name} size={40} />
                <div>
                  <div className="list-row-title">{author.name} · {author.role}</div>
                  <div className="muted small">{p.date}</div>
                </div>
              </div>
              <h3 style={{ marginTop: 8 }}>{p.title}</h3>
              <p className="post-body">{p.content}</p>
              <div className="post-actions">
                <span className="muted small">❤️ {p.likes}</span>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

// ---------- LAYOUT ----------
function App() {
  const { section, param } = useHashRoute();

  const page = useMemo(() => {
    switch (section) {
      case "home": return <HomePage />;
      case "feed": return <FeedPage />;
      case "comunidades": return <ComunidadesPage param={param} />;
      case "directory": return <DirectoryPage param={param} />;
      case "news": return <NewsPage param={param} />;
      case "wiki": return <WikiPage />;
      case "events": return <EventsPage />;
      case "hr": return <HRPage />;
      case "it": return <ITPage />;
      case "resources": return <ResourcesPage />;
      case "recognition": return <RecognitionPage />;
      case "leadership": return <LeadershipPage />;
      default: return <HomePage />;
    }
  }, [section, param]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">BID</span>
          <span>BID Group</span>
        </div>
        <nav>
          {NAV_ITEMS.map((item) => (
            <div
              key={item.key}
              className={"nav-item " + (section === item.key ? "active" : "")}
              onClick={() => navigate(item.key)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </div>
          ))}
        </nav>
      </aside>
      <div className="main-col">
        <header className="topbar">
          <input className="search-input topbar-search" placeholder="Buscar en la intranet..." />
          <div className="topbar-user" onClick={() => navigate(`directory/${CURRENT_USER.id}`)}>
            <Avatar name={CURRENT_USER.name} size={36} />
            <span>{CURRENT_USER.name}</span>
          </div>
        </header>
        <main className="content">{page}</main>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
