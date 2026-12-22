'use strict';
const $=id=>document.getElementById(id), bank=window.DETECTIVE_CASES;
const tracks={internal:'🩺 內科',surgical:'🔪 外科',psychiatric:'🧠 精神科',pediatric:'🧸 兒科',anesthesia:'💉 麻醉科'};
const groups={history:'History',exam:'PE / MSE',tests:'Investigation'};
const norm=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
const shuffle=arr=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rules=[
['什麼時候','多久','起始','發作時間','開始','時間','onset','duration','last known well','最後正常'],
['既往病史','慢性病','過去病史','病史','past history','PMH'],
['用藥','服藥','藥物','medication','adherence','停藥'],
['發燒','畏寒','感染','fever','infection','chills'],
['誘因','trigger','precipitating'],
['呼吸喘','呼吸困難','dyspnea','喘','shortness of breath'],
['orthopnea','PND','端坐呼吸','平躺','夜間呼吸困難'],
['體重','weight','體重增加'],
['利尿劑','diuretic','lasix','furosemide'],
['吞嚥','bulbar','嗆咳','構音','說話','鼻音','dysphagia'],
['癲癇','seizure','epilepsy','抽搐'],
['發作持續','超過5分鐘','duration','持續時間','多久'],
['生命徵象','vital signs','vitals','血壓心跳','量血壓','血氧'],
['肺音','呼吸音','肺部聽診','肺部','breath sounds','auscultation'],
['心音','心臟聽診','心臟','heart sounds'],
['眼位','瞳孔','pupil','眼球'],
['神經學','神經','neurological','neuro exam'],
['咳嗽力量','cough strength','airway protection','分泌物清除'],
['腹部觸診','腹部','palpation'],
['腸音','bowel sounds'],
['意識','GCS','consciousness','mental status'],
['注意力','inattention','attention','定向感'],
['呼吸功','retraction','nasal flaring','work of breathing'],
['血糖','poc glucose','fingerstick','dextrostix','bedside glucose'],
['血清滲透壓','serum osmolality','osmolality'],
['FVC','肺活量','forced vital capacity'],
['NIF','negative inspiratory force','最大吸氣壓'],
['心電圖','ECG','EKG','12-lead ECG'],
['胸部X光','CXR','chest x ray'],
['尿液','urinalysis','尿液常規','尿液檢查'],
['乳酸','lactate'],['電解質','electrolytes','Na/K'],
['血球','CBC','complete blood count'],
['甲狀腺功能','TSH','free T4','thyroid function'],
['TOF','train of four','肌鬆監測'],
['用藥中斷','停藥','漏吃','adherence'],
['奶量','feeding','喝奶'],['尿量','urine output','尿布'],
['抗凝血','anticoagulant','抗凝藥'],
['心律不整','AF','atrial fibrillation'],
['肌無力','myasthenia gravis','MG','重症肌無力'],
['疼痛程度','痛幾分','pain score','程度'],
['腹痛','abdominal pain','肚子痛'],
['過敏','allergy','allergies']
].map(r=>r.map(norm));
const generic={
history:['家族史','職業','旅遊史','過敏史','症狀起始時間','既往病史','目前用藥','飲食及睡眠','抽菸飲酒','體重變化','疼痛程度'],
exam:['生命徵象','皮膚檢查','心音聽診','肺部聽診','腹部觸診','神經學檢查','瞳孔','末梢灌流','腸音'],
tests:['CBC','POC glucose','12-lead ECG','CXR','Urinalysis','Lactate','ABG','Electrolytes','TSH','BUN/Cr']};
function matches(q,arr){
 const n=norm(q);if(!n)return [];
 const exact=arr.map((a,i)=>({a,i})).filter(x=>norm(x.a[0])===n);
 if(exact.length)return exact;
 if(n.length<2)return [];
 const scores=arr.map((a,i)=>{const l=norm(a[0]);let score=0;
 if(l.includes(n)&&n.length>=2)score=8;
 if(n.includes(l)&&l.length>=3)score=9;
 const fragments=String(a[0]).split(/[／/、，,；;：:()（）？?\s]+/).map(norm).filter(x=>x.length>=2);
 if(fragments.some(f=>n===f || (f.length>=3&&n.includes(f))))score=Math.max(score,7);
 for(const r of rules){const hit=r.some(x=>n===x||(x.length>=3&&n.includes(x)));
 if(hit&&r.some(x=>l===x||(x.length>=2&&l.includes(x))))score=Math.max(score,6);}
 return {a,i,score};});
 const best=Math.max(0,...scores.map(x=>x.score));return best?scores.filter(x=>x.score===best):[];
}
const storageKey='np-detective-v17-progress';
let progress={};try{let data=JSON.parse(localStorage.getItem(storageKey)||'{}');if(data&&typeof data==='object'&&!Array.isArray(data))progress=data}catch(e){$('storageNote').textContent='此瀏覽器無法讀取進度；仍可練習。'}
let active=null,handle,toastHandle,audio,sharedId=new URLSearchParams(location.search).get('case');
function make(tag,txt,parent,cls){const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;if(parent)parent.append(n);return n}
function button(txt,parent,fn,cls){const b=make('button',txt,parent,cls);b.type='button';b.onclick=fn;return b}
function toast(s){$('toast').textContent=s;clearTimeout(toastHandle);toastHandle=setTimeout(()=>$('toast').textContent='',4500)}
function event(name,p={}){try{gtag('event',name,{app_build:'V1.7',mode:'detective',...p})}catch(e){}}
function visible(){const t=$('track').value,f=$('filter').value,q=$('search').value.trim().toUpperCase();return bank.filter(c=>(t==='all'||c.track===t)&&(!q||c.id.includes(q))&&(f==='all'||(f==='new'&&c.id.startsWith('CD'))||(f==='done'&&progress[c.id])||(f==='unfinished'&&!progress[c.id])))}
function lobby(){clearInterval(handle);active=null;$('room').hidden=$('report').hidden=true;$('lobby').hidden=false;renderCases();window.scrollTo(0,0)}
function renderCases(){let list=$('caseList');list.replaceChildren();$('doneCount').textContent=bank.filter(c=>progress[c.id]).length;const v=visible();$('random').disabled=!v.length;
 if(!v.length)make('p','沒有符合條件的案件。',list,'muted');
 for(const c of v){const b=button('',list,()=>start(c),'case');make('span',c.id+' ・ '+tracks[c.track],b,'caseid');make('span',progress[c.id]?'已完成':c.id.startsWith('CD')?'新增':'待看診',b,'status');make('strong',c.patient,b);make('small',c.chief,b);}
}
for(const id of ['track','filter','search'])$(id).addEventListener(id==='search'?'input':'change',renderCases);
$('random').onclick=()=>{const v=visible();if(v.length)start(v[Math.floor(Math.random()*v.length)])};
function bell(count){if(!active?.sound||!audio)return;try{for(let j=0;j<count;j++){let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+j*.26;o.frequency.value=780;g.gain.setValueAtTime(.10,t);g.gain.exponentialRampToValueAtTime(.001,t+.19);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.21)}}catch(e){}}
function start(c){clearInterval(handle);active={c,guided:$('guided').checked,sound:$('sound').checked,warning:+$('warning').value,deadline:Date.now()+900000,warned:false,asked:new Set(),pins:new Map(),plan:new Set(),hints:0,unmatched:0,dx:'',dd:'',locked:false,done:false};try{if(active.sound){audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume()}}catch(e){}
 $('lobby').hidden=$('report').hidden=true;$('room').hidden=false;$('diagnosisPanel').hidden=$('management').hidden=true;$('diagnosisPanel').querySelector('form').reset();$('conversation').replaceChildren();$('notes').value='';$('question').value='';$('scope').value='history';$('options').open=false;$('options').hidden=!active.guided;$('hint').hidden=!active.guided;$('hintNote').textContent='';$('diagnose').disabled=false;$('askForm').hidden=false;$('hint').disabled=false;$('roomMeta').textContent=c.id+' ｜ '+tracks[c.track]+' ｜ '+(active.guided?'練習模式':'正式挑戰');$('patient').textContent=c.patient;$('chief').textContent=c.chief;$('timer').parentElement.classList.remove('warn');
 bubble('病人／題本',c.chief);renderOptions();renderPins();counts();tick();handle=setInterval(tick,250);window.scrollTo(0,0);event('detective_start',{case_id:c.id,track:c.track,guided:active.guided?1:0});}
