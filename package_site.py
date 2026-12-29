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

for project in ('pest','sentiment'):
    destination=site/'majors'
    copytree(Path('majors')/project,destination/project)
    with ZipFile(destination/(project+'.zip'),'w',ZIP_DEFLATED) as archive:
        for file in ['ai.mjs','base.css','shared.mjs','model.mjs','README.md',
                     project+'/app.mjs',project+'/index.html']:
            source=Path('majors')/file
            copy2(source,destination/file)
            archive.write(source, 'projectforge-'+project+'/'+file)
