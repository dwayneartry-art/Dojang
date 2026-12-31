# An old copy is saved on the phone and a new version is out: the page swaps itself to the new one, also while the welcome tour is open.
import asyncio,os,re,shutil,subprocess
from playwright.async_api import async_playwright
async def main():
    shutil.rmtree('/tmp/upd',ignore_errors=True);shutil.copytree('www','/tmp/upd')
    a=open('/tmp/upd/app.js').read().replace("location.protocol === 'https:'","true");open('/tmp/upd/app.js','w').write(a);old=open('/tmp/upd/sw.js').read()
    srv=subprocess.Popen(['python3','-m','http.server','8171','-d','/tmp/upd'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
    try:
        async with async_playwright() as p:
            b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=await b.new_context();g=await c.new_page();await g.goto('http://localhost:8171/');await g.wait_for_timeout(2500);print('tour open:',await g.locator('.tour').count())
            open('/tmp/upd/mascot.js','a').write('\nwindow.NEWVERSION=1;');open('/tmp/upd/sw.js','w').write(re.sub(r"dojang-\w+","dojang-next",old))
            await g.goto('http://localhost:8171/');await g.wait_for_timeout(3500);ok=await g.evaluate('window.NEWVERSION===1');print('new version showing by itself:',ok);assert ok;await b.close()
    finally:srv.kill()
asyncio.run(main())
