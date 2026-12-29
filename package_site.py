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
