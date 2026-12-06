import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const links = {
  github: 'https://github.com/Edinson2499',
  linkedin: 'https://www.linkedin.com/in/edinson-caceres-25ab861bb/',
  whatsapp: 'https://wa.me/573046611102',
  email: 'mailto:javiercito9456@gmail.com',
};

const projects = [
  {
    name: 'RAG Production System',
    category: 'IA',
    description: 'Asistente de soporte e incidencias con búsqueda híbrida y respuestas basadas en documentación con referencias.',
    stack: 'Python · FastAPI · LangChain · PostgreSQL/pgvector',
    url: 'https://github.com/Edinson2499/rag-production-system',
  },
  {
    name: 'SoporteTI-Agent',
    category: 'Soporte TI',
    description: 'Agente para analizar incidencias, consultar una base de conocimiento y escalar casos para aprobación humana.',
    stack: 'Python · FastAPI · AWS',
    url: 'https://github.com/Edinson2499/SoporteTI-Agent',
  },
  {
    name: 'Estructuras de datos',
    category: 'Desarrollo',
    description: 'Programas de práctica sobre estructuras de datos y resolución de problemas.',
    stack: 'C++ · Estructuras de datos',
    url: 'https://github.com/Edinson2499/c-data-structure',
  },
];

const experience = [
  {
    company: 'Alkosto S.A.',
    period: 'Jul 2024 — Actualidad',
    role: 'Cajero titular de punto de pago; anteriormente empacador y auxiliar de mercado',
    detail: 'Desde marzo de 2025, funciones delegadas de soporte TI nivel 1 y 2: diagnóstico de POS, periféricos, impresoras, datáfonos y conectividad; soporte a software comercial y escalamiento de incidencias.',
  },
  {
    company: 'La Casona',
    period: '2022 — Ago 2024',
    role: 'Administrador y técnico de sistemas',
    detail: 'Administración, inventarios y reportes; mantenimiento de equipos, red local y facturación, soporte a usuarios e instalación de software.',
  },
  {
    company: 'HyV Computadores',
    period: '2023 — 2024',
    role: 'Técnico de soporte freelance',
    detail: 'Diagnóstico y reparación de computadores, instalación de Windows y Linux, configuración de impresoras y redes, eliminación de malware y respaldo de información.',
  },
  {
    company: 'Cigarrería y Cafetería El Cóndor',
    period: '2020 — 2022',
    role: 'Administrador y técnico de sistemas',
    detail: 'Administración e inventarios; mantenimiento de equipos, red local y sistema de facturación.',
  },
];

const skillGroups = [
  { title: 'Soporte e infraestructura', items: 'ITIL v4 · Gestión y escalamiento de incidentes · POS · Hardware · Windows · Linux · AWS EC2 · Docker' },
  { title: 'Redes y seguridad', items: 'TCP/IP · DNS · DHCP · LAN · Wi-Fi · Respaldo de información · Eliminación de malware' },
  { title: 'Desarrollo y datos', items: 'Python · Java · C++ · SQL · FastAPI · React · MySQL · PostgreSQL' },
  { title: 'Herramientas', items: 'Jira Service Management · GLPI · Zammad · osTicket · Microsoft 365 · Excel · Power BI' },
];

