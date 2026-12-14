from playwright.sync_api import sync_playwright
import sys
base=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8000/'
mock="""window.__spoken=[]; window.__stops=0;
Object.defineProperty(window,'speechSynthesis',{value:{speak(u){window.__spoken.push(u.text);if(u.onend)u.onend()},cancel(){window.__stops++},pause(){},resume(){},getVoices(){return []},addEventListener(){}}});
window.SpeechSynthesisUtterance=class {constructor(text){this.text=text}};
"""
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox'])
 ctx=b.new_context(viewport={'width':390,'height':844})
 ctx.add_init_script(mock)
 page=ctx.new_page()
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def speech():
  return ' '.join(page.evaluate('window.__spoken'))
 def clear():
  page.evaluate('window.__spoken=[]')
 def no_ui(t):
  for word in ['Guide 1a','Start assessment','Next question','Continue to flashcards','Read aloud','Pause','Resume','Stop','First attempt:','Question 1 of','Flashcards','Prior lessons','Week and prior']:
   assert word not in t,(word,t[:400])
 page.goto(base+'index.html?verify=teaching2')
 page.get_by_role('heading',name='December 14–18 · This week').wait_for()
 for sub in ['Science','Social Studies','ELA','Math']:
  assert page.get_by_role('link',name='Start '+sub+' lesson').is_visible()
 page.get_by_role('link',name='This week',exact=True).click()
 page.get_by_role('heading',name='December 14–18 · This week').wait_for(state='visible',timeout=15000)
 page.get_by_role('link',name='Start Science lesson').click()
 page.locator('.lesson-chapter').first.wait_for();assert page.locator('.lesson-chapter').count()==5
 assert page.locator('.topic').count()==64
 page.get_by_role('button',name='Read aloud',exact=True).click()
 t=speech();assert 'A biome is a large region' in t and 'phytoplankton' in t;no_ui(t)
 assert 'Teacher\'s identification clue' not in t
 clear();page.get_by_role('button',name='Listen to this lesson').first.click();t=speech();assert 'A biome is a large region' in t and 'phytoplankton' not in t;no_ui(t)
 page.locator('[data-mode=cards]').click();clear();page.get_by_role('button',name='Read aloud').click();assert not speech()
 page.locator('details summary').first.click();page.get_by_role('button',name='Read aloud').click();assert speech();no_ui(speech())
 page.locator('[data-mode=test1]').click();clear();page.get_by_role('button',name='Start assessment').click();page.get_by_role('button',name='Read aloud').click();t=speech();assert page.locator('#prompt').inner_text() in t;no_ui(t);assert page.locator('#feedback').inner_text()==''
 page.get_by_role('button',name='Social Studies',exact=True).click()
 assert page.locator('.lesson-chapter').count()==4 and page.locator('.topic').count()==35
 clear();page.get_by_role('button',name='Read aloud').click();t=speech();assert 'Himalayas' in t and 'moksha' in t;no_ui(t)
 for sub,fragment,expected in [('ELA','ela','An inference connects evidence'),('Math','math','Subtract 6 from each side')]:
  page.goto(base+'index.html?verify=teaching2')
  page.get_by_role('link',name='Start '+sub+' lesson').click()
  assert page.url.endswith('#'+fragment)
  page.locator('#panel [data-lesson]').first.wait_for();assert page.locator('#panel [data-lesson]').count()==(8 if sub=='ELA' else 12)
  clear();page.get_by_role('button',name='Read aloud').click();t=speech();assert expected in t;no_ui(t)
  assert 'focused checks' not in t and 'quiz board' not in t
 assert not errors,errors
 print('PASS: current week home, current subject teaching, lesson content, per-lesson audio, active-question-only audio, hidden flashcard answers, Math and ELA examples, no navigation or scoring narration',flush=True)
 b.close()
