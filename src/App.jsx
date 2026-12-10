import React, { useEffect, useRef, useState } from 'react'
import { company, tel, photos, ports, stats, services, corridors, steps, demoFiles, sectors, why, faq } from './data.js'

const wa = (text) => `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/* Contenu provisoire, hachuré en orange pour être repéré. Retirer <Ph> quand le vrai contenu est en place. */
const Ph = ({ children }) => <span className="ph">{children}</span>

/* Photo : fichier inclus dans public/images (WebP), avec repli sur l'URL Pexels si le fichier manque. */
function Photo({ k, w = 1600, className = '', eager = false }) {
  const p = photos[k]
  const [stage, setStage] = useState(0)
  if (!p || stage > 1) return null
  const cdn = `https://images.pexels.com/photos/${p.id}/pexels-photo-${p.id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`
  const src = stage === 0 ? `${import.meta.env.BASE_URL}images/${k}.webp` : cdn
  return <img className={`photo ${className}`} src={src} alt={p.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setStage((s) => s + 1)} />
}

/* ---------- Icônes ---------- */
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinejoin: 'round' }
const icons = {
  ship: <path d="M6 40h52l-6 12H12z M14 40V28h36v12 M24 28V18h16v10" {...stroke} />,
  doc: <path d="M16 8h24l10 10v38H16z M40 8v10h10 M23 30h20 M23 38h20 M23 46h12" {...stroke} />,
  plane: <path d="M8 36l20-4 12-20h6l-4 18 14-2 4-6h4l-2 10 2 10h-4l-4-6-14-2 4 18h-6L28 40 8 36z" {...stroke} />,
  truck: <g {...stroke}><path d="M6 18h32v26H6z M38 28h12l8 8v8H38z" /><circle cx="16" cy="48" r="5" /><circle cx="48" cy="48" r="5" /></g>,
  store: <path d="M6 26L32 10l26 16v30H6z M16 56V36h32v20 M16 44h32" {...stroke} />,
  key: <g {...stroke}><circle cx="22" cy="32" r="10" /><path d="M32 32h24 M48 32v8 M54 32v6" /></g>,
}
const sIcons = {
  leaf: <path d="M20 34V14 M20 14c-6 0-10-4-10-10 6 0 10 4 10 10zm0 6c6 0 10-4 10-10-6 0-10 4-10 10z" />,
  build: <path d="M6 34h28 M10 34V16l10-8 10 8v18 M16 34v-9h8v9" />,
  bolt: <path d="M22 4L10 22h10l-2 14 12-18H20z" />,
  basket: <path d="M6 12h28l-3 18H9z M14 12V8h12v4" />,
  cross: <g><path d="M20 6v28 M6 20h28" /><rect x="6" y="6" width="28" height="28" rx="4" /></g>,
  car: <g><circle cx="13" cy="28" r="4" /><circle cx="29" cy="28" r="4" /><path d="M5 28V14h20v14 M25 18h6l4 6v4" /></g>,
}
const Check = () => <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l5 5 11-11" /></svg>
const WaIcon = () => <svg viewBox="0 0 32 32" fill="#fff" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.2 1.4 3.4 2.4 3.6 5.7 5c2.1.9 3 1 4 .8.7-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.4z" /></svg>


