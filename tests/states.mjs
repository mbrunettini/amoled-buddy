// Test della logica JS con orologio controllato e DOM simulato.
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {runInNewContext} from 'node:vm';
const html=readFileSync(new URL('../simulator/index.html',import.meta.url),'utf8');
const js=html.split('<script>')[1].split('</script>')[0];
const elements={};
function element(){
  return {checked:true,style:{setProperty(){}},dataset:{},children:[],
    classList:{toggle(){}},append(child){this.children.push(child)},
    insertAdjacentHTML(_,text){
      const match=text.match(/id="([^"]*)" min=.*value="(.*?)"/);
      if(match)document.getElementById(match[1]).value=match[2];
    },
    getContext(){return new Proxy({},{get:()=>()=>{}})},
    getBoundingClientRect(){return {left:0,top:0,width:480,height:480}},
    setPointerCapture(){}};
}
const document={body:element(),addEventListener(){},querySelectorAll(){return []},
  createElement:element,getElementById:id=>elements[id]??=element()};
function scenarios(){
  const tick=n=>{for(let i=0;i<n;i++)frame(last+40)};
  const e={pointerId:1,button:0,clientX:400,clientY:100,preventDefault(){}};
  const press=()=>C.onpointerdown(e),release=()=>C.onpointerup(e);
  const tap=()=>{press();release()};
  const move=(X,Y)=>C.onpointermove({...e,clientX:X,clientY:Y});
  tick(4);move(100,300);assert(!gaze&&idle===0);
  tap();tick(4);assert(x>20&&y<0);tap();tick(8);assert.equal(m,1);
  tick(42);assert.equal(m,0);
  $('shake').onclick();tick(3);assert(dizzy);
  $('shake').onclick();tick(3);assert.equal(m,3);
  const before=anger;$('shake').onclick();assert(anger>before);
  tap();tick(2);assert.equal(m,0);
  $('right').onclick();tick(60);assert.equal(angle,90);
  press();move(80,400);tick(40);assert(x<0&&y>0&&!sleeping);
  move(400,100);tick(40);assert(x>0&&y<0&&!sleeping);release();
  press();move(402,101);tick(28);assert(sleeping);release();
  tap();tick(1);assert(!sleeping&&waking!==null);
  tick(65);assert.equal(waking,null);
  for(const i of [2,4]){
    $('moods').children[i].onclick();
    assert(Math.abs(end-t-(i===4?3:2))<1e-8);
    if(i===4){tick(24);assert(shape[1]>1.26)}
    tick(14);assert(shape[3]>.3);tick(25);assert(shape[3]<-.3);
    tick(24);assert.equal(m,0);
  }
  $('reset').onclick();tick(800);assert.equal(m,5);tick(220);assert(sleeping);
  console.log('OK: tocchi, rabbia, rotazione, trascinamento, sonno, risveglio ed espressioni');
}
runInNewContext(js+';\n('+scenarios.toString()+')()',{
  document,assert,console,performance:{now:()=>0},requestAnimationFrame(){},Path2D:class{}
},{timeout:5000,filename:'buddy-test.js'});

async function settingsScenarios(){
  const initial=currentConfig();
  const clone=data=>JSON.parse(JSON.stringify(data));
  assert.equal(Object.keys(settings).length,7);
  assert.equal(Object.values(settings).flatMap(Object.keys).length,27);
  const preset=clone(initial);
  for(const [section,fields] of Object.entries(settings)){
    for(const [key,[id,initial,min,max]] of Object.entries(fields)){
      preset[section][key]=id==='pick'?'#14C0DE':typeof initial==='boolean'?!initial:
        id==='min'?min:initial===max?min:max;
    }
  }
  const read=async text=>{
    const input=$('configFile');
    input.files=[{name:'buddy.json',text:async()=>text}];
    await input.onchange({target:input});
    assert.equal(input.value,'');
    assert.equal($('saveConfig').disabled,false);
  };
  await read(projectJSON);
  assert.deepEqual(currentConfig(),JSON.parse(projectJSON));
  applyConfig(initial);
  $('sleep').onclick();
  pause(true);
  await read(JSON.stringify(preset));
  assert.deepEqual(currentConfig(),preset);
  assert(sleeping&&paused);
  assert.equal($('pick').value,'#14c0de');
  assert.equal($('idle').disabled,true);
  assert.equal($('rise').disabled,true);
  assert.equal(period,preset.sleep.breathSeconds);
  assert.equal($('speedO').textContent,'180%');
  const broken=clone(preset);
  broken.blink.minBlinkSeconds=5;
  broken.blink.maxBlinkSeconds=2;
  for(const bad of ['{', 'null', JSON.stringify(broken),
    JSON.stringify({...initial,formatVersion:2}),JSON.stringify({...initial,extra:1}),
    JSON.stringify({...initial,appearance:{...initial.appearance,eyeColor:'red'}}),
    JSON.stringify({...initial,touch:{...initial.touch,doubleTapMs:351}}),
    JSON.stringify({...initial,sleep:{...initial.sleep,idleSeconds:301}}),
    JSON.stringify({...initial,audio:{enabled:1,volumePercent:50}}),
    JSON.stringify({...initial,audio:{enabled:true}})]){
    await read(bad);
    assert.deepEqual(currentConfig(),preset);
    assert(sleeping&&paused);
  }
  let saved='',closed=false;
  globalThis.showSaveFilePicker=async options=>{
    assert.equal(options.suggestedName,'buddy.json');
    return {name:'buddy.json',createWritable:async()=>({
      write:async text=>{saved=text},close:async()=>{closed=true}
    })};
  };
  await $('saveConfig').onclick();
  assert(closed);
  assert.deepEqual(JSON.parse(saved),preset);
  $('reset').onclick();
  assert.deepEqual(currentConfig(),initial);
  await read(saved);
  assert.deepEqual(currentConfig(),preset);
  globalThis.showSaveFilePicker=async()=>{throw {name:'AbortError'}};
  await $('saveConfig').onclick();
  assert.equal(configMessage.textContent,'Salvataggio annullato.');
  delete globalThis.showSaveFilePicker;
  let downloaded=false,blob;
  globalThis.URL={createObjectURL:b=>{blob=b;return 'blob:test'},revokeObjectURL(){}};
  document.createElement=()=>({click(){downloaded=this.download==='buddy.json'}});
  await $('saveConfig').onclick();
  assert(downloaded);
  assert.equal(await blob.text(),saved);
  console.log('OK: 27 impostazioni, importazione atomica, pausa, salvataggio e download');
}
await runInNewContext(js+';\n('+settingsScenarios.toString()+')()',{
  document,assert,console,performance:{now:()=>0},requestAnimationFrame(){},Path2D:class{},
  Blob,setTimeout:fn=>fn(),projectJSON:readFileSync(new URL('../buddy.json',import.meta.url),'utf8')
},{timeout:5000,filename:'buddy-config-test.js'});
