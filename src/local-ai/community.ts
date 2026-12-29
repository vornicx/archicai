export const tools = [
  {name:'Midas',category:'build',source:'ARCHIC',desc:['Memoria y protección local para agentes.','Local memory and protection for agents.'],url:'https://midas.archic.es/',label:'MIT'},
  {name:'Ollama',category:'run',source:'ECOSYSTEM',desc:['Ejecuta modelos con una interfaz de terminal.','Run models through a command-line interface.'],url:'https://ollama.com/',label:'Runtime'},
  {name:'llama.cpp',category:'run',source:'ECOSYSTEM',desc:['Inferencia local y formato GGUF.','Local inference and the GGUF format.'],url:'https://github.com/ggml-org/llama.cpp',label:'MIT'},
  {name:'Hugging Face',category:'models',source:'ECOSYSTEM',desc:['Explora modelos y lee su ficha y licencia.','Explore models and read their cards and licenses.'],url:'https://huggingface.co/models',label:'Model hub'},
  {name:'Open WebUI',category:'run',source:'ECOSYSTEM',desc:['Interfaz para conectarte a tus modelos locales.','An interface for connecting to local models.'],url:'https://github.com/open-webui/open-webui',label:'Interface'},
  {name:'llama-bench',category:'evaluate',source:'ECOSYSTEM',desc:['Mide el procesamiento y la generación de tokens.','Measure prompt processing and token generation.'],url:'https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench',label:'Benchmark'},
  {name:'Recordline',category:'build',source:'ARCHIC',desc:['Proyecto abierto para preparar datos de entrenamiento.','Open project for preparing training data.'],url:'https://github.com/vornicx/Recordline',label:'Project'},
  {name:'Unsloth',category:'build',source:'ECOSYSTEM',desc:['Herramientas para ajustar modelos con tus datos.','Tools for fine-tuning models on your data.'],url:'https://github.com/unslothai/unsloth',label:'Fine-tuning'},
] as const
export const qwenExamples = [
  {tag:'1.5b',gb:0.986},{tag:'3b',gb:1.9},{tag:'7b',gb:4.7},{tag:'14b',gb:9},{tag:'32b',gb:20},
] as const