function ExternalLink({ href, children, className }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function App() {
  const [filter, setFilter] = useState('Todos');
  const [search, setSearch] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
    } catch {
      // El tema sigue funcionando durante la visita si el almacenamiento no está disponible.
    }
  }, [dark]);

  const query = search.trim().toLocaleLowerCase('es');
  const visibleProjects = projects.filter((project) =>
    (filter === 'Todos' || project.category === filter)
    && [project.name, project.category, project.description, project.stack]
      .some((value) => value.toLocaleLowerCase('es').includes(query))
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email.replace('mailto:', ''));
      setCopyStatus('Correo copiado.');
    } catch {
      setCopyStatus('No se pudo copiar. Usa el enlace de correo.');
    }
  }

  return (
    <div className={`app${dark ? ' dark' : ''}`}>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className="topbar">
        <div className="container nav">
          <a className="brand" href="#inicio" aria-label="Edinson Cáceres, inicio">EC<span>.</span></a>
          <nav aria-label="Navegación principal">
            <a href="#experiencia">Experiencia</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <button className="theme-button" onClick={() => setDark(!dark)} aria-pressed={dark} aria-label={dark ? 'Activar tema claro' : 'Activar tema oscuro'}>
            {dark ? '☀' : '☾'}
          </button>
        </div>
      </header>

      <main id="contenido">
        <section className="hero container" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot" /> ABIERTO A OPORTUNIDADES</p>
            <h1>Hola, soy <span>Edinson Cáceres.</span></h1>
            <p className="hero-subtitle">Tecnología para resolver problemas reales.</p>
            <p className="lead">Experiencia en soporte TI y una pasión por crear soluciones con IA. Busco seguir creciendo en soporte, ingeniería de IA y ciberseguridad junior.</p>
            <div className="actions">
              <ExternalLink href={links.whatsapp} className="button primary">Hablemos por WhatsApp <span aria-hidden="true">↗</span></ExternalLink>
              <a className="button secondary" href="#proyectos">Ver proyectos <span aria-hidden="true">↓</span></a>
            </div>
            <p className="hero-meta">Bogotá, Colombia <span>•</span> Inglés B1 <span>•</span> Español nativo</p>
          </div>
          <aside className="hero-card" aria-label="Resumen profesional">
            <div className="card-top"><span>PERFIL PROFESIONAL</span><span className="card-indicator">● ● ●</span></div>
            <div className="avatar" aria-hidden="true">EC</div>
            <h2>Edinson Javier<br />Cáceres García</h2>
            <p>Soporte TI · IA aplicada · Ciberseguridad</p>
            <div className="card-line" />
            <div className="card-detail"><span>Formación</span><strong>Ingeniería de Sistemas y Computación</strong></div>
            <div className="card-detail"><span>Estado</span><strong>Grado previsto: marzo de 2027</strong></div>
            <div className="card-detail"><span>Ubicación</span><strong>Bogotá, Colombia</strong></div>
          </aside>
        </section>

        <section className="strip">
          <div className="container strip-inner">
            <div><span>01</span><strong>Soporte TI</strong><small>Personas, equipos y operación</small></div>
            <div><span>02</span><strong>IA aplicada</strong><small>Automatización y asistentes</small></div>
            <div><span>03</span><strong>Ciberseguridad</strong><small>Aprendizaje y buenas prácticas</small></div>
          </div>
        </section>

        <section className="section container" id="experiencia">
          <div className="section-heading">
            <div><p className="eyebrow">TRAYECTORIA</p><h2>Experiencia que suma.</h2></div>
            <p>Soporte a usuarios y tecnología en entornos comerciales, con atención al detalle y escalamiento responsable.</p>
          </div>
          <div className="timeline">
            {experience.map((job) => (
              <article className="job" key={job.company}>
                <div className="job-date">{job.period}</div>
                <div><h3>{job.company}</h3><p className="role">{job.role}</p><p>{job.detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="proyectos">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">PORTAFOLIO</p><h2>Aprender haciendo.</h2></div>
              <p>Una selección de repositorios públicos donde exploro IA, soporte y desarrollo.</p>
            </div>
            <div className="filters" role="group" aria-label="Filtrar proyectos">
              {['Todos', 'IA', 'Soporte TI', 'Desarrollo'].map((option) => (
                <button key={option} className={filter === option ? 'active' : ''} aria-pressed={filter === option} aria-controls="lista-proyectos" onClick={() => setFilter(option)}>{option}</button>
              ))}
            </div>
            <label className="search-label" htmlFor="buscar-proyectos">Buscar por tecnología o palabra clave</label>
            <input id="buscar-proyectos" className="project-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Por ejemplo: Python, React, soporte" aria-controls="lista-proyectos" />
            <p className="project-count" role="status">{visibleProjects.length === 1 ? '1 proyecto encontrado' : `${visibleProjects.length} proyectos encontrados`}</p>
            {visibleProjects.length === 0 && <button className="reset-filters" onClick={() => { setFilter('Todos'); setSearch(''); }}>Limpiar búsqueda y filtros</button>}
            <div className="project-grid" id="lista-proyectos">
              {projects.map((project) => (
                <article className={`project-card${visibleProjects.includes(project) ? '' : ' is-hidden'}`} key={project.name}>
                  <div className="project-top"><span>{project.category}</span><span aria-hidden="true">↗</span></div>
                  <h3>{project.name}</h3><p>{project.description}</p><p className="stack">{project.stack}</p>
                  <ExternalLink href={project.url} className="project-link">Ver código en GitHub <span aria-hidden="true">→</span></ExternalLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="habilidades">
          <div className="section-heading">
            <div><p className="eyebrow">CAJA DE HERRAMIENTAS</p><h2>Conocimientos y habilidades.</h2></div>
            <p>Una base técnica que sigo fortaleciendo mediante experiencia y proyectos.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => <article className="skill" key={group.title}><span>0{index + 1}</span><h3>{group.title}</h3><p>{group.items}</p></article>)}
          </div>
        </section>

        <section className="section education">
          <div className="container education-inner">
            <div><p className="eyebrow">FORMACIÓN</p><h2>Siempre aprendiendo.</h2></div>
            <div className="education-list">
              <article><h3>Ingeniería de Sistemas y Computación</h3><p>Universidad Antonio Nariño · Materias terminadas, grado previsto en marzo de 2027</p></article>
              <article><h3>Técnico en Ensamble y Mantenimiento de Computadores y Redes</h3><p>Instituto Coomuldesa · 2015–2017</p></article>
            </div>
          </div>
        </section>

        <section className="section container contact" id="contacto">
          <p className="eyebrow">¿HABLAMOS?</p>
          <h2>Construyamos algo útil.</h2>
          <p>Estoy interesado en oportunidades junior, proyectos y conversaciones sobre tecnología.</p>
          <div className="actions contact-actions">
            <ExternalLink href={links.whatsapp} className="button primary">Contactar por WhatsApp <span aria-hidden="true">↗</span></ExternalLink>
            <a className="button secondary" href={links.email}>Enviar correo <span aria-hidden="true">↗</span></a>
            <button className="button secondary" onClick={copyEmail}>Copiar correo</button>
            <button className="button secondary" onClick={() => window.print()}>Imprimir currículum</button>
          </div>
          <p className="copy-status" role="status">{copyStatus}</p>
          <a className="email" href={links.email}>javiercito9456@gmail.com</a>
        </section>
      </main>
      <footer><div className="container footer-inner"><span>© {new Date().getFullYear()} Edinson Cáceres</span><div><ExternalLink href={links.github}>GitHub</ExternalLink><ExternalLink href={links.linkedin}>LinkedIn</ExternalLink></div></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
