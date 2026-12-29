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
