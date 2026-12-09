from playwright.sync_api import sync_playwright
import json, sys
def log(*a): print(*a, flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(**p.devices['iPad Pro 11 landscape']).new_page(); pg.set_default_timeout(5000); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/bear-quest/index.html?fast'); pg.wait_for_timeout(400)
    pg.evaluate("localStorage.setItem('bearquest_v1', JSON.stringify({screen:'village',x:7,y:6,done:{cat:1,dog:1,cup:1},words:['cat','dog','cup'],flags:{introDone:true}}))")
    pg.reload(); pg.wait_for_timeout(400); log('title', pg.is_visible('#tContinue'))
    pg.evaluate("document.getElementById('tContinue').click()"); pg.wait_for_timeout(500)
    pg.evaluate("void window.__bq.interact(window.__bq.objs().find(o=>o.id==='hat'))"); pg.wait_for_timeout(600); log('pz', pg.is_visible('#pz'))
    for i in range(4):
        pg.evaluate(f"document.querySelectorAll('#pzTiles .tile')[{i}]&&document.querySelectorAll('#pzTiles .tile')[{i}].click()"); pg.wait_for_timeout(100)
        if pg.evaluate("document.querySelectorAll('#pzWord .slot.blank').length")==0: break
    pg.evaluate("document.getElementById('hHome').click()"); pg.wait_for_timeout(300)
    log('saved hat:', json.loads(pg.evaluate("localStorage.getItem('bearquest_v1')"))['done'].get('hat'))
    pg.evaluate("document.getElementById('tContinue').click()"); pg.wait_for_timeout(800)
    for _ in range(10):
        if pg.is_visible('#dlg'): pg.evaluate("document.getElementById('dlg').click()"); pg.wait_for_timeout(200)
    log('gate after continue:', json.loads(pg.evaluate("localStorage.getItem('bearquest_v1')"))['flags'].get('gate'), errs)
    b.close()
