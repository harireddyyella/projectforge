export const app='pairchat';
export function check(ok,msg){if(!ok)throw Error(msg)}
export function text(v,max=2000){
 check(typeof v==='string'&&v.trim()&&v.length<=max,'Enter text up to '+max+' characters.');
 return v;
}
export function signal(raw,kind){
 let data;
 try{data=JSON.parse(raw)}catch{throw Error('Paste a complete connection code.')}
 check(data.app===app&&data.type===kind&&typeof data.sdp==='string'&&data.sdp.startsWith('v=0')&&data.sdp.length<32000,'Use a matching '+kind+' from the same app.');
 return {type:kind,sdp:data.sdp};
}
export function packet(obj){
 const raw=JSON.stringify(obj);
 check(new TextEncoder().encode(raw).length<=48000,'Message too large. Keep it under 48 KB.');
 return raw;
}
export function validate(m){
 check(Number.isSafeInteger(m.id)&&m.id>0&&['ack','chat'].includes(m.type),'Invalid message.');
 return m.type==='ack'?{type:'ack',id:m.id}:{type:'chat',id:m.id,body:text(m.body)};
}
