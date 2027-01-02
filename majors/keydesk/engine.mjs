export const format='keydesk-1';
const enc=new TextEncoder();
export function check(ok,msg){if(!ok)throw Error(msg)}
export function random(n){return crypto.getRandomValues(new Uint8Array(n))}
export function b64(bytes){
 let s='';
 for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));
 return btoa(s);
}
export function bytes(s){
 const binary=atob(s),out=new Uint8Array(binary.length);
 for(let i=0;i<out.length;i++)out[i]=binary.charCodeAt(i);
 return out;
}
async function key(pass,salt){
 check(typeof pass==='string'&&pass.trim().length>=12,'Use a passphrase of 12 or more characters.');
 const raw=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt},raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
export async function seal(value,pass){
 const salt=random(16),iv=random(12);
 const plain=enc.encode(JSON.stringify(value));
 check(plain.length<3400000,'Package too large.');
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(format)},await key(pass,salt),plain);
 return JSON.stringify({format,salt:b64(salt),iv:b64(iv),data:b64(new Uint8Array(data))});
}
export async function open(raw,pass){
 try{
  check(raw.length<5000000,'Size');
  const m=JSON.parse(raw);
  check(m.format===format&&bytes(m.iv).length===12&&bytes(m.salt).length===16,'Format');
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(m.iv),additionalData:enc.encode(format)},await key(pass,bytes(m.salt)),bytes(m.data));
  return JSON.parse(new TextDecoder().decode(plain));
 }catch{throw Error('Could not open. Check the passphrase and package.')}
}
export function password(){return b64(random(18)).replaceAll('/','_').replaceAll('+','-')}
export function valid(rows){
 check(Array.isArray(rows)&&rows.length<=500&&rows.every(r=>['site','user','secret'].every(k=>typeof r[k]==='string'&&r[k].trim()&&r[k].length<=200)),'Use 1–200 characters per field and up to 500 entries.');
 return rows;
}
export function add(rows,item){
 check(!rows.some(r=>r.site===item.site&&r.user===item.user),'Entry exists. Choose another account.');
 return valid([...rows,item]);
}
