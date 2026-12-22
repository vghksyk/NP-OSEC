(() => {
  'use strict';
  const cases=window.NP_ANES_CASES||[],$=id=>document.getElementById(id);
  let c=null,i=0,answers=[],mode='real',timer=null,deadline=0,shown=false,finished=false,warned=false,audio=null;
  function el(tag,text,parent,cls=''){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;if(parent)parent.appendChild(n);return n;}
  function btn(text,fn,parent,cls=''){const b=el('button',text,parent,cls);b.type='button';b.onclick=fn;return b;}
  function audioReady(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;if(!audio)audio=new AC();if(audio.state==='suspended')audio.resume().catch(()=>{});return audio;}catch(e){return null;}}
  function ring(double=false){if(!$('bell').checked)return;const ctx=audioReady();if(!ctx)return;try{[0,...(double?[0.5]:[])].forEach((delay,idx)=>{const start=ctx.currentTime+delay,g=ctx.createGain();g.gain.setValueAtTime(0.0001,start);g.gain.exponentialRampToValueAtTime(0.18,start+0.015);g.gain.exponentialRampToValueAtTime(0.0001,start+0.45);g.connect(ctx.destination);const o=ctx.createOscillator();o.frequency.value=idx?700:820;o.connect(g);o.start(start);o.stop(start+0.46);});}catch(e){}}
  function sourceLinks(parent,ids){const list=c?.[4]?.sources;if(!list||!ids?.length)return;const box=el('details',null,parent,'references');el('summary','查核來源',box);for(const id of ids){const ref=list[id];if(!ref)continue;const a=el('a',ref.title,box);a.href=ref.url;a.target='_blank';a.rel='noopener noreferrer';}}
  function teaching(parent,q,includeAnswers=true){
    if(includeAnswers){const ul=el('ul',null,parent,'key-list');q[2].forEach(x=>el('li',x,ul));}
    if(q[3])el('p',q[3],parent,'notice warning');
    const meta=q[4];if(!meta)return;
    const why=el('div',null,parent,'reason');el('b','為什麼這樣判斷？',why);el('p',meta.reasoning,why);
    if(meta.pitfalls?.length){const p=el('div',null,parent,'pitfalls');el('b','常見失分／需要避免',p);const ul=el('ul',null,p);meta.pitfalls.forEach(x=>el('li',x,ul));}
    sourceLinks(parent,meta.sources);
  }
  function render(){
    shown=false;const q=c[3][i];$('stem').textContent=c[1];$('stage').textContent='階段 '+(i+1)+'／'+c[3].length;$('situation').textContent=q[0];$('question').textContent=q[1];$('answer').value='';$('feedback').replaceChildren();$('next').textContent=mode==='review'?'下一題 →':'提交並繼續';$('answer-label').hidden=mode==='review';
    if(mode==='review')teaching($('feedback'),q);
  }
  function tick(){
    if(finished||mode!=='real')return;
    const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));$('clock').textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
    if(left<=180&&left>0&&!warned){warned=true;$('clock').classList.add('warn');$('alert').textContent='考站剩 3 分鐘';ring();}
    if(left===0){$('alert').textContent='時間到';ring(true);if(i<c[3].length&&mode!=='review')answers[i]=$('answer').value;finish();}
  }
  function start(){
    clearInterval(timer);mode=$('mode').value;const value=$('pick').value;c=cases[value==='random'?Math.floor(Math.random()*cases.length):Number(value)];if(!c)return;
    i=0;answers=[];finished=false;warned=false;shown=false;audioReady();$('setup').hidden=true;$('report').hidden=true;$('run').hidden=false;$('clock').classList.remove('warn');$('alert').textContent='';
    const meta=c[4];$('origin').hidden=!meta;$('origin').textContent=meta?(meta.origin+' '+meta.reviewStatus):'';
    $('uncertainties').hidden=!meta?.uncertainties?.length;$('uncertainties').open=false;$('uncertainty-list').replaceChildren();(meta?.uncertainties||[]).forEach(x=>el('li',x,$('uncertainty-list')));
    if(mode==='real'){deadline=Date.now()+900000;tick();timer=setInterval(tick,1000);}else{$('clock').textContent='不限時';timer=null;}
    render();window.scrollTo({top:0,behavior:'smooth'});
  }
  function next(){
    if(finished||!c)return;
    if(mode==='training'&&!shown){answers[i]=$('answer').value;teaching($('feedback'),c[3][i]);shown=true;$('next').textContent='下一階段 →';return;}
    if(mode!=='review'&&!shown)answers[i]=$('answer').value;
    i++;if(i>=c[3].length)finish();else{render();$('situation').scrollIntoView({block:'start',behavior:'smooth'});}
  }
  function finish(){
    if(finished||!c)return;finished=true;clearInterval(timer);$('run').hidden=true;$('report').hidden=false;const r=$('report');r.replaceChildren();
    el('h2',c[0]+'｜'+(mode==='review'?'完整複習':'自評報告'),r);
    el('p','逐項對照後自行勾選；這是學習紀錄，不是正式口試分數或自動臨床評分。',r,'notice');
    if(c[4]){el('p',c[4].origin+' '+c[4].reviewStatus,r,'small');const a=el('a','閱讀本題完整參考說明（Markdown）',r);a.href='Anesthesia_2026_Graves_Reference.md';a.target='_blank';a.rel='noopener';}
    const controls=el('div',null,r,'actions');let expanded=false;btn('展開全部題目',e=>{expanded=!expanded;r.querySelectorAll('details.stage-report').forEach(d=>d.open=expanded);e.currentTarget.textContent=expanded?'收起全部題目':'展開全部題目';},controls,'secondary');
    const items=c[3].flatMap(q=>q[2]),checks=[];const score=el('div','自評 0／'+items.length,r,'score');score.id='self-score';const storageMessage=el('p','勾選後儲存於此瀏覽器，供弱項複習使用。',r,'small');storageMessage.setAttribute('role','status');
    function save(){score.textContent='自評 '+checks.filter(v=>v.checked).length+'／'+checks.length;try{localStorage.setItem('anes-weak-'+c[0],JSON.stringify(checks.map((v,k)=>({item:items[k],passed:v.checked}))));storageMessage.textContent='已儲存本題自評紀錄。';}catch(e){storageMessage.textContent='此瀏覽器無法儲存；本次自評僅保留在畫面，離開前請自行保留。';}}
    c[3].forEach((q,j)=>{
      const detail=el('details',null,r,'stage-report');el('summary',q[1],detail);el('p',q[0],detail,'small');
      if(mode!=='review'){el('b','你的回答',detail);el('p',answers[j]||'未作答',detail,'response');}
      q[2].forEach(item=>{const label=el('label',null,detail,'check-row'),check=el('input',null,label);check.type='checkbox';check.setAttribute('aria-label',item);checks.push(check);check.onchange=save;el('span',item,label);});teaching(detail,q,false);
    });
    const actions=el('div',null,r,'actions');const learn=el('a','麻醉科弱項複習',actions);learn.href='learning.html';btn('返回選題',()=>{$('report').hidden=true;$('setup').hidden=false;window.scrollTo({top:0,behavior:'smooth'});},actions,'secondary');window.scrollTo({top:0,behavior:'smooth'});
  }
  const random=el('option','Mystery 隨機',$('pick'));random.value='random';
  cases.forEach((x,j)=>{const option=el('option','案例 '+(j+1)+'｜'+x[2]+(x[4]?.shortTitle?'｜'+x[4].shortTitle:''),$('pick'));option.value=String(j);});$('pick').value='random';
  try{const id=new URLSearchParams(location.search).get('case'),selected=cases.findIndex(x=>x[4]?.id===id);if(selected>=0)$('pick').value=String(selected);}catch(e){}
  $('start').onclick=start;$('next').onclick=next;
})();
