"""Build the static site and a clean, standalone full-stack lab ZIP."""
from pathlib import Path
from shutil import copy2, copytree
from zipfile import ZipFile, ZIP_DEFLATED

site = Path('site')
site.mkdir()
for name in ('index.html', 'programs.html', 'catalog.json'):
    copy2(name, site)
for name in ('assets','practice','projects','lab/web'):
    copytree(name, site/name)
with ZipFile(site/'campus-help-desk.zip', 'w', ZIP_DEFLATED) as archive:
    for name in ('README.md','schema.sql','server.py','test_server.py','web/index.html',
                 'web/desk.css','web/desk.mjs','web/model.mjs','.gitignore'):
        archive.write(Path('lab')/name, 'campus-help-desk/'+name)

import json
registry=Path('majors/catalog.json')
destination=site/'majors'
destination.mkdir()
copy2(registry,destination)
seen=set()
for project,*metadata in json.loads(registry.read_text()):
    assert project.isalnum() and project not in seen and len(metadata)==4
    seen.add(project)
    root=Path('majors')/project
    files=['base.css','shared.mjs']
    if (root/'sw.js').is_file():
        files.append('desk.mjs')
    if project in ('classscan','eventgate'):
        files+=['jsQR.js','qrgen.js','qr-licenses.txt']
    if project=='studio':
        files+=['ai.mjs','model.mjs']
    if project in ('pest','sentiment'):
        files+=['ai.mjs','model.mjs','README.md']
    else:
        for required in ('README.md','test.mjs','engine.mjs'):
            assert (root/required).is_file()
    assert (root/'index.html').is_file() and (root/'app.mjs').is_file()
    copytree(root,destination/project)
    with ZipFile(destination/(project+'.zip'),'w',ZIP_DEFLATED) as archive:
        for file in files:
            source=Path('majors')/file
            copy2(source,destination/file)
            archive.write(source, 'projectforge-'+project+'/'+file)
        for source in root.rglob('*'):
            if source.is_file():
                archive.write(source,'projectforge-'+project+'/'+str(source.relative_to('majors')))

# Collect only runnable major projects and their shared dependencies.
from html import escape
with ZipFile(site/'projectforge-live.zip','w',ZIP_DEFLATED) as archive:
    links=[]
    for slug,name,*_ in json.loads(registry.read_text()):
        links.append(f'<li><a href="majors/{slug}/">{escape(name)}</a></li>')
    archive.writestr('projectforge/index.html','<!doctype html><meta charset="utf-8"><title>ProjectForge</title><h1>ProjectForge</h1><ol>'+''.join(links)+'</ol>')
    archive.writestr('projectforge/README.md',"""# ProjectForge

Run python3 -m http.server 8080 --bind 127.0.0.1 from this folder. Open http://127.0.0.1:8080/ to choose a project.
For student guides see majors/APP/README.md or majors/README.md for FieldLens and ReviewLab.
Those two AI labs and Cutroom download models on demand. Run node --test tests/*.test.mjs using Node 22.
Each app stores its own work in this browser. Unpack before running. Individual ZIP links refer to the hosted site.
""")
    for source in destination.rglob('*'):
        if source.is_file() and source.suffix!='.zip':
            archive.write(source,'projectforge/'+str(source.relative_to(site)))
    for name in ['ai.test.mjs','engineering.test.mjs']:
        archive.write(Path('tests')/name,'projectforge/tests/'+name)
