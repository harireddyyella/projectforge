export const $=id=>document.getElementById(id);
export const esc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const stats=pairs=>'<div class="stats">'+pairs.map(([name,value])=>'<div><small>'+name+'</small><strong>'+esc(value)+'</strong></div>').join('')+'</div>';
export function download(name,rows){
  const content=rows.map(row=>row.map(cell=>{
    if(typeof cell==='number'&&Number.isFinite(cell))return String(cell);
    let v=String(cell);
    if(/^\s*[=+@-]/.test(v))v="'"+v;
    return '"'+v.replaceAll('"','""')+'"';
  }).join(',')).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([content],{type:'text/csv'}));a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
export function setup(key,sample,compute,display){
  const f=$('inputs');
  function fill(data){for(const field of f.elements)if(field.name&&Object.hasOwn(data,field.name))field.value=data[field.name]}
  const note=$('notice');
  function dirty(){
    note.textContent='Changes pending. Run the analysis to update the results.';
    $('report').replaceChildren();$('error').textContent='';
  }
  function run(save){
    $('report').replaceChildren();$('error').textContent='';
    const values=Object.fromEntries(new FormData(f));
    try{
      display(compute(values));
      if(save){
        try{localStorage.setItem(key,JSON.stringify(values));note.textContent='Inputs saved in this browser.'}
        catch{note.textContent='Storage unavailable. Export results before leaving.'}
      }
    }catch(e){$('error').textContent=e.message;note.textContent='Correct the inputs and try again.'}
  }
  let saved;
  try{saved=JSON.parse(localStorage.getItem(key))}catch{}
  fill(saved||sample);
  note.textContent=saved?'Loaded your saved inputs.':'Using a fictional sample dataset.';
  f.oninput=dirty;
  f.onsubmit=e=>{e.preventDefault();run(true);if(innerWidth<920)$( $('error').textContent?'error':'report').scrollIntoView()};
  $('sample').onclick=()=>{fill(sample);run(false);note.textContent='Sample loaded. Run to save it.'};
  $('file').onchange=async e=>{
    const file=e.target.files[0];if(!file)return;
    if(file.size>100000){$('error').textContent='Select a CSV smaller than 100 KB.';return}
    try{$('data').value=await file.text();dirty()}catch{$('error').textContent='Could not read the file.'}
    e.target.value='';
  };
  run(false);
}
