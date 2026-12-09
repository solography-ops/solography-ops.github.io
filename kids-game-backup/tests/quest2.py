from playwright.sync_api import sync_playwright
import json
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(**p.devices['iPad Pro 11 landscape']).new_page()
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    pg.goto('file:///home/claude/bear-quest/index.html?fast'); pg.wait_for_timeout(500)
    pg.screenshot(path='/home/claude/shots/q0title.png')
    pg.tap('#tNew'); pg.wait_for_timeout(300)
    def stage_pt(tx,ty):
        box=pg.query_selector('#cv').bounding_box(); s=box['width']/1280
        return box['x']+(tx*64+32)*s, box['y']+(ty*64+32)*s
    def drain(n=40):
        for _ in range(n):
            pg.wait_for_timeout(60)
            if pg.is_visible('#dlg'): pg.click('#dlg', force=True); continue
            if pg.is_visible('#pz'): return 'pz'
        return None
    shots=set()
    def solve():
        k=0
        while pg.is_visible('#pz') and k<10:
            k+=1
            st=pg.evaluate("""()=>{const w=[...document.querySelectorAll('#pzWord .slot')].map(s=>s.textContent).join('');return w}""")
            # find needed letter via word from picture: use the hidden state: compute from data
            tiles=pg.query_selector_all('#pzTiles .tile:not(.used)')
            for t in tiles:
                before=pg.evaluate("document.querySelectorAll('#pzTiles .tile.used').length")
                t.click(force=True); pg.wait_for_timeout(80)
                if not pg.is_visible('#pz'): return
                after=pg.evaluate("document.querySelectorAll('#pzTiles .tile.used').length")
                if after>before: break
    def playmg():
        for _ in range(200):
            if not pg.query_selector('.overlay.mg'): return
            pcs=pg.query_selector_all('.overlay.mg [data-hx]:not([data-done])')
            if pcs:
                s=pcs[0].get_attribute('data-shape'); h=pg.query_selector(f'.overlay.mg [data-shape="{s}"]:not([data-hx])')
                a=pcs[0].bounding_box(); hb=h.bounding_box()
                pg.mouse.move(a['x']+a['width']/2,a['y']+a['height']/2); pg.mouse.down(); pg.mouse.move(hb['x']+hb['width']/2,hb['y']+hb['height']/2,steps=6); pg.mouse.up()
                pg.wait_for_timeout(150); continue
            it=pg.query_selector('.overlay.mg [data-word]')
            if it:
                w=it.get_attribute('data-word'); ch=pg.query_selector(f'.overlay.mg [data-letter="{w[0]}"]')
                a=it.bounding_box(); hb=ch.bounding_box()
                pg.mouse.move(a['x']+a['width']/2,a['y']+a['height']/2); pg.mouse.down(); pg.mouse.move(hb['x']+hb['width']/2,hb['y']+hb['height']/2,steps=6); pg.mouse.up()
                pg.wait_for_timeout(250); continue
            ok=pg.query_selector('.overlay.mg [data-ok="1"]')
            if ok:
                wrong=pg.query_selector('.overlay.mg .mgarea > div[style*="cursor: pointer"]:not([data-ok])')
                try:
                    if wrong and _ % 7==0: wrong.click(force=True); pg.wait_for_timeout(60)
                    ok.click(force=True)
                except Exception: pass
            pg.wait_for_timeout(100)
    def go_obj(oid):
        o=pg.evaluate(f"(()=>{{const o=window.__bq.objs().find(o=>o.id=='{oid}');return [o.x,o.y]}})()")
        x,y=stage_pt(*o); pg.mouse.click(x,y)
        for _ in range(80):
            pg.wait_for_timeout(80)
            if pg.is_visible('#dlg') or pg.is_visible('#pz'): break
        for _ in range(30):
            r=drain(5)
            if pg.is_visible('#pz'):
                if oid not in shots and len(shots)<3: pg.wait_for_timeout(200); pg.screenshot(path=f'/home/claude/shots/q_{oid}.png'); shots.add(oid)
                solve()
            mg=pg.query_selector('.overlay.mg')
            if mg:
                if oid not in shots: pg.wait_for_timeout(300); pg.screenshot(path=f'/home/claude/shots/m_{oid}.png'); shots.add(oid)
                playmg(); continue
            if not pg.is_visible('#dlg') and not pg.is_visible('#pz') and not pg.query_selector('.overlay.mg'):
                pg.wait_for_timeout(150)
                if not pg.is_visible('#dlg') and not pg.is_visible('#pz') and not pg.query_selector('.overlay.mg'): break
    drain(30)
    pg.screenshot(path='/home/claude/shots/q1village.png')
    for oid in ['cat','hat','dog','cup','bunny','pig']: go_obj(oid)
    print('village', json.dumps(pg.evaluate("window.__bq.S")))
    x,y=stage_pt(19,4); pg.mouse.click(x,y); pg.wait_for_timeout(2500); drain(20)
    pg.screenshot(path='/home/claude/shots/q2forest.png')
    for oid in ['s1','s2','s3','s4','bfly','sdoor']: go_obj(oid)
    x,y=stage_pt(19,4); pg.mouse.click(x,y); pg.wait_for_timeout(2500); drain(20)
    pg.screenshot(path='/home/claude/shots/q3tower.png')
    shots.discard('crow'); go_obj('crow')
    pg.wait_for_timeout(400); pg.screenshot(path='/home/claude/shots/q4clear.png')
    print('final', json.dumps(pg.evaluate("window.__bq.S")))
    print('lines', len(pg.evaluate("[...window.__bq.SAID]")))
    pg.evaluate("document.getElementById('cNext').click()"); pg.wait_for_timeout(1500); drain(20)
    pg.screenshot(path='/home/claude/shots/c2_harbor.png')
    for oid in ['c2_crow','c2_cake','c2_milk','c2_boat','c2_bell','c2_chef','c2_otter']: go_obj(oid)
    print('harbor', json.dumps(pg.evaluate("window.__bq.S.flags")))
    x,y=stage_pt(19,5); pg.mouse.click(x,y); pg.wait_for_timeout(2500); drain(20)
    pg.screenshot(path='/home/claude/shots/c2_beach.png')
    for oid in ['c2_sign','c2_sun','c2_crab','c2_box','c2_key','c2_turtle']: go_obj(oid)
    x,y=stage_pt(15,0); pg.mouse.click(x,y); pg.wait_for_timeout(3000); drain(20)
    pg.screenshot(path='/home/claude/shots/c2_cave.png')
    for oid in ['c2_parrot','c2_ccrab']: go_obj(oid)
    pg.wait_for_timeout(300); pg.screenshot(path='/home/claude/shots/c2_cave2.png')
    go_obj('c2_chest')
    pg.wait_for_timeout(500); pg.screenshot(path='/home/claude/shots/c2_clear.png')
    print('final', json.dumps(pg.evaluate("window.__bq.S")))
    pg.evaluate("document.getElementById('cBook').click()"); pg.wait_for_timeout(400); pg.screenshot(path='/home/claude/shots/c2_book.png')
    pg.evaluate("document.getElementById('bookClose').click()"); pg.evaluate("document.getElementById('cTitle').click()"); pg.wait_for_timeout(300)
    pg.evaluate("document.getElementById('tMini').click()"); pg.wait_for_timeout(300); pg.screenshot(path='/home/claude/shots/c2_menu.png')
    print('errors', errs)
    b.close()
