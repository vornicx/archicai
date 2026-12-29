import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useLang } from '../i18n/LanguageContext'
import { estimateFit } from '../local-ai/modelFit'
import { qwenExamples, tools } from '../local-ai/community'
import BenchmarkProtocol from '../local-ai/BenchmarkProtocol'
import '../styles/archic-local-community.css'

const PROJECT_REPO = 'https://github.com/vornicx/archicai'
const SOURCE = 'https://ollama.com/library/qwen2.5/tags'
const bilingual = <T,>(es:T,en:T,lang:string):T => lang === 'es' ? es : en
const format = (n:number,lang:string) => n.toLocaleString(lang === 'es' ? 'es-ES':'en-US',{maximumFractionDigits:1,minimumFractionDigits:1})

function download(name:string,data:unknown) {
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  const a=document.createElement('a'); a.href=url; a.download=name; a.click()
  window.setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function Copy({text,lang}:{text:string;lang:string}) {
  const [copied,setCopied]=useState(false)
  return <button className="alc-copy" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(text);setCopied(true);window.setTimeout(()=>setCopied(false),1600)}catch{setCopied(false)}}}>{copied?bilingual('Copiado','Copied',lang):bilingual('Copiar','Copy',lang)} <span aria-hidden="true">↗︎</span></button>
}