/* Logo Logispointe redessiné en vectoriel d'après la fiche (globe bleu, navire, avion, conteneurs, flèche verte). */
function Mark({ id, className = 'mark' }) {
  return (
    <svg className={className} viewBox="0 0 220 150" aria-hidden="true">
      <defs><clipPath id={id}><ellipse cx="104" cy="66" rx="60" ry="56" /></clipPath></defs>
      <ellipse cx="104" cy="66" rx="60" ry="56" fill="#2b6cb5" />
      <g clipPath={`url(#${id})`}>
        <g fill="#fff">
          <path d="M98 34 l30 -5 l18 -9 c6 -3 12 -3 12 -1 c0 2 -4 5 -10 8 l-16 8 l-8 12 l-6 1 l3 -10 l-14 4 l-5 5 h-5 l2 -6 l-4 -3 z" />
          <path d="M58 52 c16 -2 40 6 60 22 l-6 5 c-18 -12 -36 -18 -54 -20 z" />
          <path d="M62 44 c14 -2 28 4 40 12 l-3 4 c-12 -7 -24 -11 -37 -11 z" />
          <path d="M56 64 c18 2 36 8 52 18 l-4 4 c-16 -8 -32 -13 -48 -15 z" opacity=".85" />
          <path d="M70 40 l4 -10 l6 14 z M82 40 l4 -9 l6 14 z" />
          <rect x="112" y="48" width="12" height="24" rx="1" /><rect x="126" y="54" width="10" height="18" rx="1" /><rect x="138" y="58" width="14" height="14" rx="1" />
          <path d="M108 74 h52 l-6 8 h-42 z" />
        </g>
        <g fill="none" stroke="#fff" strokeWidth="4">
          <path d="M60 128 C100 124 140 110 168 84" /><path d="M70 138 C110 134 148 120 174 96" /><path d="M84 148 C120 144 156 130 180 108" />
        </g>
      </g>
      <path d="M8 74 C26 98 108 104 166 62 L158 50 L212 22 L198 80 L184 70 C118 130 16 122 8 74 Z" fill="#8cc63f" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" paintOrder="stroke" />
    </svg>
  )
}
const Logo = ({ id }) => <a className="logo" href="#top" aria-label="Logispointe, accueil"><Mark id={id} /><span>{company.name}<small>{company.activity}</small></span></a>

/* ---------- Sections ---------- */
function Header() {
  const [open, setOpen] = useState(false)
  const links = [['#services', 'Services'], ['#parcours', 'Dédouanement'], ['#suivi', 'Suivi'], ['#secteurs', 'Secteurs'], ['#faq', 'FAQ'], ['#contact', 'Contact']]
  return (
    <header id="hdr">
      <nav className={`nav${open ? ' open' : ''}`}>
        <Logo id="lg-h" />
        <ul>{links.map(([h, t]) => <li key={h}><a href={h} onClick={() => setOpen(false)}>{t}</a></li>)}</ul>
        <a className="btn b-or" href="#devis">Demander un devis</a>
        <button id="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
        </button>
      </nav>
    </header>
  )
}

