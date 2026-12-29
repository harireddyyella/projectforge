"""Exercise the deployed files with Chrome on desktop and mobile."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
from zipfile import ZipFile
import sys

if len(sys.argv)>1:
    base=sys.argv[1]
else:
    http=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
    Thread(target=http.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{http.server_port}/site/'
with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome')
    page=browser.new_page()
    page.goto(base+'?catalog=5#majors')
    page.wait_for_selector('.major-grid article')
    assert page.locator('.major-grid article').count()>=5
    for slug,field,value,expected in [
        ('condition','query','2.6,76,9.2','Overload'),
        ('timetable','days','4','Thu'),
        ('energy','rate','0','₹0')]:
        page.goto(base+'majors/'+slug+'/')
        page.wait_for_selector('#export')
        page.fill('#'+field,value)
        page.click('button.primary')
        assert expected in page.inner_text('#report')
        saved_rows=page.input_value("#data")
        page.reload()
        page.wait_for_selector('#export')
        assert page.input_value('#'+field)==value
        assert page.input_value('#data')==saved_rows
        with page.expect_download() as dl:
            page.click('#export')
        assert dl.value.path().stat().st_size>30
        page.fill('#data','invalid')
        page.click('button.primary')
        assert page.inner_text('#error') and not page.inner_text('#report')
        page.click('#sample')
        page.wait_for_selector('#export')
        page.set_viewport_size({'width':390,'height':844})
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.set_viewport_size({'width':1300,'height':850})
        page.goto(base+'?catalog=5#majors')
        with page.expect_download() as dl:
            page.locator(f'a[href="majors/{slug}.zip"]').click()
        with ZipFile(dl.value.path()) as z:
            assert z.testzip() is None and any(n.endswith('/test.mjs') for n in z.namelist())
        print('Passed',slug,flush=True)
    browser.close()
