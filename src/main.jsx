import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { contact, projects, featured, others, skills, education, languages, marquee } from './data.js';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
let lenis;

const img = (name, widths) => ({
  src: `/img/${name}-${widths[widths.length - 1]}.webp`,
  srcSet: widths.map(w => `/img/${name}-${w}.webp ${w}w`).join(', '),
});
// Imagem da galeria (gerada por npm run images em /img/g).
const shotImg = s => img(`g/${s.name}`, s.phone ? [480, 900] : [1000, 1800]);

// Quebra o texto em caracteres mascarados para a animação de entrada.
function Split({ text, className = '' }) {
  return (
    <span className={`split ${className}`} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span className="split-word" key={w} aria-hidden="true">
          {[...word].map((ch, c) => <span className="char" key={c}>{ch}</span>)}
        </span>
      ))}
    </span>
  );
}

function Arrow() {
  return <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000 * 20);
    return () => clearInterval(id);
  }, []);
  return <span>{now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' })} BRT</span>;
}

function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-count"><span>0</span>%</div>
      <div className="preloader-name">Markos Winycius — Portfólio 2026</div>
      <div className="preloader-bar"><i /></div>
    </div>
  );
}

function Cursor() {
  const dot = useRef();
  const ring = useRef();
  useEffect(() => {
    if (!finePointer) return;
    const xDot = gsap.quickTo(dot.current, 'x', { duration: 0.08 });
    const yDot = gsap.quickTo(dot.current, 'y', { duration: 0.08 });
    const xRing = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' });
    const yRing = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' });
    const move = e => { xDot(e.clientX); yDot(e.clientY); xRing(e.clientX); yRing(e.clientY); };
    const over = e => {
      const target = e.target.closest('a, button, [data-cursor]');
      ring.current.dataset.label = target?.dataset.cursor || '';
      ring.current.classList.toggle('is-link', !!target);
      ring.current.classList.toggle('is-label', !!target?.dataset.cursor);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over); };
  }, []);
  if (!finePointer) return null;
  return <><div className="cursor-dot" ref={dot} /><div className="cursor-ring" ref={ring} /></>;
}

const sections = [['#sobre', 'Sobre'], ['#projetos', 'Projetos'], ['#skills', 'Skills'], ['#formacao', 'Formação']];

function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    open ? lenis?.stop() : lenis?.start();
    const esc = e => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);
  const go = e => {
    const href = e.currentTarget.getAttribute('href');
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setOpen(false);
    lenis?.start();
    lenis ? lenis.scrollTo(href, { offset: 0, duration: 1.4 }) : document.querySelector(href)?.scrollIntoView();
  };
  return (
    <>
      <header className="nav">
        <a href="#top" className="nav-logo" onClick={go}>MW<sup>®</sup></a>
        <nav aria-label="Seções">
          {sections.map(([href, label]) => (
            <a key={href} href={href} onClick={go}><span data-text={label}>{label}</span></a>
          ))}
        </nav>
        <div className="nav-right">
          <a href="#contato" className="nav-cta" onClick={go}>Contato</a>
          <button type="button" className={`nav-burger ${open ? 'is-open' : ''}`} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="menu-mobile" onClick={() => setOpen(o => !o)}>
            <i /><i />
          </button>
        </div>
        <div className="nav-progress"><i /></div>
      </header>
      <div className={`menu-mobile ${open ? 'is-open' : ''}`} id="menu-mobile" aria-hidden={!open}>
        <nav aria-label="Menu">
          {[...sections, ['#contato', 'Contato']].map(([href, label], i) => (
            <a key={href} href={href} onClick={go} tabIndex={open ? 0 : -1} style={{ '--i': i }}>
              <small>0{i + 1}</small>{label}
            </a>
          ))}
        </nav>
        <div className="menu-mobile-foot">
          <a href={contact.instagram} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>Instagram ↗</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>LinkedIn ↗</a>
          <a href={contact.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>GitHub ↗</a>
        </div>
      </div>
    </>
  );
}

