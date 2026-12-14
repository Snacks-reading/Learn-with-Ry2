from playwright.sync_api import sync_playwright
import re, json, os
KEY={
 "Science": {
  "5": "More sunlight and food resources",
  "6": "Fire and drought",
  "7": "Seasonal drought and fire",
  "8": "Climate (temperature and precipitation)",
  "9": "Fall and winter",
  "10": "July and August",
  "11": "About 20 mm",
  "13": "Desert",
  "14": "Marsh",
  "15": "Savanna",
  "16": "Taiga (coniferous forest)",
  "17": "High mountains above the tree line",
  "18": "Fire, drought and grazing",
  "19": "Permafrost",
  "21": "Sunlight",
  "22": "Trees shed leaves seasonally",
  "23": "Tundra",
  "24": "Temperate grassland",
  "25": "Savanna",
  "26": "Swamp",
  "27": "Cold temperature and permafrost",
  "28": "Desert",
  "30": "Taiga",
  "31": "Phytoplankton",
  "32": "Tributary",
  "33": "Estuary",
  "34": "Sunlight and low precipitation",
  "35": "Tree line",
  "36": "It changes as river water and seawater mix",
  "1a": "Desert",
  "1b": "Taiga",
  "1c": "Tropical rainforest",
  "1d": "Savanna",
  "1e": "Tundra",
  "1f": "Temperate deciduous forest",
  "1g": "Temperate grassland",
  "2a": "Tundra",
  "2b": "Desert",
  "2c": "Temperate deciduous forest",
  "2d": "Temperate grassland",
  "2e": "Savanna",
  "2f": "Tropical rainforest",
  "2g": "Taiga",
  "3a": "Tundra",
  "3b": "Temperate grassland",
  "3c": "Savanna",
  "3d": "Temperate deciduous forest",
  "3e": "Tropical rainforest",
  "3f": "Desert",
  "3g": "Taiga",
  "4a": "Savanna",
  "4b": "Temperate deciduous forest",
  "4c": "Tropical rainforest",
  "4d": "Temperate deciduous forest",
  "4e": "Tundra",
  "4f": "Desert",
  "4g": "Tropical rainforest",
  "12a": "Marsh",
  "12b": "Swamp",
  "20a": "Tropical rainforest",
  "20b": "Variety of living organisms",
  "G1": "Bars",
  "G2": "2 cm",
  "G3": "Degrees Celsius"
 },
 "Social Studies": {
  "1": "Himalayas and Hindu Kush",
  "2": "India, Pakistan, Bangladesh, Nepal, Bhutan, Sri Lanka, Maldives",
  "3": "Pakistan",
  "4": "Ganges",
  "5": "Himalayas",
  "6": "Mount Everest",
  "7": "Arabian Sea, Bay of Bengal, Indian Ocean",
  "8": "Indus River Valley",
  "9": "Dalits (historically called Untouchables)",
  "10": "Harappa and Mohenjo-Daro",
  "11": "Priests and religious teachers",
  "12": "Indus seals and goods found in Mesopotamia",
  "13": "Ramayana and Mahabharata",
  "14": "Indo-Aryan-speaking groups who migrated into the subcontinent",
  "15": "An ancient Indian language",
  "16": "Ancient sacred hymns and religious teachings",
  "17": "Hinduism",
  "18": "Moral and religious duty",
  "19": "Actions and their consequences",
  "20": "Ultimate divine reality or universal spirit",
  "21": "Creation",
  "22": "Preservation",
  "23": "Destruction and transformation",
  "24": "A hereditary system of social classification",
  "25": "Om (ॐ)",
  "26": "Moksha",
  "27": "Festival of Lights",
  "28": "A sacred flower symbolizing purity and spiritual growth",
  "29": "Seasonal winds bringing wet and dry seasons",
  "30": "Climate or river changes and agricultural decline",
  "31": "Planned streets and covered drainage systems",
  "32": "Occupations, customs and inherited social status",
  "33": "Festival of Colors celebrating spring",
  "34": "Its writing has not been deciphered",
  "35": "Rebirth into another life"
 }
}
REVERSE={
 "1a": "Under 25 cm; days 38°C, nights 0°C",
 "1b": "50–75 cm, often snow; winter −30°C, summer 20°C",
 "1c": "200–900 cm year-round; 20–30°C year-round",
 "1d": "75–150 cm concentrated in a short rainy period; 20–30°C year-round",
 "1e": "25 cm, often snow; winter −40°C, summer 15°C",
 "1f": "75–150 cm year-round; winter −20°C, summer 30°C",
 "1g": "50–75 cm year-round; winter −20°C, summer 30°C",
 "2a": "Mammals with thick white fur; birds and other cold-adapted animals",
 "2b": "Roadrunners, rattlesnakes, lizards and mammals that burrow by day",
 "2c": "Deer, squirrels, raccoons and foxes",
 "2d": "Grazing herbivores such as bison and antelope",
 "2e": "Elephants, zebras, giraffes and gazelles",
 "2f": "Monkeys, sloths, toucans and snakes",
 "2g": "Many animals hibernate during its cold winter; moose and lynx are examples",
 "3a": "Treeless; small grasses and flowers grow in the short summer",
 "3b": "Many types of grasses",
 "3c": "Grasses and clumps of small trees",
 "3d": "Oak, elm and beech trees",
 "3e": "Huge variety of trees, vines and large-leaved plants",
 "3f": "Succulent plants and waxy leaves",
 "3g": "Pines, firs and spruce trees",
 "4a": "A long dry season and a hot rainy season",
 "4b": "Four seasons and many trees",
 "4c": "Nutrient-poor soil because plants rapidly take up nutrients",
 "4d": "Rich soil from decomposing leaves",
 "4e": "Permafrost",
 "4f": "Very dry; can be cold or hot",
 "4g": "Highest diversity of plants and animals"
}
MAP=['Himalayan Mountains','Bay of Bengal','Deccan Plateau','Arabian Sea','Eastern Ghats','Thar Desert','Ganges River','Indian Ocean','Indus River','Western Ghats','Brahmaputra River','Harappa','Mohenjo-Daro','China','Sri Lanka','Hindu Kush','Mt. Everest','Tibetan Plateau']
BASE=os.environ.get('QC_BASE','http://127.0.0.1:8000')
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox'])
 paths=0
 for subject in ['Science','Social Studies']:
  for variant in range(1,4):
   for path in ['correct','retry','miss']:
    page=b.new_page(viewport={'width':390,'height':844})
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(BASE+'/december-14-review.html')
    page.evaluate("localStorage.setItem('lwr-2026-12-14-supplement-v1:qc-sentinel','legacy')")
    page.get_by_role('link',name='Start teacher study guides (Science & Ancient India)').click()
    if subject=='Social Studies': page.get_by_role('button',name='Social Studies',exact=True).click()
    assert page.locator('.topic').count()==len(KEY[subject])
    if subject=='Science':
     assert page.locator('.chart svg').count()==1
     assert page.locator('table tr').count()==8
     assert page.locator('table').inner_text().find('200–900 cm')>=0
    else:
     assert page.locator('.map svg').count()==2
     assert page.locator('.map svg').nth(0).locator('text').all_text_contents()==list('ABCDEFGHIJ')
     assert page.locator('.map svg').nth(1).locator('text').all_text_contents()==list('KLMNOPQR')
    page.locator('[data-mode=cards]').click()
    assert page.locator('details').count()==len(KEY[subject])
    page.locator('[data-mode=test'+str(variant)+']').click()
    page.get_by_role('button',name='Start assessment',exact=True).click()
    seen=set();positions=set()
    for j in range(len(KEY[subject])):
     prompt=page.locator('#prompt').inner_text();tag=page.locator('#content .tag').inner_text();gid=tag.split(' · Guide ')[-1]
     assert gid not in seen and gid in KEY[subject], gid;seen.add(gid)
     expected=REVERSE.get(gid,KEY[subject][gid]) if subject=='Science' and variant==2 else KEY[subject][gid]
     opts=page.locator('.options button')
     assert opts.count()==4 and len(set(opts.all_text_contents()))==4,(gid,opts.all_text_contents())
     assert page.locator('[data-id="0"]').inner_text()==expected,(gid,expected)
     order=opts.all_text_contents();positions.add(order.index(expected))
     if subject=='Science' and gid in ['9','10','11','G1','G2','G3']:
      assert page.locator('.chart svg').is_visible()
      assert page.locator('.chart svg rect').count()==13
      assert page.locator('.chart svg circle').count()==12
      assert page.locator('.chart svg polyline').count()==1
      assert page.locator('.chart svg').bounding_box()['width']<391
     if path!='correct':
      page.locator('[data-id="1"]').click()
      assert page.locator('#feedback').inner_text()=='Not yet. Try again.'
      assert opts.all_text_contents()==order
      if j==0:
       page.reload()
       assert page.locator('#prompt').inner_text()==prompt
       assert page.locator('#feedback').inner_text()=='Not yet. Try again.'
       assert opts.all_text_contents()==order
     page.locator('[data-id="'+('2' if path=='miss' else '0')+'"]').click()
     assert page.locator('#feedback').inner_text().startswith('Answer:' if path=='miss' else 'Correct.')
     if path=='miss':assert expected in page.locator('#feedback').inner_text()
     page.get_by_role('button',name='Next question',exact=True).click()
     paths+=1
    assert seen==set(KEY[subject])
    assert len(positions)>=3
    assert f'First attempt: {len(seen) if path=="correct" else 0}/{len(seen)}' in page.locator('#content').inner_text()
    page.reload()
    assert 'First attempt:' in page.locator('#content').inner_text()
    assert page.evaluate("localStorage.getItem('lwr-2026-12-14-supplement-v1:qc-sentinel')")=='legacy'
    if path=='miss' and variant==1:
     page.locator('[data-mode=repair]').click();page.get_by_role('button',name='Start remediation').click()
     assert 'Question 1 of '+str(len(seen)) in page.locator('#content').inner_text()
     page.locator('[data-id="0"]').click();page.get_by_role('button',name='Next question').click()
     page.locator('[data-mode=retrieve]').click();assert 'Retrieval becomes available' in page.locator('#content').inner_text()
     # Move only staging saved timestamp back to test availability.
     page.evaluate("""s=>{let k='lwr-teacher-guides-2026-12-v1:'+s+':test1';let r=JSON.parse(localStorage.getItem(k));r.ended=Date.now()-5*3600000;localStorage.setItem(k,JSON.stringify(r))}""",subject)
     page.reload();page.get_by_role('button',name='Start retrieval').click();assert 'Question 1 of '+str(len(seen)) in page.locator('#content').inner_text()
    assert not errors,errors
    print(subject,variant,path,len(seen),'PASS',flush=True)
    page.close()
 page=b.new_page(viewport={'width':390,'height':844})
 page.goto(BASE+'/teacher-guides.html#social')
 page.locator('[data-mode=map]').click();page.get_by_role('button',name='Start map practice').click()
 visited=set()
 for j in range(18):
  gid=page.locator('#content .tag').inner_text().split(' · Guide ')[-1];i=int(gid[1:]);assert i not in visited;visited.add(i)
  assert page.locator('[data-id="0"]').inner_text()==MAP[i]
  assert page.locator('.map svg text').all_text_contents()==list('ABCDEFGHIJ' if i<10 else 'KLMNOPQR')
  page.locator('[data-id="1"]').click();assert page.locator('#feedback').inner_text()=='Not yet. Try again.'
  page.locator('[data-id="0"]').click();page.get_by_role('button',name='Next question').click()
 assert len(visited)==18 and 'First attempt: 0/18' in page.locator('#content').inner_text()
 page.get_by_role('button',name='Science',exact=True).click()
 page.locator('[data-mode=spell]').click();page.get_by_role('textbox',name='Spell the word').fill('bad');page.get_by_role('button',name='Check spelling').click()
 assert page.locator('#feedback').inner_text()=='Not yet. Listen and try again.'
 page.get_by_role('textbox',name='Spell the word').fill('deciduous');page.get_by_role('button',name='Check spelling').click();assert 'Correct: deciduous' in page.locator('#feedback').inner_text()
 page.get_by_role('button',name='Next word').click();assert '2 of 15' in page.locator('#content').inner_text()
 page.locator('[data-mode=teach]').click();page.get_by_role('button',name='Read aloud').click();assert page.locator('#audioStatus').inner_text()
 for x in ['Pause','Resume','Stop']:page.get_by_role('button',name=x,exact=True).click()
 page.get_by_role('link',name='Weekly review and prior practice').click();assert page.url.endswith('december-14-review.html')
 assert page.get_by_role('link',name='Start teacher study guides (Science & Ancient India)').is_visible()
 print('PASS:',paths,'guide grading paths; 18 map locations; spelling; retrieval; persistence; navigation; graph geometry; read-aloud controls.',flush=True)
 b.close()
