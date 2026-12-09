import sys, asyncio
from playwright.sync_api import sync_playwright
url = 'file:///home/claude/bear-book/index.html?fast'
errs=[]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = b.new_context(**p.devices['iPad Pro 11 landscape'])
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: m.type=='error' and errs.append(m.text))
    pg.goto(url); pg.wait_for_timeout(500)
    pg.screenshot(path='/home/claude/shots/0cover.png')
    pg.tap('#btnStart')
    shot=1; steps=0; dragged=0
    def tapok():
        el = pg.query_selector('[data-ok="1"]')
        if el and el.is_visible():
            el.tap(); return True
        return False
    while steps < 400:
        steps+=1
        pg.wait_for_timeout(120)
        if pg.query_selector('#btnAgain'): break
        # gate pieces
        pieces = pg.query_selector_all('.obj[data-shape][data-home]:not([data-done])')
        if pieces:
            if dragged==0:
                pg.screenshot(path='/home/claude/shots/3gate.png')
            pc = pieces[0]; s = pc.get_attribute('data-shape')
            hole = pg.query_selector(f'.obj[data-shape="{s}"]:not([data-home])')
            a = pc.bounding_box(); h = hole.bounding_box()
            pg.mouse.move(a['x']+a['width']/2, a['y']+a['height']/2); pg.mouse.down()
            pg.mouse.move(h['x']+h['width']/2, h['y']+h['height']/2, steps=8); pg.mouse.up()
            dragged+=1; continue
        okc = pg.query_selector('[data-ok="1"]')
        if okc and okc.is_visible():
            tag = pg.evaluate("document.querySelector('[data-ok=\"1\"]').innerHTML.slice(0,40)")
            if shot<3 and 'petal' in pg.content() and shot==1:
                pg.screenshot(path='/home/claude/shots/1paint.png'); shot=2
            if shot==2 and 'wing' in tag:
                pg.screenshot(path='/home/claude/shots/2butterfly.png'); shot=3
            if shot==3 and 'class="card"' in tag:
                # tap one wrong first to test wrong path
                wrong = pg.query_selector('.obj.tap:not([data-ok])')
                if wrong: wrong.tap(force=True); pg.wait_for_timeout(100); wrong.tap(force=True); pg.wait_for_timeout(100)
                pg.screenshot(path='/home/claude/shots/4basket.png'); shot=4
            okc.tap(force=True)
    pg.wait_for_timeout(800)
    pg.screenshot(path='/home/claude/shots/5end.png')
    print('steps',steps,'dragged',dragged,'end', bool(pg.query_selector('#btnAgain')))
    print('save', pg.evaluate("JSON.stringify(window.__bear.SAVE)"))
    print('lines', pg.evaluate("window.__bear.SAID.size"))
    print('errors', errs)
    b.close()
