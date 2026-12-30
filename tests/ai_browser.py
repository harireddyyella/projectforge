"""Integration tests with actual model downloads. No user photos or camera required."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

http = ThreadingHTTPServer(('127.0.0.1', 0),SimpleHTTPRequestHandler)
Thread(target=http.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{http.server_port}/site/majors/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
    page=browser.new_page()
    page.on('pageerror',lambda error:print(str(error),flush=True))
    page.on('console',lambda message:print(message.text[:200],flush=True))
    def infer():
        page.click('#analyse')
        page.wait_for_function("document.querySelector('#error').textContent || document.querySelector('#status').textContent.match(/complete|Analysed/)",timeout=330000)
        error=page.inner_text('#error')
        assert not error,error
        print(page.inner_text('#output'),flush=True)

    page.goto(base+'sentiment/')
    infer()
    assert page.locator('.entry').count()==4
    assert 'POSITIVE' in page.locator('.tag').first.inner_text()
    assert 'NEGATIVE' in page.locator('.tag').nth(1).inner_text()
    page.click('#save')
    page.reload()
    page.click('#restore')
    assert page.locator('.entry').count()==4
    page.goto(base+'pest/')
    # A synthetic frame checks the processing path only, never biological accuracy.
    page.set_content('<body style="background:#387642"><h1>Sample frame</h1></body>')
    frame=page.screenshot()
    page.goto(base+'pest/')
    page.click('#camera')
    page.click('#capture')
    page.wait_for_selector('#preview')
    assert not page.is_visible('#video')
    page.set_input_files('#file',{'name':'sample.png','mimeType':'image/png','buffer':frame})
    page.wait_for_function("document.querySelector('#preview').width > 0")
    infer()
    assert page.locator('.bar').count()==5
    page.click('#save')
    page.reload()
    assert page.locator('#history .entry').count()==1
    page.goto(base+'studio/')
    page.click('#search button')
    page.wait_for_function("document.querySelector('#error').textContent || document.querySelectorAll('#matches button').length===3",timeout=400000)
    assert not page.inner_text('#error'),page.inner_text('#error')
    page.locator('#matches button').last.click()
    assert float(page.input_value('#seek'))>0
    print('Passed CLIP frame search',flush=True)
    page.fill('#idea','a metropolis with office towers and bright lights')
    page.click('#generate')
    page.wait_for_function("document.querySelector('#creationStatus').textContent.includes('AI theme match') || document.querySelector('#error').textContent",timeout=240000)
    assert not page.inner_text('#error'),page.inner_text('#error')
    assert 'city' in page.inner_text('#clip')
    print('Passed MiniLM scene selection',flush=True)
    browser.close()
http.shutdown()
