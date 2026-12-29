import os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'local-ai-qa';OUT.mkdir(exist_ok=True)
EXE=os.environ.get('CHROMIUM_PATH')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=EXE,headless=True,args=['--no-sandbox'])
 for width,height,lang in [(1440,900,'es'),(412,900,'en'),(320,800,'es')]:
  c=b.new_context(viewport={'width':width,'height':height},accept_downloads=True)
  page=c.new_page();page.set_default_timeout(10000);errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  page.goto('http://127.0.0.1:4918/' + ('en/' if lang=='en' else ''),wait_until='domcontentloaded',timeout=20000)
  page.locator('.alc-root').wait_for();page.locator('.alc-hero h1').wait_for()
  page.screenshot(path=str(OUT/f'{lang}-{width}-hero.png'))
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.evaluate('document.documentElement.scrollWidth')
  page.get_by_role('button',name='70B',exact=True).click()
  assert page.locator('.alc-status').inner_text() in ['No cabe en el presupuesto','Exceeds budget']
  page.get_by_role('button',name='1B',exact=True).click()
  assert page.locator('.alc-status').inner_text() in ['Hay margen','Room available']
  with page.expect_download() as info:page.get_by_role('button',name='Guardar estimación' if lang=='es' else 'Save estimate').click()
  d=info.value;d.save_as(str(OUT/f'{lang}-{width}-estimate.json'))
  data=json.loads((OUT/f'{lang}-{width}-estimate.json').read_text());assert data['parametersB']==1 and data['estimateOnly'] is True
  page.get_by_role('button',name='Evaluar' if lang=='es' else 'Evaluate',exact=True).click()
  assert page.locator('.alc-directory a').count()==1
  assert 'llama-bench' in page.locator('.alc-directory a').inner_text()
  page.get_by_role('button',name='Todos' if lang=='es' else 'All',exact=True).click()
  page.locator('.alc-bench-form input').nth(0).fill('Test: 8GiB')
  page.locator('.alc-bench-form input').nth(1).fill('Synthetic test model')
  page.locator('.alc-bench-form input').nth(2).fill('Test runtime')
  page.locator('.alc-bench-form input').nth(3).fill('Q4')
  page.locator('.alc-bench-form input').nth(4).fill('12.3')
  with page.expect_download() as info: page.locator('.alc-bench-form button[type=submit]').click()
  info.value.save_as(str(OUT/f'{lang}-{width}-benchmark.json'))
  data=json.loads((OUT/f'{lang}-{width}-benchmark.json').read_text());assert data['selfReported'] and data['unverified'] and data['generationTokensPerSecond']==12.3
  if width<760:
   page.get_by_role('button',name='Abrir menú' if lang=='es' else 'Open menu').click()
   assert page.locator('.alc-mobile').is_visible()
   page.get_by_role('button',name='Cerrar menú' if lang=='es' else 'Close menu').click()
  page.locator('#planner').scroll_into_view_if_needed();page.screenshot(path=str(OUT/f'{lang}-{width}-planner.png'))
  assert not errors,errors
  print(f'{width}px {lang}: calculator, download, filter, benchmark export, navigation PASS',flush=True)
  c.close()
 b.close()