function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef();
  useEffect(() => {
    if (!finePointer || reduceMotion) return;
    const el = ref.current;
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, .4)' });
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, .4)' });
    const move = e => {
      const b = el.getBoundingClientRect();
      x((e.clientX - b.left - b.width / 2) * strength);
      y((e.clientY - b.top - b.height / 2) * strength);
    };
    const leave = () => { x(0); y(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [strength]);
  return <span className="magnetic" ref={ref}>{children}</span>;
}

function Hero() {
  const avatar = useRef();
  const tilt = e => {
    if (!finePointer || reduceMotion) return;
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    gsap.to(avatar.current, { rotate: x * 24, x: x * 30, y: y * 20, duration: 1, ease: 'power3.out' });
    gsap.to('.hero-photo img', { x: x * -18, y: y * -12, duration: 1.2, ease: 'power3.out' });
  };
  return (
    <section className="hero" id="top" onPointerMove={tilt}>
      <div className="hero-meta">
        <span className="status"><i /> Disponível para novas oportunidades</span>
        <span>Brasília, DF — <Clock /></span>
      </div>
      <h1 className="hero-title">
        <span className="line line-1"><Split text="Markos" /><em className="hero-amp">engenheiro<br />de software</em></span>
        <span className="line line-2"><Split text="Winycius" /></span>
      </h1>
      <div className="hero-photo">
        <img {...img('markos-foto', [480, 900])} sizes="(max-width: 760px) 70vw, 30vw" alt="Foto de Markos Winycius sorrindo, de óculos redondos" />
        <span className="hero-photo-tag">Markos, 2026</span>
      </div>
      <img className="hero-avatar" ref={avatar} {...img('markos-avatar', [360, 720])} sizes="180px" alt="" aria-hidden="true" />
      <p className="hero-lead">
        Engenheiro de software formado pela <strong>UNICEPLAC</strong>. Construo produtos digitais com código, design e <em>IA generativa</em> — do primeiro rascunho ao deploy.
      </p>
      <div className="hero-actions">
        <Magnetic><a className="btn btn-accent" href="#projetos" onClick={e => { e.preventDefault(); lenis?.scrollTo('#projetos', { duration: 1.4 }); }}>Ver projetos <Arrow /></a></Magnetic>
        <Magnetic><a className="btn btn-ghost" href={contact.instagram} target="_blank" rel="noreferrer">Instagram <Arrow /></a></Magnetic>
      </div>
      <div className="hero-scroll" aria-hidden="true"><span>Role</span><i /></div>
    </section>
  );
}

