from playwright.sync_api import sync_playwright
import time
base='https://snacks-reading.github.io/Learn-with-Ry2/'
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844})
 last=None
 for i in range(8):
  try:
   nonce=str(int(time.time()))
   response=page.goto(base+'teacher-guides.html?verify='+nonce+'#science',wait_until='domcontentloaded',timeout=15000)
   print('Direct guide:',response.status,page.title(),page.url,flush=True)
   page.locator('.topic').first.wait_for(timeout=4000);assert page.locator('.topic').count()==64
   response=page.goto(base+'december-14-review.html?guideVerification='+nonce,wait_until='domcontentloaded',timeout=15000)
   print('Weekly:',response.status,page.title(),page.url,flush=True)
   print('Links:',page.locator('a').all_text_contents(),flush=True)
   page.get_by_role('link',name='Start teacher study guides (Science & Ancient India)').click(timeout=4000)
   page.locator('.topic').first.wait_for(timeout=4000)
   assert page.locator('.topic').count()==64
   assert page.locator('.chart svg').count()==1
   page.locator('[data-mode=cards]').click();assert page.locator('details').count()==64
   page.get_by_role('button',name='Social Studies',exact=True).click();assert page.locator('.topic').count()==35
   assert page.locator('.map svg').count()==2
   page.locator('[data-mode=cards]').click();assert page.locator('details').count()==35
   page.get_by_role('link',name='Weekly review and prior practice').click()
   page.get_by_role('button',name='Science',exact=True).click()
   assert page.locator('#panel h3').count()==97
   page.get_by_role('button',name='Social Studies',exact=True).click()
   assert page.locator('#panel h3').count()==143
   print('LIVE PASS: Guide 64 Science / 35 Social Studies; cards, chart, maps and original banks 97/143 verified.',flush=True)
   break
  except Exception as e:
   last=e;print('Waiting for live deployment:',str(e)[:250],flush=True);time.sleep(8)
 else:raise AssertionError(str(last))
 b.close()