function Planner({lang}:{lang:string}) {
  const [available,setAvailable]=useState(12),[parameters,setParameters]=useState(7),[bits,setBits]=useState(4),[overhead,setOverhead]=useState(2)
  const fit=estimateFit({parametersB:parameters,bits,availableGiB:available,overheadGiB:overhead})
  const status=fit.status==='room'?bilingual('Hay margen','Room available',lang):fit.status==='tight'?bilingual('Margen ajustado','Tight fit',lang):bilingual('No cabe en el presupuesto','Exceeds budget',lang)
  const chartMax=Math.max(available,fit.estimateGiB)
  const sourceLink=<a href="https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize">{bilingual('Cómo funciona la cuantización ↗︎','How quantization works ↗︎',lang)}</a>
  return <section id="planner" className="alc-section alc-container">
    <div className="alc-section-title"><div><span className="alc-index">01 / LOCAL TOOLS</span><h2>{bilingual('¿Qué modelo cabe en tu equipo?','Which model fits your machine?',lang)}</h2></div><p>{bilingual('Estima memoria antes de descargar un modelo. Sin detectar tu equipo, sin enviar datos.','Estimate memory before downloading a model. No device scanning, no data sent.',lang)}</p></div>
    <div className="alc-planner">
      <div className="alc-planner-controls">
        <label>{bilingual('Memoria disponible para el modelo','Memory available for the model',lang)} <output>{available} GiB</output><input type="range" min="2" max="96" step="1" value={available} onChange={e=>setAvailable(+e.currentTarget.value)}/></label>
        <div className="alc-choices" role="group" aria-label={bilingual('Parámetros','Parameters',lang)}><span>{bilingual('Parámetros (miles de millones)','Parameters (billions)',lang)}</span><div>{[1,3,7,14,32,70].map(n=><button type="button" key={n} aria-pressed={parameters===n} onClick={()=>setParameters(n)}>{n}B</button>)}</div></div>
        <div className="alc-choices" role="group" aria-label={bilingual('Bits por peso','Bits per weight',lang)}><span>{bilingual('Precisión aproximada','Approximate precision',lang)}</span><div>{[4,5,8,16].map(n=><button type="button" key={n} aria-pressed={bits===n} onClick={()=>setBits(n)}>{n===16?'FP16':n+' bit'}</button>)}</div></div>
        <label>{bilingual('Reserva de ejecución y contexto (ajustable)','Runtime and context reserve (adjustable)',lang)} <output>{overhead} GiB</output><input type="range" min="1" max="16" step="1" value={overhead} onChange={e=>setOverhead(+e.currentTarget.value)}/></label>
      </div>
      <div className="alc-planner-result" aria-live="polite">
        <span className="alc-result-kicker">{bilingual('PRESUPUESTO ESTIMADO','ESTIMATED BUDGET',lang)}</span>
        <div className="alc-big-result">{format(fit.estimateGiB,lang)}<span> GiB</span></div>
        <span className={'alc-status '+fit.status}>{status}</span>
        <div className="alc-meter" aria-hidden="true"><div className="alc-meter-weights" style={{width:Math.min(100,(fit.weightsGiB+fit.weightAllowanceGiB)/chartMax*100)+'%'}}/><div className="alc-meter-runtime" style={{width:Math.min(100,overhead/chartMax*100)+'%'}}/><div className="alc-meter-limit" style={{left:Math.min(100,available/chartMax*100)+'%'}}/></div>
        <dl><div><dt>{bilingual('Pesos teóricos','Theoretical weights',lang)}</dt><dd>{format(fit.weightsGiB,lang)} GiB</dd></div><div><dt>{bilingual('Margen de formato (15%)','Format allowance (15%)',lang)}</dt><dd>{format(fit.weightAllowanceGiB,lang)} GiB</dd></div><div><dt>{bilingual('Reserva de ejecución','Runtime reserve',lang)}</dt><dd>{overhead} GiB</dd></div><div><dt>{bilingual('Disponible restante','Estimated headroom',lang)}</dt><dd>{format(fit.headroomGiB,lang)} GiB</dd></div></dl>
        <button className="alc-secondary alc-export" type="button" onClick={()=>download('archic-model-estimate.json',{schema:'archic.local-ai.memory-estimate.v1',parametersB:parameters,bits,availableGiB:available,overheadGiB:overhead,...fit,estimateOnly:true})}>{bilingual('Guardar estimación','Save estimate',lang)} ↓</button>
      </div>
    </div>
    <details className="alc-method"><summary>{bilingual('Cómo se calcula · límites','Calculation · limitations',lang)}</summary><p>{bilingual('Pesos = parámetros × bits ÷ 8 (convertido a GiB), más 15% de margen ilustrativo y una reserva que tú ajustas. Es una estimación para inferencia de modelos densos, no para entrenamiento. Los formatos reales, arquitecturas MoE, caché KV y longitudes de contexto pueden cambiar el resultado. Usa RAM libre si ejecutas en CPU o memoria unificada; VRAM libre si cargas todo el modelo en GPU. No predice velocidad ni garantiza compatibilidad.','Weights = parameters × bits ÷ 8 (converted to GiB), plus an illustrative 15% allowance and your adjustable runtime reserve. This estimates dense-model inference, not training. Actual formats, MoE architectures, KV cache and context lengths can change results. Use free RAM for CPU/unified memory or free VRAM for full GPU offload. It does not predict speed or guarantee compatibility.',lang)} {sourceLink}</p></details>
    <div className="alc-model-examples"><div className="alc-example-head"><h3>{bilingual('Tamaños reales de referencia','Real reference file sizes',lang)}</h3><a href={SOURCE}>{bilingual('Ollama · fuente oficial ↗︎','Ollama · official source ↗︎',lang)}</a></div><p className="alc-note">{bilingual('Ejemplos Qwen2.5 (no una clasificación de calidad). Archivo en disco, no memoria en ejecución. Consultado 29-12-2026.','Qwen2.5 examples (not a quality ranking). Disk file size, not runtime memory. Checked 2026-12-29.',lang)}</p>
    <div className="alc-example-list">{qwenExamples.map(x=><a href={'https://ollama.com/library/qwen2.5:'+x.tag} key={x.tag}><span>Qwen2.5 <b>{x.tag}</b></span><i aria-hidden="true" style={{width:Math.max(6,x.gb/20*100)+'%'}}/><span>{x.gb<1?Math.round(x.gb*1000)+' MB':format(x.gb,lang)+' GB'}</span><span aria-hidden="true">↗︎</span></a>)}</div></div>
  </section>
}

