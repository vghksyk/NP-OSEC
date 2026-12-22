const fs=require('fs'),vm=require('vm'),assert=require('assert');
const nodes={},saved={},errors=[];let now=0,interval,tones=0,download='';
class E{constructor(tag='div'){this.tagName=tag;this.children=[];this.hidden=false;this.value='';this.checked=false;this.style={};this.classList={add(){},remove(){},toggle(){}};this._text='';this.listeners={};this.disabled=false;}
 set textContent(v){this._text=String(v);this.children=[]}get textContent(){return this._text+this.children.map(c=>c.textContent).join(' ')}append(...x){this.children.push(...x)}replaceChildren(...x){this._text='';this.children=x}addEventListener(n,f){this.listeners[n]=f}setAttribute(){}focus(){}scrollIntoView(){}reset(){}remove(){}showModal(){this.open=true}close(){this.open=false}click(){if(this.tagName==='a')download=this.download;this.onclick?.()}querySelector(){return new E('form')}querySelectorAll(tag){return this.children.flatMap(c=>[...(c.tagName===tag?[c]:[]),...(c.querySelectorAll?.(tag)||[])])}get parentElement(){return this._parent??=new E()}}
const get=id=>nodes[id]??=new E();const doc={getElementById:get,createElement:t=>new E(t),body:new E()};
for(const [k,v] of Object.entries({track:'all',filter:'all',scope:'history',warning:'180'}))get(k).value=v;get('guided').checked=get('sound').checked=true;
const ctx={document:doc,console,location:{search:'',href:'https://example.test/detective.html'},URL,URLSearchParams,Blob,Date:class extends Date{static now(){return now}},setInterval:f=>(interval=f,1),clearInterval:()=>{},setTimeout:()=>1,clearTimeout:()=>{},localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},scrollTo(){},gtag(){},confirm:()=>true,navigator:{},prompt(){},AudioContext:class{constructor(){this.currentTime=0;this.destination={}}resume(){}createOscillator(){return{frequency:{},connect(g){return g},start(){tones++},stop(){}}}createGain(){return{gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}}}};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync('detective-bank.js','utf8'),ctx);vm.runInContext(fs.readFileSync('detective.js','utf8'),ctx);
const run=s=>vm.runInContext(s,ctx);
assert.equal(run('bank.length'),207);assert.equal(new Set(run('bank.map(c=>c.id)')).size,207);
assert.equal(get('caseList').children.length,207);
run("start(bank.find(c=>c.id==='CD01'))");
run("ask('什麼時候開始')");assert(get('conversation').textContent.includes('兩天前開始吐'));
run("ask('外星人')");assert(get('conversation').textContent.includes('不代表陰性'));
get('scope').value='exam';run("ask('vital signs')");assert(get('conversation').textContent.includes('78/46'));
get('conversation').children.at(-1).children.at(-1).click();assert(get('pins').textContent.includes('78/46'));
get('hint').click();assert(get('conversation').textContent.includes('導師'));
get('dx').value='Adrenal crisis';get('dxForm').onsubmit({preventDefault(){}});assert(get('askForm').hidden);assert(!get('management').hidden);get('plans').children[0].click();get('finish').click();assert(get('report').textContent.includes('符合參考診斷'));assert(get('report').textContent.includes('核心資料 2/'));assert(JSON.parse(saved['np-detective-v17-progress']).CD01.done);
run('openFeedback()');get('feedbackText').value='test';get('feedbackForm').onsubmit({preventDefault(){}});assert.equal(download,'NP_OSCE_CD01_feedback.txt');
get('guided').checked=false;run("start(bank.find(c=>c.id==='CD05'))");assert(get('hint').hidden&&get('options').hidden);
now=719000;interval();assert.equal(get('timer').textContent,'03:01');now=720000;interval();assert.equal(get('timer').textContent,'03:00');assert.equal(tones,1);interval();assert.equal(tones,1);now=900000;interval();assert.equal(tones,3);assert(!get('report').hidden);
let count=0,ambiguous=0;for(const c of ctx.DETECTIVE_CASES){for(const g of ['history','exam','tests'])for(const [i,a] of c[g].entries()){const m=ctx.matches(a[0],c[g]);assert(m.some(x=>x.i===i),c.id+' '+a[0]);count++;if(m.length>1)ambiguous++}}
console.log('PASS: 207 unique case IDs; '+count+' exact labels reachable ('+ambiguous+' duplicate label matches ask for clarification); semantic query, unknown, pin, hint, diagnosis, management, feedback download, progress, challenge mode and 03:00/expiry timer. DOM mock test (not real browser).');
