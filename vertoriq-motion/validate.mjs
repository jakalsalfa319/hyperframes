import fs from 'node:fs';
const b=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const errors=[];
if(!['MINT','TREKT','MotorCity','VERTORIQ'].includes(b.brand)) errors.push('Unknown brand');
if(typeof b.title!=='string'||!b.title.trim()) errors.push('Missing title');
for(const k of ['width','height','fps','durationSeconds']) if(!Number.isInteger(b[k])||b[k]<=0) errors.push('Invalid '+k);
if(!Array.isArray(b.scenes)||!b.scenes.length||b.scenes.some(s=>!Number.isFinite(s.seconds)||s.seconds<=0||typeof s.text!=='string')||Math.abs(b.scenes.reduce((n,s)=>n+s.seconds,0)-b.durationSeconds)>0.001) errors.push('Invalid scene timing');
if(b.status!=='draft') errors.push('Only draft briefs accepted');
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log('Brief metadata valid; rendering and asset review still required.');
