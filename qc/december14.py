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
   if sub=='Science':
    page.get_by_role('button',name='teach',exact=True).click()
    assert page.locator('.biome-climograph svg').count()==7
    assert page.locator('#panel h3').count()==97
    assert 'a dead tree is biotic' in page.locator('#panel').inner_text()
   page.get_by_role('button',name='focused checks',exact=True).click()
   total={'Science':97,'Social Studies':143,'Math':6,'ELA':4}[sub]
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
     if sub=='Science':
      expected_science={"A town has a cold day in July, but usually has warm summers. What describes its long-term pattern?":"Climate","Which pair names the two broad biome categories?":"Terrestrial and aquatic","Which word means variety of life?":"Biodiversity","A plant's seeds are carried away in different directions by wind. What happened?":"They dispersed","A herd leaves its usual region to settle somewhere else. From its original location, what did it do?":"Emigrated","A population arrives to live in a new habitat. From the new habitat's perspective, what is this?":"Immigration","One animal disappears and many other populations change drastically. What term best describes its role?":"Keystone species","Which is an example of an adaptation?":"A stick insect resembling a twig","Which group contains only biotic desert factors?":"Cacti, lizards and bacteria","Why might a desert mouse feed after sunset?":"Cooler conditions help conserve water","Which trait helps a cactus survive drought?":"Water-storing stem with a waxy surface","Why can a hot desert become chilly after sunset?":"Little cloud cover and moisture retain less heat","How do large jackrabbit ears help in a hot desert?":"They release excess body heat","Which region best fits rich soil, grasses, bison and prairie dogs?":"Temperate grassland","Why can savannas support large herds of grazing animals?":"Abundant grasses provide food","Which feature helps a baobab during the dry season?":"Water stored in its trunk","Which plant form is well adapted to polar tundra?":"Low-growing shallow-rooted plants","Which distinction reliably separates the two tundra types?":"Polar is near the poles; alpine is at high elevation","What is the name for the frozen layer beneath seasonally thawed soil?":"Permafrost","Pine and spruce grow in a region with long cold winters. Which biome is it?":"Taiga","Which clue points to a temperate deciduous forest rather than taiga?":"Broadleaf trees shed leaves in autumn","Where do most rainforest animals live according to the chapter?":"Canopy","Which group is made of generally treeless or sparsely wooded land biomes?":"Tundra, desert, temperate grassland","Which habitat is marine rather than freshwater?":"Open ocean","What begins the usual energy pathway in a sunlit pond?":"Sunlight captured by algae","Which group consists only of marine abiotic factors?":"Temperature, depth and sunlight","Which layer is cold and below the thermocline?":"Deep zone","Why do some marine creatures occur only within particular temperature ranges?":"Their adaptations work best within those conditions","Which adaptation keeps seaweed from being swept off rocks?":"A holdfast","How can organisms survive near a dark hydrothermal vent?":"Some bacteria use chemical energy to support food webs","Where would a fish unable to tolerate changes in salinity be least suited?":"An estuary with fluctuating salt levels","A fish resembles floating brown algae. What advantage does that give it?":"Camouflage from predators","What supports many food webs in icy marine waters?":"Nutrient-supported plankton","How do oceans help supply rain on land?":"Water evaporates and later condenses and falls","What trait helps an animal survive in a fast rocky stream?":"A structure that grips onto rocks","Where are photosynthetic plankton likely to thrive away from shore in a lake?":"Open-water zone","Why is photosynthesis limited in the deep-water zone?":"Sunlight does not reach it","How does a wetland reduce flooding?":"It stores and absorbs excess water","Which habitat is dominated by reeds and grasses rather than trees?":"Marsh","How might decomposition cause some pond fish to die?":"Bacteria use dissolved oxygen needed by fish","Climograph 1: Which biome best matches this monthly climate pattern?":"Coniferous forest","Climograph 2: Which biome best matches this monthly climate pattern?":"Temperate deciduous forest","Climograph 3: Which biome best matches this monthly climate pattern?":"Desert","Climograph 4: Which biome best matches this monthly climate pattern?":"Temperate grassland","Climograph 5: Which biome best matches this monthly climate pattern?":"Tropical rainforest","Climograph 6: Which biome best matches this monthly climate pattern?":"Savanna","Climograph 7: Which biome best matches this monthly climate pattern?":"Polar tundra"}
      expected_science.update({"A forest has long rainy winters, short drier summers and mild temperatures. Which biome best matches?":"Temperate rainforest","Which collection best matches a temperate rainforest in the classroom slides?":"Conifers, ferns and salamanders","Which feature distinguishes tropical rainforest from temperate rainforest?":"Warmer conditions throughout the year","Why are wax-coated needles useful to a conifer?":"They limit water loss","What combination helps keep temperate grassland open?":"Fire, drought and grazing","A hiker climbs past the elevation where trees stop growing. Which biome may begin there?":"Alpine tundra"})
      expected_science.update({"Which once-living material counts as biotic according to the assigned reading?":"A fallen dead tree","A pond is home to a frog that eats insects. Which describes its niche?":"Eating insects and interacting with the pond food web","Two seedlings are crowded beneath a tree, and both need light. What interaction is occurring?":"Competition for sunlight","If a forest floor receives much less sunlight, which effect is most likely?":"Fewer plants may grow, reducing food for some animals","Two deserts have similar temperatures and low rainfall but different native animals. Why is this possible?":"Similar abiotic factors can support different species in different places","A bird starts migrating as autumn days become shorter. Which change is an abiotic signal?":"Reduced daylight","Why would a cactus be better suited to dry sandy soil than a marsh grass?":"It stores water and limits water loss","Which resources are used by a green plant to make sugar?":"Light energy, carbon dioxide and water","An icy region gets very little rain or snow. Why can it be a desert?":"Deserts are defined by low precipitation, not heat","Which adaptation helps a tundra mammal conserve body heat during winter?":"Growing thicker fur"})
      expected_science.update({"Sunshine warms the air. Which types of factors interact?":"Abiotic and abiotic","A frog lays eggs in pond water. Which types of factors interact?":"Biotic and abiotic","A wolf hunts a deer. Which types of factors interact?":"Biotic and biotic","A mushroom grows on a dead tree trunk. Which types of factors interact according to the reading?":"Biotic and biotic","A plant uses sunlight to make sugar. Which types of factors interact?":"Biotic and abiotic","Birds migrate when the weather grows colder. Which types of factors interact in this example?":"Biotic and abiotic","Rain falls on a bare rock. Which types of factors interact?":"Abiotic and abiotic","A bare rock breaks into mineral soil particles due to wind. Which factors are involved in this example?":"Abiotic and abiotic"})
      if prompt in expected_science:assert page.locator('[data-answer-id="0"]').inner_text()==expected_science[prompt],prompt
      if prompt.startswith('Climograph '):
       assert page.locator('.biome-climograph svg').is_visible()
       assert 'monthly temperatures Celsius' in page.locator('.biome-climograph svg').get_attribute('aria-label')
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
 assert page.url.endswith('index.html#archive')
 page.get_by_role('heading',name='Prior weeks',exact=True).wait_for(state='visible',timeout=15000)
 assert page.get_by_role('link',name='November 16–20 lessons',exact=True).is_visible()
 page.get_by_role('link',name='This week',exact=True).click()
 page.get_by_role('heading',name='December 14–18 · This week').wait_for(state='visible',timeout=15000)
 assert not errors,errors
 print('PASS: 750 item paths; mobile layout, navigation, scoring, retry, reveal, writing and storage.')
 b.close()
