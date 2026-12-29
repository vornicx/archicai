import { useState } from 'react'
import '../styles/archic-research.css'

function download(data:unknown) {
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  const a=document.createElement('a');a.href=url;a.download='archic-benchmark-protocol.json';a.click();window.setTimeout(()=>URL.revokeObjectURL(url),2000)
}
export default function BenchmarkProtocol({lang}:{lang:string}) {
  const es=lang==='es'
  const [prompt,setPrompt]=useState(128),[generation,setGeneration]=useState(128),[repeats,setRepeats]=useState(3),[copied,setCopied]=useState(false)
  const command=`llama-bench -m "model.gguf" -p ${prompt} -n ${generation} -r ${repeats} -o json`
  return <section id="experiments" className="alc-container research-section">
    <header className="research-section-head"><div><span className="alc-index">EXPERIMENTS / 001</span><h2>{es?'La prueba antes que la opinión.':'Evidence before opinion.'}</h2></div><p>{es?'Un protocolo configurable para medir inferencia local. Los resultados los genera tu equipo.':'A configurable protocol for measuring local inference. Your machine produces the results.'}</p></header>
    <div className="research-protocol"><div><div className="research-protocol-meta"><span>ARCHIC / EXP-001</span><span>{es?'PROTOCOLO ABIERTO':'OPEN PROTOCOL'}</span></div><h3>{es?'Compara el rendimiento de modelos locales':'Compare local model performance'}</h3><div className="research-controls">
      <label>{es?'Tokens de entrada':'Prompt tokens'}<select value={prompt} onChange={e=>{setPrompt(+e.target.value);setCopied(false)}}>{[128,512,1024].map(v=><option key={v}>{v}</option>)}</select></label>
      <label>{es?'Tokens generados':'Generated tokens'}<select value={generation} onChange={e=>{setGeneration(+e.target.value);setCopied(false)}}>{[64,128,256].map(v=><option key={v}>{v}</option>)}</select></label>
      <label>{es?'Repeticiones':'Repetitions'}<select value={repeats} onChange={e=>{setRepeats(+e.target.value);setCopied(false)}}>{[3,5,7].map(v=><option key={v}>{v}</option>)}</select></label>
      </div><div className="research-code"><span>TERMINAL</span><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(command);setCopied(true)}catch{setCopied(false)}}}>{copied?(es?'Copiado':'Copied'):(es?'Copiar':'Copy')}</button><code>{command}</code></div>
      <p className="research-small">{es?'Necesitas llama.cpp y un modelo GGUF. Sustituye model.gguf por la ruta de tu archivo. El navegador no ejecuta el benchmark.':'You need llama.cpp and a GGUF model. Replace model.gguf with your file path. The browser does not run the benchmark.'}</p>
      <div className="research-protocol-actions"><button className="alc-primary" type="button" onClick={()=>download({schema:'archic.local-ai.benchmark-protocol.v1',protocol:'EXP-001',promptTokens:prompt,generationTokens:generation,repetitions:repeats,command,results:null,notes:'Record hardware, exact model revision, quantization, runtime commit and runtime configuration. Compare only equivalent settings.'})}>{es?'Descargar protocolo':'Download protocol'} ↓</button><a href="https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench" className="alc-text-link">{es?'Referencia oficial':'Official reference'} ↗︎</a></div>
    </div><aside><span className="alc-index">{es?'QUÉ MEDIR':'WHAT TO MEASURE'}</span><dl><div><dt>PP / t/s</dt><dd>{es?'Velocidad al procesar el contexto':'Prompt processing speed'}</dd></div><div><dt>TG / t/s</dt><dd>{es?'Velocidad de generación':'Token generation speed'}</dd></div><div><dt>{es?'ENTORNO':'SETUP'}</dt><dd>{es?'Hardware, versión, cuantización y ajustes':'Hardware, version, quantization and settings'}</dd></div></dl><a href={es?'/#community':'/en/#community'}>{es?'Registra tu resultado':'Record your result'} →</a></aside></div>
    </section>
}
