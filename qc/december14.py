from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://127.0.0.1:8000/index.html')
 page.evaluate("localStorage.setItem('qc-legacy-sentinel','prior-score-preserved')")
 page.locator('main').get_by_role('link',name='December 14–18 review').click()
 assert page.get_by_role('heading',name='December 14–18 review').is_visible()
 for sub in ['Science','Social Studies','Math','ELA']:
  for path in ['correct','retry','miss']:
   page.get_by_role('button',name=sub,exact=True).click()
   for mode in ['flashcards','quiz board','teach','retrieval']:
    page.get_by_role('button',name=mode,exact=True).click()
   page.get_by_role('button',name='focused checks',exact=True).click()
   total={'Science':26,'Social Studies':143,'Math':6,'ELA':4}[sub]
   for i in range(total):
    if sub=='ELA':
     page.get_by_role('button',name='Save response').click()
     assert 'Write a response' in page.locator('#feedback').inner_text()
     page.get_by_role('textbox',name='Your written response').fill('A response with evidence.')
     page.get_by_role('button',name='Save response').click()
    elif sub=='Math':
     q=page.locator('#panel h3').inner_text()
     key={'Solve x + 13 = 29.':'16','Solve x − 8 = 17.':'25','Solve x + 4.75 = 12.50.':'7.75','Solve x + 1/4 = 3/4. Give a fraction or decimal.':'1/2','Evaluate 3 + 2 × 5.':'13','Evaluate 4(6 + 3).':'36'}[q]
     t=page.get_by_role('textbox',name='Your answer')
     if path!='correct':
      t.fill('999');page.get_by_role('button',name='Check answer').click();assert page.locator('#feedback').inner_text()=='Not yet. Try again.'
     t.fill('999' if path=='miss' else key);page.get_by_role('button',name='Check answer').click()
    else:
     prompt=page.locator('#panel h3').inner_text()
     if prompt.startswith('On the original map'):
      assert page.locator('.visual-map svg').is_visible()
      assert page.locator('.visual-map svg text').all_text_contents()==list('ABCDEFGHIJ')
      letter=prompt.split()[-1].rstrip('?')
      expected=dict(zip('ABCDEFGHIJ',['Himalayan Mountains','Bay of Bengal','Deccan Plateau','Arabian Sea','Eastern Ghats','Thar Desert','Ganges River','Indian Ocean','Indus River','Western Ghats']))
      assert page.locator('[data-answer-id="0"]').inner_text()==expected[letter]
     if prompt.startswith('On the extended classroom map'):
      assert page.locator('.extended-map svg').is_visible()
      assert page.locator('.extended-map svg text').all_text_contents()==list('KLMNOPQR')
      letter=prompt.split()[-1].rstrip('?')
      key=dict(zip('KLMNOPQR',['Brahmaputra River','Harappa','Mohenjo-Daro','China','Sri Lanka','Hindu Kush','Mt. Everest','Tibetan Plateau']))
      assert page.locator('[data-answer-id="0"]').inner_text()==key[letter]
     options=page.locator('[data-answer-id]')
     before=options.all_text_contents()
     if path!='correct':
      page.locator('[data-answer-id="1"]').click();assert page.locator('#feedback').inner_text()=='Not yet. Try again.'
      assert options.all_text_contents()==before
     page.locator('[data-answer-id="'+('2' if path=='miss' else '0')+'"]').click()
    if sub!='ELA':assert page.locator('#feedback').inner_text().startswith('Answer:' if path=='miss' else 'Correct.')
    page.get_by_role('button',name='Next question').click()
   assert page.get_by_role('heading',name='Complete').is_visible()
   if sub!='ELA':assert f'First attempt: {total if path=="correct" else 0}/{total}' in page.locator('#panel').inner_text()
   print(sub,path,total,'PASS')
 page.get_by_role('button',name='Science',exact=True).click()
 page.get_by_role('button',name='focused checks',exact=True).click()
 prompt=page.locator('#panel h3').inner_text()
 page.locator('[data-answer-id="1"]').click()
 page.reload()
 page.get_by_role('button',name='focused checks',exact=True).click()
 assert page.locator('#panel h3').inner_text()==prompt
 assert page.locator('#feedback').inner_text()=='Not yet. Try again.'
 page.locator('[data-answer-id="2"]').click()
 assert page.locator('#feedback').inner_text().startswith('Answer:')
 page.get_by_role('button',name='Next question').click()
 assert page.locator('#panel h3').inner_text()!=prompt
 assert page.evaluate("Object.keys(localStorage).some(k=>k.startsWith('lwr-2026-12-14-supplement-v1:'))")
 page.get_by_role('button',name='teach',exact=True).click()
 page.get_by_role('button',name='Read aloud').click()
 assert 'Reading' in page.locator('#audio').inner_text() or 'Speech could not start' in page.locator('#audio').inner_text()
 for label in ['Pause','Resume','Stop']:page.get_by_role('button',name=label,exact=True).click()
 assert page.evaluate("localStorage.getItem('qc-legacy-sentinel')")=='prior-score-preserved'
 page.get_by_role('link',name='Prior lessons and progress').click()
 assert page.url.endswith('index.html#week')
 page.locator('main').get_by_role('link',name='December 14–18 review').wait_for(state='visible',timeout=15000)
 assert page.locator('main').get_by_role('link',name='December 14–18 review').is_visible()
 assert not errors,errors
 print('PASS: 537 item paths; mobile layout, navigation, scoring, retry, reveal, writing and storage.')
 b.close()