function tick(){if(!active||active.done)return;const n=Math.max(0,Math.ceil((active.deadline-Date.now())/1000));$('timer').textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');if(n<=active.warning&&!active.warned){active.warned=true;$('timer').parentElement.classList.add('warn');$('timerNote').textContent='時間提醒';if(n)bell(1)}else if(!active.warned)$('timerNote').textContent='剩餘時間';if(!n){bell(2);finish(true)}}
function bubble(who,txt,cls='',pin=null){const host=$('conversation'),div=make('div',null,host,'bubble '+cls);make('strong',who,div);make('span',txt,div);if(pin)button('📌 記到小抄',div,()=>{active.pins.set(pin.key,pin.text);renderPins();toast('已記入小抄')});host.scrollTop=host.scrollHeight;return div}
function counts(){$('counts').textContent='已取得 '+active.asked.size+' 項資料'}
function reveal(g,i){if(!active||active.locked||active.done)return;const x=active.c[g][i];if(!x)return;const k=g+':'+i;active.asked.add(k);bubble(g==='history'?'病人／代理人':'考官',x[1],'',{key:k,text:x[0]+'：'+x[1]});counts()}
function ask(q){if(!active||active.locked||active.done)return;const g=$('scope').value;let arr=active.c[g]||[];bubble('你 · '+groups[g],q,'mine');const found=matches(q,arr);
 if(found.length===1){reveal(g,found[0].i);return}if(found.length>1){const b=bubble('考官','問題可能涵蓋多個項目，請選擇你要確認的內容。');for(const x of found)button(x.a[0],b,()=>{if(active&&!active.locked){reveal(g,x.i);b.querySelectorAll('button').forEach(el=>el.disabled=true)}});return}
 active.unmatched++;bubble('考官','本題未提供此項資訊，或未能辨識你的問法。請換個問法／選擇正確類型。此訊息不代表陰性結果。');}
$('askForm').onsubmit=e=>{e.preventDefault();const q=$('question').value.trim();if(q){$('question').value='';ask(q)}};
function renderOptions(){const g=$('scope').value,host=$('optionList');host.replaceChildren();const items=active.c[g].map((x,i)=>({label:x[0],i}));const names=new Set(items.map(x=>norm(x.label)));for(const x of generic[g])if(!names.has(norm(x)))items.push({label:x,i:null});for(const x of shuffle(items))button(x.label,host,()=>{if(active.locked)return;bubble('你 · '+groups[g],x.label,'mine');if(x.i!=null)reveal(g,x.i);else askFallback()});}
function askFallback(){active.unmatched++;bubble('考官','本題未提供此項資料；不能視為正常或陰性。')}
$('scope').onchange=()=>{if(active)renderOptions()};
function renderPins(){let host=$('pins');host.replaceChildren();for(const [k,t] of active.pins){const p=make('div',t,host,'pin');button('移除',p,()=>{active.pins.delete(k);renderPins()})}}
$('hint').onclick=()=>{if(!active||!active.guided||active.locked)return;active.hints++;const missing=Object.keys(groups).filter(g=>active.c[g].some((x,i)=>x[2]&&!active.asked.has(g+':'+i)));const tips={history:'先回到時間軸、相關病史、藥物及伴隨症狀，思考還有哪些重要問題沒有問。',exam:'先評估生命徵象，再根據主訴與鑑別診斷選擇 focused PE / MSE。',tests:'想想哪些檢查能優先辨別危險病因，並確認床邊檢查及必要影像。'};const g=missing[(active.hints-1)%Math.max(1,missing.length)];bubble('導師',g?tips[g]:'現有核心資料已足夠進入推理。比較最可能與不可漏掉的 DD，再決定優先處置。','mentor');$('hintNote').textContent='已使用 '+active.hints+' 次提示；考後報告會記錄。'};
$('diagnose').onclick=()=>{$('diagnosisPanel').hidden=false;$('dx').focus();$('diagnosisPanel').scrollIntoView({block:'nearest',behavior:'smooth'})};$('cancelDx').onclick=()=>$('diagnosisPanel').hidden=true;
$('dxForm').onsubmit=e=>{e.preventDefault();if(!active||active.locked)return;active.dx=$('dx').value.trim();if(!active.dx)return;active.dd=$('dd').value.trim();active.locked=true;$('diagnosisPanel').hidden=true;$('askForm').hidden=$('options').hidden=true;$('hint').disabled=$('diagnose').disabled=true;$('management').hidden=false;$('plans').replaceChildren();for(const x of shuffle(active.c.plan.map((p,i)=>({p,i})))){const b=button(x.p[0],$('plans'),()=>{if(active.done)return;if(active.plan.has(x.i)){active.plan.delete(x.i);b.classList.remove('selected');b.setAttribute('aria-pressed','false')}else{active.plan.add(x.i);b.classList.add('selected');b.setAttribute('aria-pressed','true')}});b.setAttribute('aria-pressed','false')}$('management').scrollIntoView({block:'start',behavior:'smooth'})};
$('finish').onclick=()=>finish(false);
function dxStatus(c,dx){if(!dx)return '未作答';const n=norm(dx);const accepted=[c.dx,...(c.dx_aliases||[])].map(norm);return accepted.includes(n)?'符合參考診斷':'需人工比對同義詞／診斷內容';}
function finish(timeup){if(!active||active.done)return;active.done=true;clearInterval(handle);let a=active,c=a.c;if(!a.locked){a.dx=$('dx').value.trim();a.dd=$('dd').value.trim()}let r=$('report');r.replaceChildren();$('room').hidden=true;r.hidden=false;
 const core=Object.keys(groups).flatMap(g=>c[g].map((x,i)=>({g,x,i}))).filter(x=>x.x[2]);const hits=core.filter(x=>a.asked.has(x.g+':'+x.i)).length;const mp=c.plan.filter(x=>x[1]).length;const mh=c.plan.filter((x,i)=>x[1]&&a.plan.has(i)).length;
 const top=make('section',null,r,'panel');make('div',c.id+' ｜ '+tracks[c.track],top,'muted');make('h1',timeup?'時間到｜考後回顧':'案件完成｜考後回顧',top);make('p','參考核心診斷：'+c.dx,top,'score');make('p','你的診斷：'+(a.dx||'未作答')+' ｜ '+dxStatus(c,a.dx),top);make('p','我的 DD：'+(a.dd||'未填寫'),top);make('p','核心資料 '+hits+'/'+core.length+' ｜ Management '+mh+'/'+mp+' ｜ 導師提示 '+a.hints+' 次 ｜ 未辨識 '+a.unmatched+' 次',top);make('p','這是練習資料取得與處置勾選統計，不是正式 OSCE 合格判定；自由診斷及未辨識輸入須人工比對。',top,'notice');
 const act=make('div',null,top,'actions');button('返回候診區',act,lobby,'primary');button('再練一次',act,()=>start(c));button('分享案件',act,share);button('題庫回報',act,openFeedback);
 const grid=make('div',null,r,'reportgrid');for(const g of Object.keys(groups)){const p=make('section',null,grid,'panel');make('h2',groups[g],p);c[g].forEach((x,i)=>{const seen=a.asked.has(g+':'+i),d=make('div',null,p,'reportitem');make('span',seen?'✓ 已取得':x[2]?'! 核心未取得':'未取得',d,'tag '+(seen?'good':x[2]?'missed':''));make('strong',' '+x[0],d);make('p',x[1],d)})}
 const p=make('section',null,grid,'panel');make('h2','Management',p);c.plan.forEach((x,i)=>{const selected=a.plan.has(i);let d=make('div',null,p,'reportitem');make('span',x[1]?(selected?'✓ 已選核心':'! 漏選核心'):(selected?'! 選到非核心':'非核心／干擾'),d,'tag '+(x[1]===+selected?'good':'missed'));make('p',x[0],d)});
 const q=make('section',null,r,'panel');make('h2','不可漏掉 / Teaching pearls',q);for(const x of [...(c.critical||[]),...(c.pearls||[])])make('p','• '+x,q);make('p',c.origin||'',q,'muted');if(c.source){const link=make('a','病例教學參考來源',q);link.href=c.source;link.target='_blank';link.rel='noopener noreferrer'}const n=make('section',null,r,'panel');make('h2','我的 Scratchpad',n);for(const t of a.pins.values())make('p',t,n);make('p',$('notes').value||'未填寫筆記',n);
 progress[c.id]={done:true,at:Date.now()};try{localStorage.setItem(storageKey,JSON.stringify(progress))}catch(e){toast('無法儲存本機進度，仍可查看本次報告')};event('detective_finish',{case_id:c.id,track:c.track,timeup:timeup?1:0,core_hits:hits,core_total:core.length,management_hits:mh,hints:a.hints});window.scrollTo(0,0)}
function share(){if(!active)return;const u=new URL(location.href);u.search='';u.hash='';u.searchParams.set('case',active.c.id);const s=u.href;if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(s).then(()=>toast('已複製案件連結（不含答案）')).catch(()=>prompt('複製案件連結',s));else prompt('複製案件連結',s)}
$('share').onclick=share;$('leave').onclick=()=>{if(confirm('離開會結束本次練習，不保留作答。確定離開？'))lobby()};
function openFeedback(){if(!active)return;$('feedbackCase').textContent='案件 '+active.c.id;$('feedbackForm').reset();$('feedbackDialog').showModal()}
$('feedback').onclick=openFeedback;$('cancelFeedback').onclick=()=>$('feedbackDialog').close();
$('feedbackForm').onsubmit=e=>{e.preventDefault();const txt=$('feedbackText').value.trim();if(!txt)return;const report=['NP OSCE Leader V1.7 題庫回報','案件：'+active.c.id,'類型：'+$('feedbackType').value,'描述：'+txt,'日期：'+new Date().toISOString()].join('\n');let a=document.createElement('a'),u=URL.createObjectURL(new Blob(['\ufeff'+report],{type:'text/plain;charset=utf-8'}));a.href=u;a.download='NP_OSCE_'+active.c.id+'_feedback.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);$('feedbackDialog').close();toast('已產生回報檔，請自行轉交開發者。未自動送出。')};
if(sharedId){const c=bank.find(c=>c.id===sharedId);if(c){$('search').value=c.id;$('sharedNotice').textContent='朋友分享的案件 '+c.id+'，點選即開始。'}else $('sharedNotice').textContent='分享連結的案件不存在。'}
renderCases();
