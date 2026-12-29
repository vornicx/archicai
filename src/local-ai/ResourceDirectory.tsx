import { useEffect, useMemo, useState } from 'react'
import { categories, resources, filterResources, verifiedDate, type ResourceCategory } from './resourceIndex'
import '../styles/archic-directory.css'
export default function ResourceDirectory({lang,query,setQuery,searchRevision}:{lang:string,query:string,setQuery:(v:string)=>void,searchRevision:number}){
 const es=lang==='es', l=es?0:1,[category,setCategory]=useState<ResourceCategory|'all'>('all'),[nvidia,setNvidia]=useState(false),[limit,setLimit]=useState(12)
 useEffect(()=>{setCategory('all');setNvidia(false);setLimit(12)},[searchRevision])
 const items=useMemo(()=>filterResources(query,category,nvidia),[query,category,nvidia])
 const pick=(c:ResourceCategory|'all',vendor=false)=>{setCategory(c);setNvidia(vendor);setQuery('');setLimit(12)}
 return <section id="selected-work" className="alc-container ad-directory alc-section">
 <header className="ad-title"><div><span className="alc-index">ARCHIC / LOCAL AI INDEX</span><h2>{es?'Todo empieza aquí.':'Everything starts here.'}</h2></div><p>{es?'Un índice independiente de recursos oficiales para aprender y construir con IA local.':'An independent index of official resources for learning and building with local AI.'}</p></header>
 <div className="ad-jump">
 <button type="button" onClick={()=>pick('run')}><span>01 / START</span><strong>{es?'Mi primer modelo':'My first model'}</strong><small>{es?'Interfaz, terminal y descarga':'UI, command line and download'}</small><i>→</i></button>
 <button type="button" onClick={()=>pick('hardware',true)}><span>02 / RTX</span><strong>{es?'Tengo una GPU NVIDIA':'I have an NVIDIA GPU'}</strong><small>{es?'Runtimes, CUDA y compatibilidad':'Runtimes, CUDA and compatibility'}</small><i>→</i></button>
 <button type="button" onClick={()=>pick('privacy')}><span>03 / CONTROL</span><strong>{es?'Mis datos son míos':'My data is mine'}</strong><small>{es?'Seguridad y modo local':'Security and local mode'}</small><i>→</i></button>
 </div>
 <div className="ad-tool">
  <aside className="ad-categories" aria-label={es?'Categorías del directorio':'Directory categories'}><span className="ad-tiny">{es?'CATEGORÍAS':'CATEGORIES'}</span><button type="button" aria-pressed={category==='all'} onClick={()=>{setCategory('all');setLimit(12)}}>{es?'Todos':'All'} <small>{resources.length}</small></button>{Object.entries(categories).map(([k,v])=><button type="button" key={k} aria-pressed={category===k} onClick={()=>{setCategory(k as ResourceCategory);setLimit(12)}}>{v[l]} <small>{resources.filter(r=>r.category===k).length}</small></button>)}</aside>
  <div className="ad-results">
   <div className="ad-toolbar"><label className="ad-search"><span aria-hidden="true">⌕</span><input type="search" aria-label={es?'Buscar recursos':'Search resources'} placeholder={es?'Busca modelos, RTX, privacidad…':'Search models, RTX, privacy…'} value={query} onChange={e=>{setQuery(e.target.value);setLimit(12)}}/></label><label className="ad-vendor"><input type="checkbox" checked={nvidia} onChange={e=>{setNvidia(e.target.checked);setLimit(12)}}/><span>{es?'Solo recursos NVIDIA':'NVIDIA resources only'}</span></label></div>
   <div className="ad-result-head"><span aria-live="polite">{Math.min(limit,items.length)} / {items.length} {es?'recursos':'resources'}</span><button type="button" onClick={()=>pick('all')}>{es?'Restablecer':'Reset'}</button></div>
   <div className="ad-list alc-directory">{items.slice(0,limit).map(x=><a key={x.name} href={x.url} className="ad-row"><div><span className={'ad-source '+x.source.toLowerCase()}>{x.source==='COMMUNITY'?(es?'ECOSISTEMA':'ECOSYSTEM'):x.source}</span><strong>{x.name}</strong><p>{x.description[l]}</p></div><div className="ad-labels"><span>{x.kind[l]}</span><span>{x.scope[l]}</span></div><span className="ad-arrow" aria-hidden="true">→</span></a>)}</div>
   {items.length===0&&<div className="ad-empty"><h3>{es?'No encontramos esa combinación.':'No matching resources.'}</h3><button className="alc-secondary" onClick={()=>pick('all')}>{es?'Ver todos':'Show all'}</button></div>}
   {items.length>limit&&<button type="button" className="alc-secondary ad-more" onClick={()=>setLimit(limit+12)}>{es?'Mostrar más recursos':'Show more resources'} +</button>}
  </div>
 </div>
 <div className="ad-source-note"><span>{es?'Fuentes oficiales enlazadas; revisión inicial':'Official sources linked; initially reviewed'} {verifiedDate}. {es?'Archic es independiente y no está afiliada a NVIDIA. Consulta licencias, compatibilidad y tratamiento de datos en cada fuente.':'Archic is independent and not affiliated with NVIDIA. Check licensing, compatibility and data handling at each source.'}</span><a href="https://github.com/vornicx/archicai/issues/new">{es?'Propón un recurso':'Suggest a resource'} ↗︎</a></div>
 </section>
}
