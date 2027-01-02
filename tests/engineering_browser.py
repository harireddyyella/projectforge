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
    page.goto(base+'?catalog=27#majors')
    page.wait_for_selector('.major-grid article')
    assert page.locator('.major-grid article').count()>=62
    count=page.locator('.major-grid article').count()
    page.click('main a[href="#roadmap"]')
    page.wait_for_selector('.request')
    assert page.locator('.request').count()==100
    assert page.locator('.request a[download]').count()>=52
    for number,slug in [(31,'eventgate'),(41,'classscan'),(33,'servicehub'),(34,'internhub'),(35,'vendorhub'),(46,'mealrelay'),(54,'civicdesk'),(8,'cardlab'),(9,'upilab'),(15,'retention'),(92,'pricepath'),(59,'waterlog'),(82,'meterlog'),(83,'airlog'),(87,'binwatch'),(88,'gpslog'),(89,'rfidlog'),(23,'paircode'),(32,'noterelay'),(38,'pairchat'),(64,'filepass'),(65,'lockbox'),(67,'keydesk'),(21,'drives'),(22,'mentors'),(24,'lessons'),(27,'parking'),(30,'hostel'),(51,'fitness'),(14,'scores'),(97,'mix'),(58,'collection'),(81,'irrigation'),(94,'harvest'),(50,'expenses'),(57,'grants'),(100,'query'),(77,'signins'),(43,'lost'),(49,'canteen'),(52,'grocery')]:
        row=page.locator('.request').nth(number-1)
        assert row.locator('a[download]').get_attribute('href')==f'majors/{slug}.zip'
    page.check('#onlyLive')
    assert page.locator('.request:visible').count()==page.locator('.request a[download]').count()
    with page.expect_download() as bundle:
        page.locator('a[href^="projectforge-live.zip"]').click()
    with ZipFile(bundle.value.path()) as z:
        assert z.testzip() is None and len([n for n in z.namelist() if n.endswith('/app.mjs')])==count
    page.click('main a[href="#majors"]')
    page.click('main a[href="#collection"]')
    page.wait_for_selector('.references article')
    assert page.locator('.references a[target=_blank]').evaluate_all("els=>els.map(e=>e.href)") == ["https://github.com/gaganmanku96/Finding-missing-person-using-AI","https://github.com/amberkakkar01/Health-Care-Chatbot","https://github.com/SamirPaulb/real-time-voice-translator","https://github.com/Vatshayan/Fake-News-Detection-Project","https://github.com/Vatshayan/Face-recognition-Attendance-System-Project","https://github.com/Vatshayan/Final-Year-Disease-Prediction-Project"]
    page.set_viewport_size({'width':390,'height':844})
    for summary in page.locator('.references summary').all():
        summary.click()
    assert page.locator('.references details[open]').count()==6
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.click('main a[href="#majors"]')
    page.wait_for_selector('.major-grid article')
    page.set_viewport_size({'width':1280,'height':800})
    for slug in ('eventgate','classscan'):
        page.set_viewport_size({'width':390,'height':844})
        page.goto(base+'majors/'+slug+'/')
        page.locator('[data-show="0"]').click()
        with page.expect_download() as dl:
            page.click('#png')
        png=dl.value.path().read_bytes()
        image={'name':'pass.png','mimeType':'image/png','buffer':png}
        page.set_input_files('#file',image)
        page.wait_for_function("document.querySelector('#notice').textContent.includes('Demo A')")
        page.set_input_files('#file',image)
        page.get_by_text('Already checked in',exact=False).wait_for()
        page.reload()
        page.wait_for_selector('#records .entry')
        assert 'Demo A · '+('Checked in' if slug=='eventgate' else 'On time') in page.inner_text('#records')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if slug=='eventgate':
            assert 'Waitlist' in page.inner_text('#records')
            page.once('dialog',lambda d:d.accept())
            page.locator('[data-remove="1"]').click()
            assert 'Demo C · Pending' in page.inner_text('#records')
        else:
            page.once('dialog',lambda d:d.accept())
            page.click('#close')
            page.check('#reuse')
            page.fill('#title','Second session')
            page.click('#create button')
            page.set_input_files('#file',image)
            page.get_by_text('different session',exact=False).wait_for()
            assert '1/1 present' in page.inner_text('#summary')
        with page.expect_download() as csv:
            page.click('#export')
        assert 'Demo A' in csv.value.path().read_text()
        page.goto(base+'?catalog=27#majors')
        with page.expect_download() as dl:
            page.locator(f'a[href="majors/{slug}.zip"]').click()
        with ZipFile(dl.value.path()) as z:
            assert z.testzip() is None
            for lib in ('jsQR.js','qrgen.js','qr-licenses.txt','test.mjs'):
                assert any(n.endswith('/'+lib) for n in z.namelist())
        print('Passed',slug,flush=True)
    for slug in ('paircode','noterelay','pairchat','filepass','lockbox','keydesk'):
        page.set_viewport_size({'width':390,'height':844})
        url=base+'majors/'+slug+'/'
        page.goto(url)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if slug in ('paircode','noterelay','pairchat'):
            guest=browser.new_page()
            guest.goto(url)
            page.click('#offer')
            page.wait_for_function("document.querySelector('#outgoing').value.length>0")
            guest.fill('#incoming',page.input_value('#outgoing'))
            guest.click('#join')
            guest.wait_for_function("document.querySelector('#outgoing').value.length>0")
            page.fill('#incoming',guest.input_value('#outgoing'))
            page.click('#finish')
            for peer in (guest,page):
                peer.wait_for_function("document.querySelector('#status').textContent==='Connected'",timeout=18000)
            if slug=='paircode':
                page.fill('#source','let test = 42')
                page.click('#pass')
                guest.wait_for_function("!document.querySelector('#source').readOnly")
                assert guest.input_value('#source')=='let test = 42'
                guest.fill('#source','let test = 77')
                page.wait_for_function("document.querySelector('#source').value==='let test = 77'")
            else:
                if slug=='noterelay':
                    page.fill('#title','Algorithms')
                page.fill('#body','Study at 4')
                page.click('#send')
                guest.get_by_text('Study at 4',exact=True).wait_for()
                if slug=='pairchat':
                    page.get_by_text('Delivered',exact=False).wait_for()
                    guest.fill('#body','Confirmed')
                    guest.click('#send')
                    page.get_by_text('Confirmed',exact=True).wait_for()
                else:
                    with guest.expect_download() as note:
                        guest.locator('#records button').click()
                    assert 'Study at 4' in note.value.path().read_text()
            guest.close()
        else:
            phrase='temporary sample phrase'
            page.fill('#pass',phrase)
            page.fill('#confirm',phrase)
            if slug=='keydesk':
                page.click('#unlock')
                page.fill('#site','Example')
                page.fill('#user','Student')
                page.click('#generate')
                secret=page.input_value('#secret')
                page.click('#add')
                page.locator('#records .entry').wait_for()
                page.click('#lock')
                page.fill('#pass',phrase+'wrong')
                page.click('#unlock')
                page.get_by_text('Could not open',exact=False).wait_for()
                page.fill('#pass',phrase)
                page.click('#unlock')
                page.get_by_text('Reveal',exact=True).click()
                assert len(secret)==24 and page.inner_text('#records code')==secret
            else:
                data=b'ProjectForge sample bytes\x00\xff'
                page.set_input_files('#source',{'name':'test.bin','mimeType':'application/octet-stream','buffer':data})
                if slug=='filepass':
                    with page.expect_download() as encrypted:
                        page.click('#seal')
                    page.reload()
                    page.locator('#outside details summary').click()
                    page.set_input_files('#package',encrypted.value.path())
                    trigger=page.locator('#restore')
                else:
                    page.fill('#alias','Demo')
                    page.click('#seal')
                    page.locator('#records .entry').wait_for()
                    page.reload()
                    trigger=page.get_by_text('Retrieve',exact=True)
                page.fill('#pass',phrase+'wrong')
                trigger.click()
                page.get_by_text('Could not open',exact=False).wait_for()
                page.fill('#pass',phrase)
                with page.expect_download() as restored:
                    trigger.click()
                assert restored.value.path().read_bytes()==data
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.goto(base+'?catalog=27#majors')
        with page.expect_download() as dl:
            page.locator(f'a[href="majors/{slug}.zip"]').click()
        with ZipFile(dl.value.path()) as z:
            assert z.testzip() is None and any(n.endswith('/test.mjs') for n in z.namelist())
        print('Passed',slug,flush=True)
    page.set_viewport_size({'width':1280,'height':800})
    page.goto(base+'majors/studio/?create=2')
    page.select_option('#mode','real')
    assert page.is_visible('#setup') and not page.is_visible('#generate')
    page.select_option('#mode','animation')
    page.fill('#seconds','3')
    for phrase,theme in [('Village with kites','village'),('Snowy mountain','mountains'),('Balloons at sunrise','balloon'),('Space rocket','space'),('Sailboat at sunset','ocean'),('Rainy city at night','city')]:
        page.fill('#idea',phrase)
        page.click('#generate')
        page.wait_for_function("theme=>document.querySelector('#clip').textContent.endsWith(' · '+theme)",arg=theme,timeout=10000)
        page.wait_for_function("Number(document.querySelector('#seek').value)>0.05")
        assert not page.inner_text('#error')
    page.click('#export')
    page.wait_for_selector('#save:visible',timeout=15000)
    with page.expect_download() as animation:
        page.click('#save')
    assert animation.value.path().stat().st_size>5000
    print('Passed six animated themes and prompt export',flush=True)
    page.click('#demo')
    page.fill('#command','trim 1 to 2, portrait, warm, add text "Campus"')
    page.click('#apply')
    assert page.input_value('#title')=='Campus'
    assert page.input_value('#look')=='Warm'
    page.click('#undo')
    assert page.input_value('#aspect')=='source'
    page.click('#apply')
    page.reload()
    page.click('#restore')
    assert page.input_value('#title')=='Campus'
    page.click('#export')
    page.wait_for_selector('#save:visible',timeout=15000)
    with page.expect_download() as sample:
        page.click('#save')
    assert sample.value.path().stat().st_size>3000
    page.set_input_files('#file',{'name':'campus.webm','mimeType':'video/webm','buffer':sample.value.path().read_bytes()})
    page.wait_for_function("!document.querySelector('#export').disabled")
    assert page.inner_text('#clip')=='campus.webm',page.inner_text('#error')
    assert page.locator('video').evaluate('v=>v.videoHeight>v.videoWidth')
    assert 0.4<float(page.input_value('#end'))<2.6
    # Generate a local test file with a silent audio track.
    import base64
    fixture=page.evaluate("""async()=>{
        const c=document.createElement('canvas'); c.width=320;c.height=180;
        const ctx=c.getContext('2d'),stream=c.captureStream(20),ac=new AudioContext();
        await ac.resume();
        const source=ac.createConstantSource(),out=ac.createMediaStreamDestination();
        source.offset.value=0; source.connect(out);source.start();
        stream.addTrack(out.stream.getAudioTracks()[0]);
        const rec=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8,opus'}),chunks=[];
        rec.ondataavailable=e=>chunks.push(e.data);
        const done=new Promise(r=>rec.onstop=r);
        rec.start();
        for(let i=0;i<38;i++){ctx.fillStyle=i%2?'blue':'red';ctx.fillRect(0,0,320,180);await new Promise(r=>setTimeout(r,50))}
        rec.stop();await done;await ac.close();
        const f=new FileReader(),ready=new Promise(r=>f.onload=()=>r(f.result));f.readAsDataURL(new Blob(chunks));return ready;
    }""")
    page.set_input_files('#file',{'name':'audio.webm','mimeType':'video/webm','buffer':base64.b64decode(fixture.split(',')[1])})
    page.wait_for_function("!document.querySelector('#export').disabled")
    assert page.inner_text('#clip')=='audio.webm',page.inner_text('#error')
    page.fill('#command','first 1 seconds, square')
    page.click('#apply')
    page.click('#export')
    page.wait_for_selector('#save:visible',timeout=15000)
    with page.expect_download() as result:
        page.click('#save')
    content=result.value.path().read_bytes()
    assert b'A_OPUS' in content and b'V_VP8' in content
    page.check('#mute')
    page.click('#export')
    page.wait_for_selector('#save:visible',timeout=15000)
    with page.expect_download() as silent:
        page.click('#save')
    assert b'A_OPUS' not in silent.value.path().read_bytes()
    page.set_viewport_size({'width':390,'height':844})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.goto(base+'?catalog=27#majors')
    with page.expect_download() as kit:
        page.locator('a[href="majors/studio.zip"]').click()
    with ZipFile(kit.value.path()) as z:
        assert z.testzip() is None and any(n.endswith('/model.mjs') for n in z.namelist())
    print('Passed Cutroom import, title, restore, crop and exports with and without audio',flush=True)
    for slug in ('servicehub','internhub','vendorhub','mealrelay','civicdesk','drives','mentors','lessons','parking','hostel','fitness'):
        page.goto(base+'majors/'+slug+'/')
        page.wait_for_selector('#metrics strong')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        workflows={"servicehub":["Book","Complete","Completed"],"internhub":["Apply","Shortlist","Shortlisted"],"vendorhub":["Add to cart","Checkout","Paid in simulation"],"mealrelay":["Reserve","Collect","Collected"],"civicdesk":["Assign","Resolve","Resolved"]}
        if slug in workflows:
            primary,step,expected=workflows[slug]
            page.locator('#records button[data-i="1"]').first.click()
            page.get_by_role('button',name=step,exact=True).click()
            assert expected in page.inner_text('#records'),page.inner_text('#error')
            page.fill('#p0','New campus sample')
            page.click('#submit')
            assert 'New campus sample' in page.inner_text('#records')
        elif slug=='drives':
            page.fill('#gpa','9')
            page.click('#profile button')
            assert page.get_by_role('button',name='Apply',exact=True).count()==2
            for label in ('Apply','Shortlist','Offer'):
                page.get_by_role('button',name=label,exact=True).first.click()
            expected='Offered'
        elif slug=='mentors':
            page.fill('#topics','SQL')
            page.click('#search button')
            assert 'Ravi' in page.locator('#records .entry').first.inner_text()
            for label in ('Request','Accept','Complete'):
                page.get_by_role('button',name=label,exact=True).first.click()
            expected='Completed'
        elif slug=='lessons':
            page.click('[data-id="1"][data-choice="1"]')
            page.check('#only')
            assert page.locator('#records .entry').count()==1
            page.get_by_role('button',name='Retry').click()
            page.click('[data-id="1"][data-choice="0"]')
            assert '50%' in page.inner_text('#metrics')
            expected='Correct'
        elif slug=='parking':
            assert page.input_value('#bay')=='A2'
            page.fill('#vehicle','CAR2')
            page.click('#submit')
            assert page.input_value('#bay')=='A3'
            page.click('button[data-id="1"]')
            assert page.input_value('#bay')=='A1'
            expected='CAR2'
        elif slug=='hostel':
            page.fill('#code','C303')
            page.click('#register button')
            page.fill('#issue','Desk repair')
            page.click('#submit')
            page.fill('#owner2','Team B')
            page.click('button[data-id="2"]')
            page.click('button[data-id="2"]')
            expected='C303 · Resolved'
        else:
            page.fill('#activity','Jog')
            page.click('#submit')
            page.get_by_role('button',name='Edit',exact=True).last.click()
            page.fill('#duration','45')
            page.click('#submit')
            expected='45 min'
        page.reload()
        page.wait_for_selector('#records .entry')
        assert expected in page.inner_text('#records'),page.inner_text('#error')
        with page.expect_download() as data:
            page.click('#export')
        assert data.value.path().stat().st_size>30
        page.goto(base+'?catalog=27#majors')
        with page.expect_download() as dl:
            page.locator(f'a[href="majors/{slug}.zip"]').click()
        with ZipFile(dl.value.path()) as z:
            assert z.testzip() is None and any(n.endswith('/test.mjs') for n in z.namelist())
        print('Passed',slug,flush=True)
    for slug in ('expenses','grants','lost','canteen','grocery','library','laundry'):
        page.set_viewport_size({'width':390,'height':844})
        page.goto(base+'majors/'+slug+'/')
        page.wait_for_selector('#metrics strong')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if slug=='expenses':
            page.select_option('#category','Travel')
            page.fill('#memo','Bus pass')
            page.fill('#value','37.95')
            page.click('#transaction button')
            page.get_by_text('Bus pass',exact=True).wait_for()
            page.select_option('#bucket','Travel')
            page.fill('#limit','30')
            page.click('#budget button.primary')
            page.get_by_text('Over by ₹7.95').wait_for()
            page.click('[data-id="4"]')
            page.wait_for_selector('[data-id="4"][data-void="true"]')
            assert 'Over by' not in page.inner_text('#chart')
            page.click('[data-id="4"]')
            page.get_by_text('Over by ₹7.95').wait_for()
        elif slug=='grants':
            page.select_option('#view','Matches')
            assert page.locator('#cards article').count()==2
            page.click('[data-id="1"][data-kind="submit"]')
            page.wait_for_selector('#error:not(:empty)')
            page.check('[data-award="1"][data-index="0"]')
            page.get_by_text('Documents ready · 1/2').wait_for()
            page.check('[data-award="1"][data-index="1"]')
            page.get_by_text('Documents ready · 2/2').wait_for()
            page.click('[data-id="1"][data-kind="submit"]')
            page.get_by_text('Reopen',exact=True).wait_for()
        elif slug=='lost':
            page.click('[data-kind="Rejected"]')
            page.click('#audit summary')
            page.click('[data-undo="0"]')
            page.click('[data-kind="Returned"]')
            page.get_by_text('No matching pairs.',exact=False).wait_for()
            page.fill('#item','Blue umbrella')
            page.fill('#place','Block C')
            page.click('#add button')
            page.get_by_text('All reports',exact=True).click()
            page.get_by_text('Lost #5 Blue umbrella',exact=False).wait_for()
        elif slug=='canteen':
            page.fill('#qty0','12')
            page.click('#cart button')
            page.wait_for_selector('#error:not(:empty)')
            page.fill('#qty0','0')
            page.fill('#qty1','2')
            page.fill('#qty4','1')
            page.click('#cart button')
            for action in ['Cooking','Ready','Collected']:
                page.click('[data-ticket="2"][data-action="'+action+'"]')
            page.get_by_text('#2 · C02 · Collected').wait_for()
        elif slug=='grocery':
            page.fill('#budget','100')
            page.click('#funds button')
            page.get_by_text('₹100',exact=True).wait_for()
            page.click('#buy')
            page.wait_for_selector('#error:not(:empty)')
            page.fill('#budget','450')
            page.click('#funds button')
            page.get_by_text('₹450',exact=True).wait_for()
            page.click('#buy')
            page.get_by_text('Rice · 3000 / 3000 g').wait_for()
        elif slug=='library':
            page.fill('#copy','X99')
            page.fill('#title','Compiler Design')
            page.click('#add button')
            page.click('[data-id="X99"][data-action="issue"]')
            page.wait_for_selector('[data-id="X99"][data-action="hold"]')
            page.fill('#member','S03')
            page.click('[data-id="X99"][data-action="hold"]')
            page.get_by_text('Hold queue · S03').wait_for()
            page.click('[data-id="X99"][data-action="renew"]')
            page.wait_for_selector('#error:not(:empty)')
            page.click('[data-id="X99"][data-action="return"]')
            page.get_by_text('Reserved for S03').wait_for()
        else:
            page.click('[data-ticket="1"]')
            page.get_by_text('#1 · Cancelled').wait_for()
            page.fill('#resident','R102')
            page.get_by_text('#2 · Booked').wait_for()
            page.click('[data-machine="B"][data-hour="9"]')
            page.wait_for_selector('#error:not(:empty)')
            page.click('[data-machine="C"][data-hour="12"]')
            page.get_by_text('#3 · Booked').wait_for()
        with page.expect_download() as report:
            page.click('#export')
        assert report.value.path().stat().st_size>50
        page.wait_for_function('navigator.serviceWorker.controller !== null',timeout=15000)
        page.context.set_offline(True)
        try:
            page.reload()
            page.wait_for_selector('#metrics strong',timeout=8000)
            if slug=='expenses':
                page.get_by_text('Over by ₹7.95').wait_for()
            elif slug=='grants':
                page.select_option('#view','Submitted')
                page.get_by_text('Sample · Computing Fellowship').wait_for()
            elif slug=='lost':
                page.get_by_text('All reports',exact=True).click()
                page.get_by_text('Lost #5 Blue umbrella',exact=False).wait_for()
            elif slug=='canteen':
                page.get_by_text('#2 · C02 · Collected').wait_for()
            elif slug=='grocery':
                page.get_by_text('Rice · 3000 / 3000 g').wait_for()
            elif slug=='library':
                page.get_by_text('Reserved for S03').wait_for()
            else:
                page.fill('#resident','R102')
                page.get_by_text('#3 · Booked').wait_for()
        finally:
            page.context.set_offline(False)
        page.goto(base+'?catalog=27#majors')
        with page.expect_download() as dl:
            page.locator(f'a[href="majors/{slug}.zip"]').click()
        with ZipFile(dl.value.path()) as z:
            assert z.testzip() is None
            for suffix in ('/desk.mjs','/sw.js','/README.md','/test.mjs'):
                assert any(n.endswith(suffix) for n in z.namelist())
        print('Passed offline workflow',slug,flush=True)
    page.set_viewport_size({'width':1280,'height':800})
    for slug,field,value,expected in [
        ('cardlab','a','70','Review cutoff 70%'),
        ('upilab','a','80','Review cutoff 80%'),
        ('retention','a','60','Review cutoff 60%'),
        ('pricepath','a','4','Lookback 4'),
        ('waterlog','a','5','pH range 5'),
        ('meterlog','a','15','Threshold 15%'),
        ('airlog','a','45','Threshold 45'),
        ('binwatch','a','90','Pickup at 90%'),
        ('gpslog','a','3','Radius 3 km'),
        ('rfidlog','a','8','Late after 8'),
        ('scores','d','5','5 neighbours'),
        ('mix','a','T4','Playlist for Cobalt'),
        ('collection','b','180','180 kg capacity'),
        ('irrigation','tank','500','500 L available'),
        ('harvest','rain','3000','Outside training range'),
        ('query','query','Top 2 by marks','LIMIT 2'),
        ('signins','threshold','4','Missed 1'),
        ('sales','horizon','6','6 weeks'),
        ('housing','area','4000','Outside the training range'),
        ('overlap','width','4','Phrase length · 4 words'),
        ('trace','target','999','not found'),
        ('resume','skills','Python, Kubernetes','kubernetes'),
        ('split','group','Trip 2026','Trip 2026'),
        ('movies','language','Telugu','Telugu'),
        ('routes','closed','R1 R3','No route'),
        ('stock','days','8','8 days'),
        ('campus','query','బస్సు','transport desk'),
        ('buildflow','workers','1','27 min'),
        ('signal','cutoff','100','100 Hz'),
        ('news','query','quasar nebula','No matching words'),
        ('condition','query','2.6,76,9.2','Overload'),
        ('timetable','days','4','Thu'),
        ('energy','rate','0','₹0')]:
        page.goto(base+'majors/'+slug+'/')
        page.wait_for_selector('#export')
        if slug=='gpslog':
            page.locator('#step').press('Home')
            assert '0 s ·' in page.inner_text('#position')
        if slug=='meterlog':
            page.set_input_files('#file',{'name':'meter.csv','mimeType':'text/csv','buffer':b'1,100,70\n2,100,60'})
            page.wait_for_function("document.querySelector('#data').value.startsWith('1,100,70')")
            page.click('button.primary')
            assert 'Review unexplained loss' in page.inner_text('#report')
        if slug=='scores':
            assert '79' in page.inner_text('#report .stats')
        if slug=='mix':
            assert page.locator('#report tbody tr').first.inner_text().startswith('T3')
        if slug=='collection':
            assert 'Larger truck needed' in page.inner_text('#report')
        if slug=='irrigation':
            page.locator('#elapsed').press('Home')
            assert '3200 L remaining' in page.inner_text('#progress')
        if slug=='harvest':
            page.locator('#tree > summary').click()
            assert page.locator('#report tr').count()==7
        if slug=='query':
            import sqlite3
            with page.expect_download() as script:
                page.click('#script')
            ddl,select=script.value.path().read_text().rsplit('SELECT ',1)
            db=sqlite3.connect(':memory:')
            db.executescript(ddl)
            assert db.execute('SELECT '+select).fetchall()==[('CSE',91),('ECE',86),('EEE',82)]
            db.close()
            page.select_option('#examples','Count by branch')
            assert 'COUNT(*)' in page.inner_text('#report')
        if slug=='signins':
            page.locator('#queue select').first.select_option('Investigate')
            page.reload()
            page.wait_for_selector('#queue select')
            assert page.locator('#queue select').first.input_value()=='Investigate'
        if slug=='sales':
            assert page.locator('#report details').count()==3
            with page.expect_download() as errors:
                page.click('#errors')
            assert len(errors.value.path().read_text().splitlines())==13
        if slug=='housing':
            assert page.locator('#report tr').count()==5
        if slug=='overlap':
            assert page.locator('mark').count()>=2
            page.select_option('#focus','0')
            assert page.locator('#evidence details').count()==1
            page.click('#evidence summary')
            assert 'Source word' in page.inner_text('#evidence')
        if slug=='trace':
            page.click('#next')
            assert '2 /' in page.inner_text('#step')
            page.click('#play')
            page.wait_for_function("document.querySelector('#seek').valueAsNumber > 2")
            page.click('#last')
            assert 'Search 11' in page.inner_text('#step')
            page.select_option('#algorithm','Heap')
        if slug=='resume':
            page.fill('#draft',page.input_value('#data')+' AWS Jenkins Kubernetes')
            page.click('button.primary')
            assert 'Revision' in page.inner_text('#report')
        if slug=='split':
            page.locator('[data-pay]').first.click()
            assert page.input_value('#paid')
        if slug=='movies':
            before=page.input_value('#data')
            page.locator('[data-rate]').first.click()
            assert before!=page.input_value('#data')
        if slug=='routes':
            page.click('#report summary')
            page.click('[data-close="R1"]')
            assert '11 min' in page.inner_text('#report')
            page.click('#reset')
            assert '7 min' in page.inner_text('#report')
        if slug=='stock':
            page.select_option('#policy','base')
            assert page.locator('#ledger tr').count()==11
            with page.expect_download() as grid:
                page.click('#grid')
            assert grid.value.path().stat().st_size>50
        if slug=='buildflow':
            page.fill('[name=failure]','compile')
            page.click('button.primary')
            assert 'Pipeline failed' in page.inner_text('#report')
            assert 'Blocked' in page.inner_text('#report')
            page.fill('[name=failure]','')
        if slug=='campus':
            page.fill('#query','quasar')
            page.click('button.primary')
            assert 'No matching entry' in page.inner_text('#report')
        if slug=='signal':
            assert page.locator('#report svg').count()==2
            with page.expect_download() as freq:
                page.click('#freq')
            assert len(freq.value.path().read_text().splitlines())==258
        if slug=='news':
            page.select_option('#filter','wrong')
            assert page.locator('#history .entry').count()==2
            page.select_option('#filter','review')
            assert page.locator('#history .entry').count()==1
            page.select_option('[name=features]','pairs')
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
        page.goto(base+'?catalog=27#majors')
        with page.expect_download() as dl:
            page.locator(f'a[href="majors/{slug}.zip"]').click()
        with ZipFile(dl.value.path()) as z:
            assert z.testzip() is None and any(n.endswith('/test.mjs') for n in z.namelist())
        print('Passed',slug,flush=True)
    browser.close()