function Directory({lang}:{lang:string}) {
  const [tab,setTab]=useState('all')
  const labels=[['all','Todos','All'],['run','Ejecutar','Run'],['models','Modelos','Models'],['build','Construir','Build'],['evaluate','Evaluar','Evaluate']]
  return <section className="alc-section alc-container" id="selected-work">
    <div className="alc-section-title"><div><span className="alc-index">02 / OPEN DIRECTORY</span><h2>{bilingual('Piezas para construir.','Tools to build with.',lang)}</h2></div><p>{bilingual('Nuestros proyectos y herramientas del ecosistema. Enlaces a sus fuentes oficiales.','Our projects and ecosystem tools. Links to official sources.',lang)}</p></div>
    <div className="alc-directory-filter" role="group" aria-label={bilingual('Filtrar recursos','Filter resources',lang)}>{labels.map(([k,es,en])=><button type="button" key={k} aria-pressed={tab===k} onClick={()=>setTab(k)}>{bilingual(es,en,lang)}</button>)}</div>
    <div className="alc-directory" aria-live="polite">{tools.filter(t=>tab==='all'||t.category===tab).map(t=><a href={t.url} key={t.name}><span className="alc-project-name">{t.name}<small>{t.source==='ARCHIC'?'ARCHIC / PROJECT':'ECOSYSTEM'}</small></span><span>{t.desc[lang==='es'?0:1]}</span><span className="alc-tool-label">{t.label}</span><span className="alc-tool-arrow" aria-hidden="true">↗︎</span></a>)}</div>
  </section>
}

function BenchReport({lang}:{lang:string}) {
  const es=lang==='es'
  const [hardware,setHardware]=useState(''),[model,setModel]=useState(''),[runtime,setRuntime]=useState(''),[quant,setQuant]=useState(''),[speed,setSpeed]=useState('')
  const valid=hardware.trim()&&model.trim()&&runtime.trim()&&quant.trim()&&speed.trim()&&Number.isFinite(Number(speed))&&Number(speed)>0
  return <section id="community" className="alc-section alc-container">
    <div className="alc-section-title"><div><span className="alc-index">04 / COMMUNITY EVIDENCE</span><h2>{es?'Comparte lo que funciona.':'Share what works.'}</h2></div><p>{es?'Mide, documenta y comparte un resultado reproducible. No inventamos datos ni ejecutamos pruebas en tu ordenador.':'Measure, document and share a reproducible result. We do not invent data or execute tests on your machine.'}</p></div>
    <div className="alc-bench-grid">
      <div className="alc-bench-instructions"><h3>{es?'Una prueba, bien hecha.':'One test, done well.'}</h3><p>{es?'Ejecuta llama-bench con tu archivo GGUF. Conserva el JSON de salida, la versión y los ajustes de hardware.':'Run llama-bench with your GGUF file. Keep its JSON output, version and hardware settings.'}</p><div className="alc-terminal"><div><span>TERMINAL / EXAMPLE</span><Copy lang={lang} text={'llama-bench -m model.gguf -p 128 -n 128 -r 3 -o json'}/></div><pre>llama-bench -m model.gguf -p 128 -n 128 -r 3 -o json</pre></div><a href="https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench" className="alc-text-link">{es?'Documentación de la prueba':'Benchmark documentation'} ↗︎</a></div>
      <form className="alc-bench-form" onSubmit={e=>{e.preventDefault();if(!valid)return;download('archic-local-benchmark.json',{schema:'archic.local-ai.user-report.v1',hardware:hardware.trim(),model:model.trim(),runtimeAndVersion:runtime.trim(),quantization:quant.trim(),generationTokensPerSecond:Number(speed),selfReported:true,unverified:true,notes:'Attach original benchmark JSON and settings when sharing publicly.'})}}>
        <h3>{es?'Ficha de resultados':'Result record'}</h3><label>{es?'Equipo / GPU / RAM':'Hardware / GPU / RAM'}<input required maxLength={120} value={hardware} onChange={e=>setHardware(e.target.value)} placeholder="CPU / GPU / 16 GiB"/></label><label>{es?'Modelo y revisión exacta':'Model and exact revision'}<input required maxLength={160} value={model} onChange={e=>setModel(e.target.value)} placeholder="Model / tag / hash"/></label><div className="alc-form-two"><label>{es?'Runtime y versión':'Runtime and version'}<input required maxLength={100} value={runtime} onChange={e=>setRuntime(e.target.value)} placeholder="llama.cpp / commit"/></label><label>{es?'Cuantización':'Quantization'}<input required maxLength={40} value={quant} onChange={e=>setQuant(e.target.value)} placeholder="Q4_K_M"/></label></div><label>{es?'Generación medida (tokens/s)':'Measured generation (tokens/s)'}<input type="number" min=".01" max="100000" step="any" required value={speed} onChange={e=>setSpeed(e.target.value)} placeholder="—"/></label><button className="alc-primary" type="submit" disabled={!valid}>{es?'Exportar ficha JSON':'Export JSON record'} ↓</button><small>{es?'Los datos no salen del navegador. La ficha es una autodeclaración, no una prueba verificada.':'Data stays in the browser. The record is self-reported, not a verified benchmark.'}</small><a className="alc-text-link" href={PROJECT_REPO+'/issues/new'}>{es?'Si quieres publicarla, abre un issue en GitHub.':'To share it publicly, open a GitHub issue.'} ↗︎</a>
      </form>
    </div>
  </section>
}