function LiveCard() {
  const d = demoFiles['LGP-26-0412']
  const [at, setAt] = useState(2)
  useEffect(() => {
    if (reduced()) { setAt(d.at); return }
    const t = setInterval(() => setAt((a) => (a >= steps.length ? 1 : a + 1)), 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <aside className="live" aria-label="Exemple de suivi de dossier">
      <div className="live-top"><span className="dot" />Suivi en direct <em>exemple</em></div>
      <b>LGP-26-0412</b>
      <span className="live-sub">{d.goods} · {d.from} → Abidjan</span>
      <div className="live-bar">{steps.map((s, i) => <i key={s[0]} className={i < at ? 'on' : ''} />)}</div>
      <span className="live-st" key={at}>{steps[at - 1][0]}</span>
    </aside>
  )
}

function Hero({ onTrack }) {
  const [q, setQ] = useState('')
  const title = "Vos marchandises dédouanées et livrées, du port d'Abidjan à votre porte"
  return (
    <section className="hero" id="top">
      <div className="visual"><Photo k="hero" w={2200} className="hero-photo" eager /></div>
      <LiveCard />
      <a className="cue" href="#services" aria-label="Défiler vers les services"><span /></a>
      <div className="txt">
        <h1>{title.split(' ').map((w, i) => <React.Fragment key={i}><span className="w"><span style={{ animationDelay: `${0.15 + i * 0.06}s` }}>{w}</span></span>{' '}</React.Fragment>)}</h1>
        <p>Transit, dédouanement, fret maritime et aérien, transport vers l'hinterland : <Ph>un seul interlocuteur suit votre dossier de bout en bout.</Ph></p>
      </div>
      <div className="tr2"><div className="txt tr-in">
        <form className="track" autoComplete="off" onSubmit={(e) => { e.preventDefault(); onTrack(q || 'LGP-26-0412') }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Numéro de dossier, de conteneur ou de connaissement" placeholder="N° de dossier, conteneur ou BL" />
          <button className="btn b-or" type="submit">Suivre</button>
        </form>
        <div className="cta2"><a className="btn b-ghost" href="#devis">Obtenir un devis en 24 h</a></div>
      </div></div>
    </section>
  )
}

function Stat({ to, prefix = '', suffix = '', label }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now(), D = reduced() ? 0 : 1600
      const f = (t) => { const p = D ? Math.min(1, (t - t0) / D) : 1; setV(Math.round(to * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(f) }
      requestAnimationFrame(f)
    }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [to])
  return <div className="stat rv" ref={ref}><b className="ph">{prefix}{v.toLocaleString('fr-FR')}{suffix}</b><span>{label}</span></div>
}

function Services() {
  const rail = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const update = () => { const r = rail.current; if (r) setEdge({ start: r.scrollLeft < 8, end: r.scrollLeft + r.clientWidth > r.scrollWidth - 8 }) }
  const go = (dir) => { const r = rail.current; const card = r.querySelector('.box'); r.scrollBy({ left: dir * (card.offsetWidth + 22), behavior: reduced() ? 'auto' : 'smooth' }) }
  useEffect(() => { update(); addEventListener('resize', update); return () => removeEventListener('resize', update) }, [])
  return (
    <section className="hs" id="services"><div className="stick">
      <div className="head">
        <div><h2>Nos services, un conteneur à la fois</h2><p className="lead">De l'enlèvement chez votre fournisseur jusqu'à la livraison à votre entrepôt : six métiers, un seul interlocuteur.</p></div>
        <div className="ctrl">
          <button className="arr" aria-label="Service précédent" disabled={edge.start} onClick={() => go(-1)}>‹</button>
          <button className="arr" aria-label="Service suivant" disabled={edge.end} onClick={() => go(1)}>›</button>
          <a className="btn b-or" href="#devis">Demander un devis</a>
        </div>
      </div>
      <div className="rail" id="rail" ref={rail} onScroll={update} tabIndex={0} aria-label="Liste des services, défilement horizontal"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}>
        {services.map((s) => (
          <article className="box" style={{ '--c': s.color }} key={s.code}>
            <div className="pic"><Photo k={s.photo} w={900} /></div>
            <div className="strip"><svg viewBox="0 0 64 64" aria-hidden="true">{icons[s.icon]}</svg><span>{s.code}</span><span>{s.iso}</span></div>
            <div className="body">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      <div className="bar"><i id="hbar" /></div>
    </div></section>
  )
}

const geo = { Abidjan: [-4.0, 5.3], 'San-Pédro': [-6.6, 4.75], Ouagadougou: [-1.5, 12.4], Bamako: [-8.0, 12.6], Niamey: [2.1, 13.5] }
const xy = ([lon, lat]) => [((lon + 9.5) / 13) * 400 + 20, ((15 - lat) / 11.5) * 290 + 20]

function CorridorMap() {
  const [ax, ay] = xy(geo.Abidjan)
  const routes = ['Ouagadougou', 'Bamako', 'Niamey'].map((c) => {
    const [x, y] = xy(geo[c])
    const mx = (ax + x) / 2 + (x > ax ? 30 : -30), my = (ay + y) / 2
    return { c, x, y, d: `M${ax} ${ay} Q${mx} ${my} ${x} ${y}` }
  })
  const [sx, sy] = xy(geo['San-Pédro'])
  return (
    <svg className="map" viewBox="0 0 440 340" role="img" aria-label="Corridors routiers depuis Abidjan vers Ouagadougou, Bamako et Niamey">
      <path className="coast" d="M0 300 C60 296 90 292 130 296 S200 292 240 290 S320 280 360 286 S420 300 440 296 L440 340 L0 340Z" />
      {routes.map((r) => <path key={r.c} className="route" d={r.d} pathLength="1" />)}
      <path className="route sea" d={`M${ax} ${ay} Q${(ax + sx) / 2} ${ay + 26} ${sx} ${sy}`} pathLength="1" />
      {routes.map((r) => <g key={r.c} className="city"><circle cx={r.x} cy={r.y} r="6" /><text x={r.x} y={r.y - 14} textAnchor="middle">{r.c}</text></g>)}
      <g className="city small"><circle cx={sx} cy={sy} r="4" /><text x={sx - 8} y={sy + 22} textAnchor="middle">San-Pédro</text></g>
      <g className="hub"><circle className="ping" cx={ax} cy={ay} r="10" /><circle cx={ax} cy={ay} r="8" /><text x={ax + 14} y={ay + 22}>Abidjan</text></g>
    </svg>
  )
}

function Network() {
  return (
    <section className="net" id="reseau">
      <div className="net-bg" id="netbg"><Photo k="reseau" w={2000} /></div>
      <div className="net-in wrap">
        <div>
          <h2 className="rv">Abidjan, porte d'entrée de l'Afrique de l'Ouest</h2>
          <p className="lead rv">Depuis l'un des principaux ports à conteneurs d'Afrique de l'Ouest, nous acheminons vos marchandises en transit vers les pays de l'hinterland.</p>
          <ul className="corr">
            {corridors.map((c, i) => <li className={`rv d${i + 1}`} key={c.to}><b>Abidjan → {c.to}</b><span>{c.country} · {c.km}</span></li>)}
          </ul>
        </div>
        <div className="map-wrap rv d1" id="mapwrap"><CorridorMap /></div>
      </div>
    </section>
  )
}

function Route() {
  return (
    <section className="band" id="parcours"><div className="wrap route">
      <div className="side rv">
        <div className="side-pic reveal-img"><Photo k="parcours" w={1000} /></div>
        <h2>Votre dossier, étape par étape</h2>
        <p className="lead">Le dédouanement au port d'Abidjan suit sept étapes. Nous vous prévenons par WhatsApp à chacune d'elles, avec le nom du déclarant qui suit votre dossier.</p>
        <p className="lead" style={{ fontSize: 14 }}>Délais indicatifs <Ph>à confirmer par Logispointe</Ph>.</p>
        <a className="btn b-or" href="#suivi">Suivre un dossier</a>
      </div>
      <ol className="steps" id="steps">
        <span className="fill" id="sfill" />
        {steps.map((s, i) => <li data-n={i + 1} key={s[0]}><span className="t">{s[1]}</span><h3>{s[0]}</h3><p>{s[2]}</p></li>)}
      </ol>
    </div></section>
  )
}

function Tracking({ query, setQuery }) {
  const [input, setInput] = useState(query)
  useEffect(() => setInput(query), [query])
  const k = query.trim().toUpperCase(), d = demoFiles[k]
  return (
    <div className="card rv">
      <h3>Où en est mon dossier ?</h3>
      <p className="sm">Démonstration : essayez <b>LGP-26-0412</b> (en cours) ou <b>LGP-26-0388</b> (livré).</p>
      <form className="trk" onSubmit={(e) => { e.preventDefault(); setQuery(input) }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} aria-label="Numéro de dossier" />
        <button className="btn b-or" type="submit">Suivre</button>
      </form>
      <div className="err">{!k ? 'Saisissez un numéro de dossier.' : !d ? 'Aucun dossier trouvé pour ce numéro dans la démonstration.' : ''}</div>
      {d && <>
        <div className="meta"><span><b>Dossier</b> {k}</span><span><b>Conteneur</b> {d.ctn}</span><span><b>Origine</b> {d.from}</span><span><b>Marchandise</b> {d.goods}</span></div>
        <ul className="tl">
          {steps.map((s, i) => {
            const c = d.at === 7 || i < d.at - 1 ? 'ok' : i === d.at - 1 ? 'now' : 'todo'
            return <li className={c} key={s[0]}><i /><span>{s[0]}</span><time>{d.dates[i] || 'à venir'}</time></li>
          })}
        </ul>
        <p className="sm" style={{ margin: '12px 0 0' }}>Déclarant : <Ph>K. Traoré</Ph> · <a href={wa()}>le joindre sur WhatsApp</a></p>
      </>}
    </div>
  )
}

function Quote() {
  const [err, setErr] = useState(''), [ok, setOk] = useState(null), [bad, setBad] = useState([])
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const miss = ['from', 'to', 'goods', 'name', 'tel'].filter((n) => !String(f[n] || '').trim())
    setBad(miss)
    if (miss.length) { setErr('Merci de remplir les champs encadrés en orange.'); setOk(null); return }
    setErr('')
    const txt = `Demande de devis Logispointe\nMode : ${f.mode}\nDe : ${f.from}\nVers : ${f.to}\nMarchandise : ${f.goods} (${f.vol})\nContact : ${f.name}, ${f.tel}\n${f.msg || ''}`
    // À brancher au déploiement : envoi vers un formulaire (Formspree, Netlify Forms) ou une API.
    setOk({ name: f.name, txt })
  }
  const cls = (n) => (bad.includes(n) ? 'bad' : '')
  return (
    <div className="card rv d1" id="devis">
      <h3>Demande de devis</h3>
      <p className="sm">Réponse sous 24 h ouvrées <Ph>(délai à confirmer)</Ph>.</p>
      <form className="f2" noValidate onSubmit={submit}>
        <div className="full"><label>Mode de transport</label><div className="seg">
          {['Maritime', 'Aérien', 'Routier', 'Douane'].map((m, i) => <label key={m}><input type="radio" name="mode" value={m} defaultChecked={!i} /><span>{m}</span></label>)}
        </div></div>
        <div><label htmlFor="q-from">Origine</label><input id="q-from" name="from" className={cls('from')} placeholder="Ex. Shanghai, Chine" /></div>
        <div><label htmlFor="q-to">Destination</label><input id="q-to" name="to" className={cls('to')} placeholder="Ex. Abidjan, Yopougon" /></div>
        <div><label htmlFor="q-good">Marchandise</label><input id="q-good" name="goods" className={cls('goods')} placeholder="Ex. pièces auto" /></div>
        <div><label htmlFor="q-vol">Volume</label><select id="q-vol" name="vol"><option>1 × 20 pieds</option><option>1 × 40 pieds</option><option>Groupage (LCL)</option><option>Colis aérien</option><option>Autre</option></select></div>
        <div><label htmlFor="q-name">Nom et société</label><input id="q-name" name="name" className={cls('name')} /></div>
        <div><label htmlFor="q-tel">Téléphone ou WhatsApp</label><input id="q-tel" name="tel" type="tel" className={cls('tel')} placeholder="+225 07 00 00 00 00" /></div>
        <div className="full"><label htmlFor="q-msg">Précisions (facultatif)</label><textarea id="q-msg" name="msg" placeholder="Incoterm, date souhaitée, régime douanier…" /></div>
        <div className="full">
          <button className="btn b-or" type="submit">Envoyer la demande</button>
          <div className="err">{err}</div>
          {ok && <div className="msg show"><b>Merci {ok.name}.</b> Votre demande est bien prise en compte. Pour aller plus vite : <a href={wa(ok.txt)}>l'envoyer aussi sur WhatsApp</a>.</div>}
        </div>
      </form>
    </div>
  )
}

function Sectors() {
  return (
    <section className="band" id="secteurs"><div className="wrap">
      <h2 className="rv">Les filières que nous connaissons de l'intérieur</h2>
      <p className="lead rv">Chaque filière a ses documents, ses contrôles et ses saisons. <Ph>Liste à ajuster selon les clients réels de Logispointe.</Ph></p>
      <div className="sect">
        {sectors.map((s) => (
          <div className={`rv${s.photo ? ' has-pic' : ''}`} key={s.title}>
            {s.photo && <Photo k={s.photo} w={900} />}
            <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round">{sIcons[s.icon]}</svg>
            <h3>{s.title}</h3><p>{s.text}</p>
          </div>
        ))}
      </div>
    </div></section>
  )
}

function Why() {
  return (
    <section className="band" style={{ paddingTop: 0 }}><div className="wrap why">
      <div className="rv"><h2>Pourquoi confier vos dossiers à Logispointe</h2>
        <ul>{why.map((w) => <li key={w[0]}><Check /><div><b>{w[0]}</b><span>{w[1]}</span></div></li>)}</ul></div>
      <div className="quote rv d1">
        <div className="q-pic reveal-img"><Photo k="entrepot" w={1200} /></div>
        <div className="q-in">
          <div className="disp">Des frais annoncés avant, pas découverts après.</div>
          <p>Nos honoraires sont fixés en FCFA dans le devis. Les débours (droits et taxes, frais de port, manutention) sont refacturés au réel, justificatifs à l'appui. Les droits définitifs dépendent de la liquidation par la Douane ivoirienne.</p>
          <p className="ph" style={{ display: 'inline-block', padding: '2px 6px', color: '#fff' }}>Espace réservé aux avis clients réels (à fournir)</p>
        </div>
      </div>
    </div></section>
  )
}

function Faq() {
  return (
    <section className="band ops" id="faq"><div className="wrap faqg">
      <div className="rv"><h2>Questions fréquentes</h2><p className="lead">Les réponses aux questions que nos clients posent avant leur premier dossier.</p></div>
      <div className="rv d1">{faq.map((f, i) => <details key={f[0]} open={i === 0}><summary>{f[0]}</summary><p>{f[1]}</p></details>)}</div>
    </div></section>
  )
}

function Contact() {
  const rows = [
    ['Siège social', company.address],
    ['Téléphone', <>{company.phones.map((n, i) => <React.Fragment key={n}>{i > 0 && ' / '}<a href={`tel:${tel(n)}`}>{n}</a></React.Fragment>)}</>],
    ['WhatsApp', <a href={wa()}>{company.phones[0]}</a>, true],
    ['E-mail', company.email, true],
    ['Horaires', company.hours, true],
    ['Agrément', company.licence, true],
  ]
  return (
    <section className="band contact" id="contact"><div className="c-bg"><Photo k="conseil" w={1600} /></div><div className="wrap grid2">
      <div className="rv"><h2>Un conteneur à sortir ? Parlons-en.</h2><p style={{ fontSize: 18, maxWidth: '40ch' }}>Un déclarant vous répond en français ou en anglais, du lundi au samedi.</p>
        <div className="cta2"><a className="btn b-white" href="#devis">Demander un devis</a><a className="btn b-ghost" href={wa()}>Écrire sur WhatsApp</a></div></div>
      <div className="ci rv d1">{rows.map(([l, v, ph]) => <div key={l}><b>{l}</b>{ph ? <Ph>{v}</Ph> : <span>{v}</span>}</div>)}</div>
    </div></section>
  )
}

function Footer() {
  return (
    <footer className="band">
      <div className="wrap row">
        <Logo id="lg-f" />
        <span>Une entreprise du groupe {company.group} · © {new Date().getFullYear()} Logispointe · Mentions légales<br />Siège social : Koumassi, Bd du Gabon · RCCM : {company.rccm} · NCC : {company.ncc}<br />Tél. : {company.phones.map((n, i) => <React.Fragment key={n}>{i > 0 && ' / '}<a href={`tel:${tel(n)}`}>{n}</a></React.Fragment>)}</span>
        <span>Site conçu par {company.designer}</span>
      </div>
      <p className="wrap credits">Photos : {Object.values(photos).map((p, i, a) => <React.Fragment key={p.id}><a href={p.page} target="_blank" rel="noreferrer">{p.author}</a>{i < a.length - 1 ? ', ' : ''}</React.Fragment>)} sur Pexels.</p>
    </footer>
  )
}

/* ---------- Application ---------- */
export default function App() {
  const [trackQuery, setTrackQuery] = useState('LGP-26-0412')

  // Révélations au défilement
  useEffect(() => {
    document.documentElement.classList.add('js')
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.15 })
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Effets liés au défilement : barre de progression, en-tête, scène, services horizontaux, parallaxe, parcours
  useEffect(() => {
    const $ = (id) => document.getElementById(id)
    const hs = $('services'), rail = $('rail'), prog = $('prog'), hdr = $('hdr')
    const travel = () => Math.max(0, rail.scrollWidth + parseFloat(getComputedStyle(rail).paddingLeft) - innerWidth)
    const pinned = () => innerWidth > 900 && innerHeight >= 760 && !reduced()
    const sizeHS = () => {
      const on = pinned(); hs.classList.toggle('pinned', on)
      hs.style.height = on ? `${innerHeight + travel()}px` : ''
    }
    let tick = false
    const run = () => {
      tick = false
      const y = scrollY, H = document.documentElement.scrollHeight - innerHeight, rm = reduced()
      prog.style.transform = `scaleX(${H > 0 ? y / H : 0})`
      hdr.classList.toggle('solid', y > 40)
      if (!rm) {
        const p = Math.min(1, y / 700)
        const hp = document.querySelector('.hero-photo'); if (hp) hp.style.transform = `translateY(${y * 0.3}px) scale(${1.06 + p * 0.08})`
        const mw = $('mapwrap'); if (mw) { const r = mw.getBoundingClientRect(); const mp = Math.min(1, Math.max(0, (innerHeight * 0.9 - r.top) / (r.height * 0.9))); mw.style.setProperty('--p', mp.toFixed(3)) }
        const nb = $('netbg'); if (nb) { const r = nb.parentElement.getBoundingClientRect(); nb.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -0.18}px)` }
      }
      if (hs.classList.contains('pinned')) {
        const r = hs.getBoundingClientRect(), len = hs.offsetHeight - innerHeight, pr = len > 0 ? Math.min(1, Math.max(0, -r.top / len)) : 0
        rail.style.transform = `translateX(${-pr * travel()}px)`
        $('hbar').style.width = `${pr * 100}%`
      } else {
        rail.style.transform = ''
        const m = rail.scrollWidth - rail.clientWidth
        $('hbar').style.width = `${m > 0 ? (rail.scrollLeft / m) * 100 : 100}%`
      }
      const ol = $('steps'), rr = ol.getBoundingClientRect(), mid = innerHeight * 0.6
      $('sfill').style.height = `${Math.min(rr.height - 16, Math.max(0, mid - rr.top))}px`
      ol.querySelectorAll('li').forEach((li) => li.classList.toggle('on', li.getBoundingClientRect().top < mid))
    }
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(run) } }
    const onResize = () => { sizeHS(); run() }
    sizeHS(); run()
    addEventListener('scroll', onScroll, { passive: true })
    rail.addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onResize)
    return () => { removeEventListener('scroll', onScroll); rail.removeEventListener('scroll', onScroll); removeEventListener('resize', onResize) }
  }, [])

  const track = (q) => { setTrackQuery(q); document.getElementById('suivi').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }) }

  return (
    <>
      <div id="prog" />
      <div className="notice"><b>Aperçu provisoire</b> Textes, chiffres et coordonnées marqués <span className="ph">&nbsp;ainsi&nbsp;</span> sont à remplacer par les contenus réels de Logispointe.</div>
      <Header />
      <main>
        <Hero onTrack={track} />
        <div className="ticker" aria-hidden="true"><div>{[...ports, ...ports].map((p, i) => <span key={i}>{p}</span>)}</div></div>
        <section className="band"><div className="wrap stats">
          <div className="intro rv"><h2 style={{ fontSize: 'clamp(28px,3vw,38px)' }}>Un transitaire ivoirien, un réseau ouvert sur le monde</h2></div>
          {stats.map((s) => <Stat key={s.label} {...s} />)}
        </div></section>
        <Services />
        <Network />
        <Route />
        <section className="band ops" id="suivi"><div className="wrap">
          <h2 className="rv">Suivi et devis, sans passer par le standard</h2>
          <div className="grid2"><Tracking query={trackQuery} setQuery={setTrackQuery} /><Quote /></div>
        </div></section>
        <Sectors />
        <Why />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <a className="wa" href={wa()} aria-label="Écrire sur WhatsApp"><WaIcon /></a>
    </>
  )
}
