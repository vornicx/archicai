import { useState } from 'react'

type Lang = 'es' | 'en'
type View = 'presence' | 'control' | 'business'
const views = ['presence', 'control', 'business'] as const
const labels = {
  es: { presence: 'Webs', control: 'Software', business: 'Integraciones', preview: 'Vista conceptual', workspace: 'Espacio de trabajo', overview: 'Resumen', projects: 'Proyectos', activity: 'Actividad', website: 'Sitio web', ready: 'Diseño adaptable', operations: 'Operaciones', pipeline: 'Flujo de datos', input: 'Fuentes', process: 'Procesamiento', output: 'Destinos', example: 'Datos de ejemplo', tasks: 'Tareas', completed: 'Completadas', pending: 'Pendientes', heading: 'Tu negocio, online.', explore: 'Explorar', description: 'Una experiencia digital hecha a medida.', rows: ['Diseño de interfaz','Integración de datos','Revisión de calidad'] },
  en: { presence: 'Websites', control: 'Software', business: 'Integrations', preview: 'Concept preview', workspace: 'Workspace', overview: 'Overview', projects: 'Projects', activity: 'Activity', website: 'Website', ready: 'Responsive design', operations: 'Operations', pipeline: 'Data flow', input: 'Sources', process: 'Processing', output: 'Destinations', example: 'Sample data', tasks: 'Tasks', completed: 'Completed', pending: 'Pending', heading: 'Your business, online.', explore: 'Explore', description: 'A digital experience built around you.', rows: ['Interface design','Data integration','Quality review'] },
}
export default function ProductShowcase({lang, initialView = 'control', fixedView = false}: {lang: Lang; initialView?: View; fixedView?: boolean}) {
  const [view,setView] = useState<View>(initialView)
  const c = labels[lang]
  return (
    <div className={`ap-showcase${fixedView ? ' ap-showcase-fixed' : ''}`}>
      <div className="ap-showcase-toolbar">
        <span className="ap-preview-label"><i aria-hidden="true" />{c.preview}</span>
        {!fixedView && <div className="ap-switch" role="group" aria-label={lang === 'es' ? 'Ejemplos de servicios' : 'Service examples'}>
          {views.map(v => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>{c[v]}</button>)}
        </div>}
      </div>
      <div className="ap-window" aria-live="polite">
        <div className="ap-window-top"><span className="ap-window-dots" aria-hidden="true"><i/><i/><i/></span><span>Archic / {c[view]}</span><span className="ap-window-tag">{c.preview}</span></div>
        {view === 'control' && <div className="ap-app">
          <aside className="ap-sidebar"><strong><img src="/brand/archic-mark-dark.svg" width="20" height="20" alt="" /> Archic</strong><small>{c.workspace}</small><span className="ap-selected">{c.overview}</span><span>{c.projects}</span><span>{c.activity}</span></aside>
          <div className="ap-app-main"><div className="ap-app-heading"><div><small>{c.workspace} / {c.overview}</small><h3>{c.operations}</h3></div><span className="ap-demo">{c.example}</span></div>
            <div className="ap-kpis">{[[c.tasks,'12'],[c.completed,'08'],[c.pending,'04']].map(([label,num]) => <div key={label}><small>{label}</small><strong>{num}</strong></div>)}</div>
            <div className="ap-dashboard-bottom"><div className="ap-chart"><small>{c.activity}</small><svg viewBox="0 0 300 94" role="img" aria-label={c.example}><path d="M0 24H300M0 47H300M0 70H300" stroke="#e8edf5" fill="none"/><path d="M0 84L0 69L38 64L76 72L114 42L152 51L190 28L228 36L266 13L300 18V84Z" fill="#e1eaff"/><path d="M0 69L38 64L76 72L114 42L152 51L190 28L228 36L266 13L300 18" stroke="#265ccf" strokeWidth="2.5" strokeLinejoin="round" fill="none"/></svg></div><div className="ap-tasklist"><small>{c.projects}</small>{c.rows.map((row,i)=><div key={row}><i className={i===2?'ap-pending':''}/><span>{row}</span></div>)}</div></div>
          </div>
        </div>}
        {view === 'presence' && <div className="ap-web-preview"><div className="ap-web-content"><small>ARCHIC / {c.website}</small><h3>{c.heading}</h3><p>{c.description}</p><span className="ap-faux-button">{c.explore} ↗</span></div><div className="ap-web-art"><img src="/media/art/presence.svg" width={960} height={600} alt="" loading="lazy" decoding="async" /></div><span className="ap-web-note">{c.ready}</span></div>}
        {view === 'business' && <div className="ap-flow"><div><small>{c.workspace}</small><h3>{c.pipeline}</h3></div><div className="ap-flow-nodes">{[c.input,c.process,c.output].map((label,i)=><div className="ap-flow-node" key={label}><i aria-hidden="true">{['↳','⇄','↗'][i]}</i><strong>{label}</strong><span>{['API · ERP','Map · Validate','Apps · DB'][i]}</span></div>)}</div><span className="ap-demo">{c.preview}</span></div>}
      </div>
      {!fixedView && <div className="ap-showcase-foot"><span>ARCHIC STUDIO</span><a href={lang==='en'?'/en/'+view+'/':'/'+view+'/'}>{lang==='es'?'Ver servicio':'View service'} <span aria-hidden="true">↗</span></a></div>}
    </div>
  )
}