export default function ArchicLocalHome(){
  const {lang}=useLang(), es=lang==='es',home=es?'/':'/en/',studio=es?'/studio/':'/en/studio/',lab=es?'/lab/':'/en/lab/'
  const title=es?'Archic — laboratorio abierto de IA local':'Archic — Open Local AI Laboratory'
  const description=es?'Investigamos y construimos IA local abierta. Proyectos, experimentos reproducibles y herramientas gratuitas.':'We research and build open local AI. Projects, reproducible experiments and free tools.'
  const url='https://archic.es'+home, og='https://archic.es/media/local-ai/community-'+lang+'.png'
  const [menu,setMenu]=useState(false)
  return <div className="alc-root" data-quality-standard="aaa-design-local-community-v5">
    <Helmet htmlAttributes={{lang}}><title>{title}</title><meta name="description" content={description}/><meta name="theme-color" content="#F8F9FB"/><link rel="canonical" href={url}/><link rel="alternate" hrefLang="es" href="https://archic.es/"/><link rel="alternate" hrefLang="en" href="https://archic.es/en/"/><link rel="alternate" hrefLang="x-default" href="https://archic.es/"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={url}/><meta property="og:image" content={og}/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/><meta name="twitter:image" content={og}/><script type="application/ld+json">{JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':'https://archic.es/#organization',name:'Archic',url:'https://archic.es/',logo:'https://archic.es/brand/archic-symbol-2026.svg',description},{'@type':'WebSite','@id':'https://archic.es/#website',name:'Archic',url:'https://archic.es/',inLanguage:['es','en'],publisher:{'@id':'https://archic.es/#organization'}},{'@type':'WebPage',name:title,url,description,inLanguage:lang,isPartOf:{'@id':'https://archic.es/#website'}}]})}</script></Helmet>
    <header className="alc-header"><div className="alc-header-inner"><a href={home} className="alc-logo" aria-label="Archic"><img src="/brand/archic-symbol-2026.svg" width="38" height="38" alt=""/><span>archic<span>.</span></span></a><nav className="alc-desktop" aria-label={es?'Navegación principal':'Main navigation'}><a href="#selected-work">{es?'Proyectos':'Projects'}</a><a href="#experiments">{es?'Experimentos':'Experiments'}</a><a href="#planner">{es?'Herramientas':'Tools'}</a><a href="#community">{es?'Comunidad':'Community'}</a></nav><div className="alc-header-actions"><a href={es?'/en/':'/'} className="alc-lang" hrefLang={es?'en':'es'}>{es?'EN':'ES'}</a><a href={PROJECT_REPO} className="alc-header-gh">GitHub ↗︎</a><button type="button" className="alc-menu" aria-label={menu?(es?'Cerrar menú':'Close menu'):(es?'Abrir menú':'Open menu')} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'✕':'☰'}</button></div></div>{menu&&<nav className="alc-mobile"><a href="#selected-work" onClick={()=>setMenu(false)}>{es?'Proyectos':'Projects'}</a><a href="#experiments" onClick={()=>setMenu(false)}>{es?'Experimentos':'Experiments'}</a><a href="#planner" onClick={()=>setMenu(false)}>{es?'Herramientas':'Tools'}</a><a href="#community" onClick={()=>setMenu(false)}>{es?'Comunidad':'Community'}</a><a href={lab}>{es?'Archivo de investigación':'Research archive'} ↗︎</a><a href={studio}>Studio ↗︎</a><a href={PROJECT_REPO}>GitHub ↗︎</a></nav>}</header>
    <main id="main-content" tabIndex={-1}>
      <section className="alc-hero alc-container">
        <div className="alc-hero-copy">
          <div className="alc-edition"><span>ARCHIC / OPEN RESEARCH LAB</span><span>{es?'LABORATORIO ABIERTO':'OPEN LAB'}</span></div>
          <h1>{es?<>La IA vuelve<br/>a casa.</>:<>AI comes<br/>home.</>}</h1>
          <p>{es?'Investigamos y construimos IA local abierta. Experimenta con nosotros y mantén el control de tu equipo y tus datos.':'We research and build open local AI. Experiment with us and stay in control of your machine and your data.'}</p>
          <div className="alc-actions"><a className="alc-primary" href="#experiments">{es?'Explora los experimentos':'Explore experiments'} <span aria-hidden="true">→</span></a><a className="alc-text-link" href="#planner">{es?'Encuentra tu modelo':'Find your model'} ↗︎</a></div>
          <div className="alc-hero-foot"><i/>{es?'Herramientas gratuitas · Sin cuenta':'Free tools · No account'}</div>
        </div>
        <figure className="alc-hero-visual alc-editorial-image">
          <img src="/media/local-ai/personal-computing.webp" alt={es?'Una persona consultando su correo en un ordenador público de Lund en 1998.':'A person using a public email computer in Lund in 1998.'} width="1400" height="1344" fetchPriority="high"/>
          <div className="alc-photo-mark" aria-hidden="true"><span>01</span><span>THE PERSONAL<br/>COMPUTING ERA</span></div>
          <figcaption className="alc-visual-caption"><span>{es?'Lund, 1998 · Un momento en la historia digital':'Lund, 1998 · A moment in digital history'}</span><a href="https://commons.wikimedia.org/wiki/File:Woman_at_a_computer_intended_for_email.png">{es?'Archivo / fuente':'Archive / source'} ↗︎</a></figcaption>
        </figure>
      </section>
      <section className="alc-entry alc-container" aria-label={es?'Empieza aquí':'Start here'}>
        {[
          ['01',es?'Investigar':'Research',es?'Protocolos y experimentos reproducibles.':'Protocols and reproducible experiments.','#experiments'],
          ['02',es?'Construir':'Build',es?'Proyectos abiertos para crear tu propia IA.':'Open projects for building your own AI.','#selected-work'],
          ['03',es?'Compartir':'Share',es?'Mide, documenta y comparte tu experiencia.':'Measure, document and share your experience.','#community'],
        ].map(([n,t,d,h])=><a href={h} key={n}><span className="alc-entry-no">{n} /</span><div><h2>{t}</h2><p>{d}</p></div><span className="alc-entry-arrow" aria-hidden="true">↗</span></a>)}
      </section>
      <section className="alc-feature alc-container" aria-label={es?'Proyecto destacado':'Featured project'}>
        <div className="alc-feature-content"><span className="alc-feature-kicker">{es?'PROYECTO ABIERTO / 001':'OPEN PROJECT / 001'}</span><div className="alc-feature-title">Midas<span>.</span></div><p>{es?'Memoria local y control para tus agentes de IA.':'Local memory and control for your AI agents.'}</p><a href="https://midas.archic.es/" className="alc-feature-link">{es?'Conoce Midas':'Meet Midas'} →</a><a className="alc-feature-source" href="https://github.com/vornicx/Midas">Open source ↗︎</a></div>
        <div className="alc-feature-art"><img src="/media/local-ai/midas-brand.webp" width="1600" height="478" loading="lazy" decoding="async" alt="Midas — official brand artwork"/></div>
      </section>
      <BenchmarkProtocol lang={lang}/>
      <Planner lang={lang}/>
      <Directory lang={lang}/>
      <section id="method" className="alc-section alc-container alc-learning"><div className="alc-section-title"><div><span className="alc-index">03 / GET STARTED</span><h2>{es?'De cero a local.':'From zero to local.'}</h2></div><p>{es?'La ruta directa para tu primera prueba.':'The shortest path to your first run.'}</p></div>
        <div className="alc-learning-list">{[
          [es?'Instala un runtime':'Install a runtime',es?'Instala Ollama desde su web oficial para tu sistema operativo.':'Install Ollama from its official site for your operating system.','https://ollama.com/download'],
          [es?'Prueba un modelo pequeño':'Try a small model',es?'Ejemplo: Qwen2.5 3B. Consulta su licencia y tamaño antes de descargar.':'Example: Qwen2.5 3B. Read its license and size before downloading.','https://ollama.com/library/qwen2.5:3b'],
          [es?'Conserva el control':'Keep control',es?'No expongas servicios locales a internet sin autenticación. Revisa permisos, modelos y conexiones.':'Do not expose local services to the internet without authentication. Review permissions, models and connections.','https://midas.archic.es/docs/privacy'],
        ].map(([t,d,href],i)=><article key={t}><span>0{i+1}</span><div><h3>{t}</h3><p>{d}</p>{i===1&&<div className="alc-inline-command"><code>ollama run qwen2.5:3b</code><Copy text="ollama run qwen2.5:3b" lang={lang}/></div>}</div><a href={href} aria-label={t}>{es?'Abrir guía':'Open guide'} ↗︎</a></article>)}</div></section>
      <BenchReport lang={lang}/>
      <section id="system" className="alc-studio"><div className="alc-container alc-studio-content"><div><span className="alc-index">ARCHIC / OPEN RESEARCH</span><h2>{es?'La investigación es de todos.':'Research belongs to everyone.'}</h2><p>{es?'El valor está en lo que podemos reproducir y construir juntos. Propón un experimento, comparte tus resultados o mejora una herramienta.':'The value is in what we can reproduce and build together. Propose an experiment, share your results, or improve a tool.'}</p></div><div id="audit"><a href={PROJECT_REPO+'/issues/new'}>{es?'Proponer una investigación':'Propose research'} ↗︎</a><a href={lab}>{es?'Archivo de investigación':'Research archive'} ↗︎</a><a href={es?'/lab/weather/':'/en/lab/weather/'}>{es?'Otros experimentos: Weather':'Other experiments: Weather'} ↗︎</a><a href={PROJECT_REPO}>GitHub ↗︎</a><span id="evolution"/></div></div></section>
    </main>
    <footer className="alc-footer"><div className="alc-container"><a href={home} className="alc-logo"><img src="/brand/archic-symbol-2026.svg" width="32" height="32" alt=""/><span>archic<span>.</span></span></a><span>{es?'IA local, para todos.':'Local AI, for everyone.'}</span><nav aria-label={es?'Enlaces legales':'Legal links'}><a href={studio}>Studio</a><a href={es?'/contact/':'/en/contact/'}>{es?'Contacto':'Contact'}</a><a href={es?'/aviso-legal/':'/en/legal-notice/'}>{es?'Aviso legal':'Legal'}</a><a href={es?'/privacidad/':'/en/privacy/'}>{es?'Privacidad':'Privacy'}</a><a href={es?'/cookies/':'/en/cookies/'}>Cookies</a></nav></div></footer>
  </div>
}
