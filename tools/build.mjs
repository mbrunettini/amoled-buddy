import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {strict as assert} from 'node:assert';
import {Script} from 'node:vm';
const path = name => fileURLToPath(new URL('../'+name,import.meta.url));
let html=readFileSync(path('src/buddy.html'),'utf8');
const settings=JSON.parse(readFileSync(path('tools/settings.json'),'utf8'));
assert.equal(html.split('@@settings@@').length,2);
html=html.replace('@@settings@@',JSON.stringify(settings));
for(const [id,file] of Object.entries({soundData:'Buddy-russare-4s.wav',yawnData:'Buddy-sbadiglio-2.5s.wav'})){
  const wav=readFileSync(path('assets/audio/'+file));
  assert.equal(wav.toString('ascii',8,12),'WAVE',file);
  const marker='@@'+id+'@@';
  assert.equal(html.split(marker).length,2,'Segnaposto mancante o duplicato '+marker);
  html=html.replace(marker,wav.toString('base64'));
}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert(scripts.length);
for(const [,js] of scripts)new Script(js);
const output=path('simulator/index.html');
if(process.argv.includes('--check')){
  assert(readFileSync(output,'utf8')===html,'HTML non aggiornato. Esegui node tools/build.mjs');
  console.log('HTML e audio coerenti. Sintassi JS valida.');
}else{
  mkdirSync(path('simulator'),{recursive:true});
  writeFileSync(output,html);
  console.log('Creato simulator/index.html');
}