function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map(k => (
          <div className="marquee-group" key={k}>
            {items.map((t, i) => <span key={i}>{t}<b>✺</b></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  const statement = 'Sou engenheiro de software, formado pela UNICEPLAC em dezembro de 2026. Uno código, design e IA para transformar ideias em sites, apps, bots e jogos que funcionam — e que as pessoas gostam de usar.';
  const stats = [[2026, '', 'formado em Engenharia de Software'], [projects.length, '', 'projetos no portfólio'], [featured.length, '', 'produtos no ar, em uso de verdade']];
  return (
    <section className="about" id="sobre">
      <div className="section-label"><span>01</span> Sobre</div>
      <p className="about-statement">
        {statement.split(' ').map((w, i) => <span className="word" key={i}>{w} </span>)}
      </p>
      <div className="about-grid">
        <div className="stats">
          {stats.map(([n, suf, label]) => (
            <div className="stat" key={label}>
              <strong><span className="count" data-to={n}>{n}</span>{suf}</strong>
              <small>{label}</small>
            </div>
          ))}
        </div>
        <article className="job">
          <div className="job-head">
            <span className="job-badge">Atual</span>
            <small>Experiência</small>
          </div>
          <h3>OnTrack Agência Digital</h3>
          <p className="job-role">Atendimento, Estratégia e Gestão de Clientes</p>
          <ul>
            <li>Relacionamento com clientes da agência, acompanhando dúvidas e necessidades.</li>
            <li>Análise de sites, sistemas, usabilidade e processos internos para encontrar oportunidades de melhoria.</li>
          </ul>
          <a className="link" href="https://ontrackagenciadigital.com.br" target="_blank" rel="noreferrer">ontrackagenciadigital.com.br <Arrow /></a>
        </article>
      </div>
    </section>
  );
}

function Lock() {
  return <svg className="lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
}

function Expand() {
  return <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>;
}

// Visualizador de prints: setas, teclado, arrastar no celular, miniaturas e zoom próprio
// (clique/toque amplia no ponto, arrastar move, pinça e rodinha do mouse ajustam).
// O gesto de pinça é tratado aqui para o navegador não ampliar a página inteira.
const ZOOM_MAX = 5;
const ZOOM_STEP = 2.5;

function Lightbox({ project, start, onClose }) {
  const [i, setI] = useState(start);
  const [z, setZ] = useState({ s: 1, x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const shots = project.gallery;
  const total = shots.length;
  const closeBtn = useRef();
  const strip = useRef();
  const imgRef = useRef();
  const figRef = useRef();
  const zRef = useRef(z);
  zRef.current = z;
  const pointers = useRef(new Map());
  const gesture = useRef(null);

  const reset = () => setZ({ s: 1, x: 0, y: 0 });
  const go = d => { reset(); setI(v => (v + d + total) % total); };
  const pick = k => { reset(); setI(k); };

  // Mantém a imagem ampliada dentro dos limites (sem sobrar borda vazia).
  const clamp = next => {
    const el = imgRef.current;
    const s = Math.min(ZOOM_MAX, Math.max(1, next.s));
    if (!el || s === 1) return { s: 1, x: 0, y: 0 };
    const mx = (el.offsetWidth * (s - 1)) / 2;
    const my = (el.offsetHeight * (s - 1)) / 2;
    return { s, x: Math.max(-mx, Math.min(mx, next.x)), y: Math.max(-my, Math.min(my, next.y)) };
  };

  // Amplia mantendo parado o ponto da tela (cx, cy) que está sob o dedo/mouse.
  const zoomAt = (cx, cy, s, base = zRef.current) => {
    const el = imgRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ox = r.left + r.width / 2 - base.x;
    const oy = r.top + r.height / 2 - base.y;
    const px = (cx - ox - base.x) / base.s;
    const py = (cy - oy - base.y) / base.s;
    setZ(clamp({ s, x: cx - ox - s * px, y: cy - oy - s * py }));
  };
  const zoomCenter = s => {
    const r = figRef.current.getBoundingClientRect();
    zoomAt(r.left + r.width / 2, r.top + r.height / 2, s);
  };

  useEffect(() => {
    lenis?.stop();
    document.documentElement.classList.add('lightbox-open');
    const last = document.activeElement;
    closeBtn.current?.focus();
    const key = e => {
      if (e.key === 'Escape') { zRef.current.s > 1 ? reset() : onClose(); }
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === '+' || e.key === '=') zoomCenter(zRef.current.s * 1.5);
      if (e.key === '-') zoomCenter(zRef.current.s / 1.5);
      if (e.key === '0') reset();
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
      document.documentElement.classList.remove('lightbox-open');
      lenis?.start();
      last?.focus?.();
    };
  }, []);

  // Rodinha do mouse amplia (precisa de listener não passivo para impedir a rolagem).
  useEffect(() => {
    const fig = figRef.current;
    const wheel = e => {
      e.preventDefault();
      const f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0025));
      zoomAt(e.clientX, e.clientY, zRef.current.s * f);
    };
    fig.addEventListener('wheel', wheel, { passive: false });
    return () => fig.removeEventListener('wheel', wheel);
  }, [i]);

  useEffect(() => {
    strip.current?.children[i]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [i]);

  const down = e => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...pointers.current.values()];
    if (pts.length === 2) {
      const [a, b] = pts;
      gesture.current = { type: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), base: zRef.current };
    } else if (pts.length === 1) {
      gesture.current = { type: 'drag', x0: e.clientX, y0: e.clientY, base: zRef.current, moved: false };
    }
  };
  const move = e => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (!g) return;
    if (g.type === 'pinch' && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, g.base.s * (d / g.d), g.base);
      return;
    }
    if (g.type === 'drag') {
      const dx = e.clientX - g.x0;
      const dy = e.clientY - g.y0;
      if (Math.abs(dx) + Math.abs(dy) > 6) g.moved = true;
      if (g.base.s > 1 && g.moved) {
        setDragging(true);
        setZ(clamp({ s: g.base.s, x: g.base.x + dx, y: g.base.y + dy }));
      }
    }
  };
  const up = e => {
    const g = gesture.current;
    pointers.current.delete(e.pointerId);
    setDragging(false);
    if (!g) return;
    if (g.type === 'pinch') {
      if (pointers.current.size === 0) gesture.current = null;
      return;
    }
    gesture.current = null;
    const dx = e.clientX - g.x0;
    if (!g.moved) {
      // Toque/clique simples: amplia no ponto ou volta ao tamanho normal.
      g.base.s > 1 ? reset() : zoomAt(e.clientX, e.clientY, ZOOM_STEP, g.base);
    } else if (g.base.s === 1 && Math.abs(dx) > 50) {
      go(dx < 0 ? 1 : -1); // arrastar sem zoom troca de print
    }
  };

  const shot = shots[i];
  const zoomed = z.s > 1;
  const full = `/img/g/${shot.name}-${shot.phone ? 900 : 1800}.webp`;
  return (
    <div className={`lightbox ${zoomed ? 'is-zoomed' : ''}`} role="dialog" aria-modal="true" aria-label={`Prints do projeto ${project.name}`} style={{ '--tone': project.tone }} data-lenis-prevent>
      <button className="lightbox-backdrop" type="button" aria-label="Fechar" tabIndex={-1} onClick={onClose} />
      <header className="lightbox-head">
        <div>
          <small>{project.kind}</small>
          <h3>{project.name}</h3>
        </div>
        <div className="lightbox-zoom" role="group" aria-label="Zoom">
          <button type="button" onClick={() => zoomCenter(z.s / 1.5)} disabled={!zoomed} aria-label="Diminuir zoom">−</button>
          <button type="button" className="lightbox-zoom-value" onClick={reset} aria-label="Tamanho normal">{Math.round(z.s * 100)}%</button>
          <button type="button" onClick={() => zoomCenter(z.s * 1.5)} disabled={z.s >= ZOOM_MAX} aria-label="Aumentar zoom">+</button>
        </div>
        <span className="lightbox-count">{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <button ref={closeBtn} type="button" className="lightbox-close" onClick={onClose} aria-label="Fechar galeria">×</button>
      </header>
      <div className="lightbox-stage">
        <button type="button" className="lightbox-nav prev" onClick={() => go(-1)} aria-label="Print anterior">‹</button>
        <figure
          key={shot.name}
          ref={figRef}
          className={`lightbox-figure ${shot.phone ? 'is-phone' : ''}`}
          data-cursor={zoomed ? 'Arrastar' : 'Ampliar'}
        >
          <img
            ref={imgRef}
            {...(zoomed ? { src: full } : shotImg(shot))}
            sizes={shot.phone ? '(max-width: 760px) 80vw, 420px' : '(max-width: 900px) 96vw, 80vw'}
            alt={shot.caption}
            draggable={false}
            className={dragging ? 'is-dragging' : ''}
            style={{ transform: `translate3d(${z.x}px, ${z.y}px, 0) scale(${z.s})` }}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
          />
        </figure>
        <button type="button" className="lightbox-nav next" onClick={() => go(1)} aria-label="Próximo print">›</button>
      </div>
      <p className="lightbox-caption">
        {shot.caption}{project.note && <small> {project.note}</small>}
        <small className="lightbox-tip">{zoomed ? 'Arraste para mover · toque de novo para voltar' : 'Toque ou clique no print para ampliar'}</small>
      </p>
      <div className="lightbox-strip" ref={strip}>
        {shots.map((s, k) => (
          <button key={s.name} type="button" className={`${k === i ? 'is-active' : ''} ${s.phone ? 'is-phone' : ''}`} onClick={() => pick(k)} aria-label={`Ver print ${k + 1}: ${s.caption}`} aria-current={k === i}>
            <img src={`/img/g/${s.name}-${s.phone ? 480 : 1000}.webp`} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
    </div>
  );
}

function ProjectMedia({ p, open }) {
  const [first, second] = p.gallery;
  const label = `Ver os ${p.gallery.length} prints de ${p.name}`;
  if (p.device === 'phone') {
    return (
      <button type="button" className="project-media is-phones" onClick={() => open(0)} data-cursor="Ver prints" aria-label={label}>
        <div className="phone phone-back">
          <div className="phone-view"><img {...shotImg(second)} sizes="300px" loading="lazy" decoding="async" alt="" /></div>
        </div>
        <div className="phone">
          <div className="phone-view"><img {...shotImg(first)} sizes="320px" loading="lazy" decoding="async" alt={first.caption} /></div>
        </div>
        <span className="media-badge"><Expand /> {p.gallery.length} prints</span>
      </button>
    );
  }
  return (
    <button type="button" className="project-media" onClick={() => open(0)} data-cursor="Ver prints" aria-label={label}>
      <div className="browser">
        <div className="browser-bar"><i /><i /><i /><span>{p.domain || `${p.id}.markoswcs.dev`}</span></div>
        <div className="browser-view">
          <img {...shotImg(first)} sizes="(max-width: 900px) 92vw, 55vw" loading="lazy" decoding="async" alt={first.caption} />
        </div>
      </div>
      <span className="media-badge"><Expand /> {p.gallery.length} prints</span>
    </button>
  );
}

function Projects() {
  const [viewer, setViewer] = useState(null);
  return (
    <section className="projects" id="projetos">
      <div className="projects-head">
        <div className="section-label"><span>02</span> Projetos selecionados</div>
        <h2 className="big-title"><Split text="Trabalhos" /> <em>recentes</em></h2>
        <p className="projects-hint">Clique em um projeto para ver as telas do sistema funcionando.</p>
      </div>
      <div className="project-stack">
        {featured.map((p, i) => (
          <article className="project" key={p.id} style={{ '--tone': p.tone, '--i': i }}>
            <div className="project-inner">
              <div className="project-info">
                <div className="project-index">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span>/ {String(featured.length).padStart(2, '0')}</span>
                  {p.private && <span className="private-tag"><Lock /> Repositório privado</span>}
                </div>
                <small className="project-kind">{p.kind} · {p.year}</small>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                {p.highlights && <ul className="highlights">{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>}
                <ul className="chips">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
                <div className="project-actions">
                  <Magnetic strength={0.2}>
                    <button type="button" className="btn btn-light" onClick={() => setViewer({ p, start: 0 })}>Ver prints <Expand /></button>
                  </Magnetic>
                  {p.live && <a className="btn btn-ghost" href={p.live} target="_blank" rel="noreferrer">{p.liveLabel || 'Abrir app'} <Arrow /></a>}
                  {p.url && <a className="btn btn-ghost" href={p.url} target="_blank" rel="noreferrer">GitHub <Arrow /></a>}
                </div>
              </div>
              <ProjectMedia p={p} open={start => setViewer({ p, start })} />
            </div>
          </article>
        ))}
      </div>

      <div className="others">
        <div className="others-head">
          <h3>Outros <em>trabalhos</em></h3>
          <small>{String(others.length).padStart(2, '0')} projetos</small>
        </div>
        <div className="others-grid">
          {others.map(p => (
            <a className="other" key={p.id} href={p.live || p.url} target="_blank" rel="noreferrer" style={{ '--tone': p.tone }} data-cursor={p.live ? 'Abrir' : 'GitHub'}>
              <div className="other-media">
                <img {...img(p.image, p.widths)} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 23vw" loading="lazy" decoding="async" alt={`Tela do projeto ${p.name}`} />
              </div>
              <small>{p.kind} · {p.year}</small>
              <h4>{p.name} <Arrow /></h4>
              <p>{p.summary}</p>
            </a>
          ))}
        </div>
      </div>
      {viewer && <Lightbox project={viewer.p} start={viewer.start} onClose={() => setViewer(null)} />}
    </section>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-label dark"><span>03</span> Competências</div>
      <h2 className="big-title"><Split text="O que eu" /> <em>faço bem</em></h2>
      <div className="bento">
        <article className="bento-card bento-ai">
          <img {...img('cerebro', [600, 1100])} sizes="(max-width: 900px) 80vw, 40vw" loading="lazy" decoding="async" alt="Cérebro com circuitos luminosos representando IA" />
          <div>
            <small>Especialidade</small>
            <h3>IA generativa & engenharia de prompts</h3>
            <p>Uso avançado de IA para criar sites, sistemas, imagens e conteúdo — mais rápido, sem abrir mão da qualidade.</p>
          </div>
        </article>
        {skills.map((s, i) => (
          <article className="bento-card" key={s.title}>
            <small>0{i + 1}</small>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul className="chips dark">{s.tags.map(t => <li key={t}>{t}</li>)}</ul>
          </article>
        ))}
        <article className="bento-card bento-lang">
          <small>Idiomas</small>
          {languages.map(([name, level, value]) => (
            <div className="lang" key={name}>
              <span>{name}</span><span>{level}</span>
              <div className="meter"><i style={{ '--v': value }} /></div>
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education" id="formacao">
      <div className="section-label"><span>04</span> Formação & cursos</div>
      <h2 className="big-title"><Split text="Sempre" /> <em>aprendendo</em></h2>
      <ol className="timeline">
        <div className="timeline-line"><i /></div>
        {education.map(e => (
          <li key={e.title}>
            <span className="timeline-dot" />
            <small>{e.period}</small>
            <h3>{e.title}{e.done && <span className="done-badge">Concluído</span>}</h3>
            <p>{e.place}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { window.location.href = `mailto:${contact.email}`; }
  };
  return (
    <footer className="contact" id="contato">
      <div className="section-label dark"><span>05</span> Contato</div>
      <h2 className="contact-title">
        <span className="line"><Split text="Vamos" /></span>
        <span className="line"><em>construir</em> <Split text="algo?" /></span>
      </h2>
      <div className="contact-row">
        <p>Tem uma ideia, desafio ou vaga? Respondo rápido — pode chamar.</p>
        <div className="contact-actions">
          <Magnetic><a className="btn btn-dark btn-xl" href={`mailto:${contact.email}`}>{contact.email} <Arrow /></a></Magnetic>
          <button className="btn btn-outline-dark" type="button" onClick={copy}>{copied ? 'Copiado ✓' : 'Copiar e-mail'}</button>
          <Magnetic><a className="btn btn-outline-dark" href={contact.instagram} target="_blank" rel="noreferrer">Instagram <Arrow /></a></Magnetic>
        </div>
      </div>
      <div className="footer-bottom">
        <nav aria-label="Redes sociais">
          <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
          <a href={contact.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          <a href={contact.instagram} target="_blank" rel="noreferrer">Instagram <Arrow /></a>
        </nav>
        <span>Brasília — <Clock /></span>
        <button type="button" className="to-top" onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo(0, 0))}>Voltar ao topo ↑</button>
      </div>
      <div className="footer-name" aria-hidden="true">Markos Winycius</div>
    </footer>
  );
}

function useAnimations(root) {
  useLayoutEffect(() => {
    const tick = t => lenis?.raf(t * 1000);
    if (!reduceMotion) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // Barra de progresso e navegação que se esconde ao rolar para baixo.
      gsap.to('.nav-progress i', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
      const nav = document.querySelector('.nav');
      ScrollTrigger.create({
        start: 0, end: 'max',
        onUpdate: self => nav.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 160),
      });

      if (reduceMotion) {
        gsap.set('.preloader', { display: 'none' });
        return;
      }

      // Preloader → entrada do hero.
      const counter = { v: 0 };
      const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
      intro
        .to(counter, { v: 100, duration: 1.5, ease: 'power2.inOut', onUpdate: () => { document.querySelector('.preloader-count span').textContent = Math.round(counter.v); } })
        .to('.preloader-bar i', { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
        .to('.preloader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '+=.15')
        .from('.hero-title .char', { yPercent: 115, rotate: 8, duration: 1.3, stagger: 0.035 }, '-=.55')
        .from('.hero-photo', { clipPath: 'inset(100% 0 0 0 round 999px 999px 24px 24px)', duration: 1.4 }, '<.1')
        .from('.hero-photo img', { scale: 1.4, duration: 1.8 }, '<')
        .from('.hero-avatar', { scale: 0, rotate: -90, duration: 1.2, ease: 'back.out(1.7)' }, '<.5')
        .from('.hero-meta > *, .hero-lead, .hero-actions .magnetic, .hero-amp, .hero-scroll', { y: 30, opacity: 0, duration: 1, stagger: 0.07 }, '<.1')
        .set('.preloader', { display: 'none' });

      // Parallax do hero ao sair da tela.
      const heroOut = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-title', { yPercent: -30, ease: 'none', scrollTrigger: heroOut });
      gsap.to('.hero-photo', { yPercent: -18, ease: 'none', scrollTrigger: heroOut });
      gsap.to('.hero-avatar', { yPercent: -120, rotate: 30, ease: 'none', scrollTrigger: heroOut });

      // Marquee acompanha a velocidade da rolagem.
      const track = gsap.to('.marquee-track', { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
      lenis?.on('scroll', ({ velocity }) => {
        gsap.to(track, { timeScale: 1 + Math.min(Math.abs(velocity) / 6, 5), duration: 0.3, overwrite: true });
        gsap.to('.marquee', { skewX: gsap.utils.clamp(-8, 8, -velocity / 3), duration: 0.4, overwrite: 'auto' });
      });

      // Texto do "Sobre" acende palavra por palavra.
      gsap.fromTo('.about-statement .word', { opacity: 0.12 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '.about-statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
      });

      gsap.utils.toArray('.count').forEach(el => {
        const to = Number(el.dataset.to);
        const from = to > 100 ? to - 30 : 0;
        const o = { v: from };
        gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' }, onUpdate: () => { el.textContent = Math.round(o.v); } });
      });

      gsap.from('.stat, .job', { y: 60, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.about-grid', start: 'top 80%' } });

      // Títulos grandes de cada seção.
      gsap.utils.toArray('.big-title').forEach(t => {
        gsap.from(t.querySelectorAll('.char, em'), { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.03, ease: 'expo.out', scrollTrigger: { trigger: t, start: 'top 85%' } });
      });
      gsap.utils.toArray('.section-label').forEach(l => gsap.from(l, { x: -30, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: l, start: 'top 90%' } }));

      // Cartões de projeto empilhados: o anterior recua quando o próximo chega.
      const cards = gsap.utils.toArray('.project');
      cards.forEach(card => {
        gsap.from(card.querySelectorAll('.project-info > *'), { y: 40, opacity: 0, duration: 1, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 70%' } });
        gsap.fromTo(card.querySelectorAll('.browser-view img, .phone-view img'), { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 20%', scrub: true } });
      });
      // O empilhamento só existe no desktop, onde os cards são sticky.
      gsap.matchMedia().add('(min-width: 901px)', () => {
        cards.slice(0, -1).forEach((card, i) => {
          // Parte de brightness(1) explícito: a partir de "none" o GSAP interpola desde 0 e o card fica preto.
          gsap.fromTo(card.querySelector('.project-inner'), { scale: 1, filter: 'brightness(1)' }, {
            scale: 0.94, filter: 'brightness(.6)', ease: 'none',
            scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 14%', scrub: true },
          });
        });
      });

      gsap.from('.other', { y: 60, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.others-grid', start: 'top 85%' } });

      gsap.from('.bento-card', { y: 80, opacity: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.bento', start: 'top 80%' } });
      gsap.fromTo('.bento-ai img', { rotate: -12, scale: 0.85 }, { rotate: 6, scale: 1.05, ease: 'none', scrollTrigger: { trigger: '.bento-ai', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from('.meter i', { scaleX: 0, duration: 1.4, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.bento-lang', start: 'top 85%' } });

      gsap.fromTo('.timeline-line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true } });
      gsap.utils.toArray('.timeline li').forEach(li => {
        gsap.from(li, { x: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: li, start: 'top 82%' } });
      });

      gsap.from('.contact-title .char, .contact-title em', { yPercent: 110, duration: 1.2, stagger: 0.03, ease: 'expo.out', scrollTrigger: { trigger: '.contact-title', start: 'top 80%' } });
      gsap.from('.footer-name', { yPercent: 60, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.footer-bottom', start: 'top bottom', end: 'max', scrub: true } });
    }, root);

    // As fontes da web mudam a altura dos textos; recalcula os gatilhos depois que carregam.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => { ctx.revert(); gsap.ticker.remove(tick); lenis?.destroy(); lenis = undefined; };
  }, []);
}

function App() {
  const root = useRef();
  useAnimations(root);
  return (
    <div ref={root}>
      <Preloader />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Contact />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
