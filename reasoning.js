/* Post-station reasoning workspace. No network requests and no text analytics. */
(() => {
  'use strict';
  const PREFIX = 'np-osce-reasoning-v1:';
  const TYPES = {support:'＋ 支持',against:'－ 不支持／解釋不足',pending:'？ 待確認',core:'◇ 原題核心資料'};
  const SOURCE_NAMES = {history:'History',exam:'PE / MSE',tests:'Investigation'};
  const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  let active=null, observer=null, drawFrame=0;

  function el(tag, text, cls, parent) {
    const n=document.createElement(tag);
    if(text!==undefined && text!==null) n.textContent=text;
    if(cls) n.className=cls;
    if(parent) parent.appendChild(n);
    return n;
  }
  function button(label, handler, parent, cls='') {
    const b=el('button',label,cls,parent); b.type='button'; b.onclick=handler; return b;
  }
  function announce(text,error=false) {
    const n=document.getElementById('r-status');
    if(n) {n.textContent=text;n.classList.toggle('r-error',error);}
  }
  function loadDraft(id) {
    try {
      const data=JSON.parse(localStorage.getItem(PREFIX+id)||'null');
      if(!data || data.version!==1 || data.caseId!==id || !data.diagnoses || typeof data.diagnoses!=='object') return {version:1,caseId:id,diagnoses:{},reflection:''};
      const clean={version:1,caseId:id,diagnoses:Object.create(null),reflection:typeof data.reflection==='string'?data.reflection.slice(0,3000):'',firstThought:typeof data.firstThought==='string'?data.firstThought.slice(0,3000):''};
      for(const [dx,d] of Object.entries(data.diagnoses).slice(0,50)){
        if(!d||typeof d!=='object'||dx.length>200)continue;
        const entry={summary:typeof d.summary==='string'?d.summary.slice(0,3000):'',links:Object.create(null)};
        for(const [key,l] of Object.entries(d.links&&typeof d.links==='object'?d.links:{})){
          if(!l||!['support','against','pending'].includes(l.type)||!/^(patient|chief|(?:history|exam|tests):\d+)$/.test(key))continue;
          entry.links[key]={type:l.type,why:typeof l.why==='string'?l.why.slice(0,3000):''};
        }
        clean.diagnoses[dx]=entry;
      }
      return clean;
    } catch(e) {return {version:1,caseId:id,diagnoses:{},reflection:'',readError:true};}
  }
  function save() {
    active.draft.updatedAt=new Date().toISOString();
    try {
      localStorage.setItem(PREFIX+active.c.id,JSON.stringify(active.draft));
      announce('已儲存於此瀏覽器；推理文字不會傳送至 GA4。'); return true;
    } catch(e) {announce('此瀏覽器無法儲存，請先下載推理紀錄以保留內容。',true);return false;}
  }
  function currentDraft(create=false) {
    const key=active.dx;
    if(!own(active.draft.diagnoses,key) && create) {
      Object.defineProperty(active.draft.diagnoses,key,{value:{links:{},summary:''},enumerable:true,writable:true,configurable:true});
    }
    return own(active.draft.diagnoses,key)?active.draft.diagnoses[key]:{links:{},summary:''};
  }
  function getFacts(c,snapshot) {
    const facts=[{id:'patient',label:'病人基本資料',value:c.patient,group:'history',core:false,seen:true},
      {id:'chief',label:'主訴',value:c.chief,group:'history',core:false,seen:true}];
    for(const group of ['history','exam','tests']) {
      (c[group]||[]).forEach((x,i)=>facts.push({id:group+':'+i,label:String(x[0]),value:String(x[1]),group,core:!!x[2],seen:snapshot.mode==='review'||(snapshot.asked?.[group]||[]).includes(i)}));
    }
    return facts;
  }
  function reference() {
    const pack=window.NP_REASONING_REFERENCES?.[active.c.id];
    const key=active.dx===active.c.dx?'primary':active.dx;
    return pack?.diagnoses&&own(pack.diagnoses,key)?pack.diagnoses[key]:null;
  }
  function links() {
    if(active.view==='mine') return Object.entries(currentDraft().links||{}).map(([fact,l])=>({fact,...l}));
    if(active.reveal<4)return [];
    const r=reference();
    if(r) {
      const all=r.links.map(([fact,type,why])=>({fact,type,why}));
      return active.guided?all.slice(0,active.tour+1):all;
    }
    // Scoring flags do not imply that a fact proves or disproves a particular DD.
    if(active.dx===active.c.dx) return active.facts.filter(f=>f.core).map(f=>({fact:f.id,type:'core',why:'原題列為核心評分資料；對此診斷的支持或反對方向尚未逐項標註。'}));
    return [];
  }
  function summary() {
    if(active.view==='mine') return currentDraft().summary||'先選一條線索，標記它對目前 DD 的意義，再寫下理由。';
    if(reference()&&active.guided&&active.tour<reference().links.length-1)return '先逐條看證據如何影響這個 DD；完成帶讀後，再看綜合判斷。';
    if(reference()) return reference().summary;
    return active.dx===active.c.dx
      ? '以下帶入原題核心資料與 teaching pearls。藍色核心標記只代表原題評分項目，各條線索的診斷方向尚未逐項標註。可切到「我的推理」自行連結。'
      : '此 DD 尚無逐條參考解析。請切到「我的推理」，從本題已提供的資料整理支持、不支持及待確認事項。未標註不代表已排除。';
  }
  function visible(f) {
    const s=active.filter;
    return s==='all'||(s==='missed'&&!f.seen)||(s==='seen'&&f.seen)||(s==='related'&&links().some(l=>l.fact===f.id));
  }
  function render() {
    const root=document.getElementById('reasoningReport'); if(!root||!active)return;
    if(observer) observer.disconnect();
    const answer=document.getElementById('reportDx');if(answer)answer.hidden=active.reveal<4;
    const reportTitle=document.getElementById('reportTitle');if(reportTitle)reportTitle.textContent=active.c.id+'｜'+(active.reveal<4?'考後推理回顧':active.c.title);
    root.replaceChildren();
    const header=el('div',null,'r-header',root), title=el('div',null,'',header);
    el('div','POST-STATION REASONING','r-eyebrow',title);el('h2','把線索連成臨床判斷','',title);
    el('div','V1.8.1','r-version',header);
    el('p','選一個 diagnosis，回看病史、PE 與檢查如何支持它；也想想哪些資料解釋不足、還缺什麼。','small',root);
    const tabs=el('div',null,'r-tabs',root);tabs.setAttribute('aria-label','解析來源');
    for(const [id,label] of [['reference','參考解析'],['mine','我的推理']]) {
      const b=button(label,()=>{active.view=id;active.selectedFact=null;if(id==='mine'){active.guided=false;active.reveal=4;}render();},tabs); b.setAttribute('aria-pressed',String(active.view===id));
    }
    const patient=el('div',null,'r-case',root);el('small',active.c.id+'｜'+active.c.patient,'',patient);el('div',active.c.chief,'',patient);
    renderSnapshot(root);
    const tools=el('div',null,'r-tools',root);
    button(active.guided?'直接看完整解析':'帶我逐步推理',()=>{active.guided=!active.guided;active.view='reference';active.reveal=active.guided?1:4;active.tour=0;active.selectedFact=null;render();},tools);
    button('下載本題推理紀錄',download,tools);
    if(active.view==='mine')button('清除本題推理筆記',()=>{
      if(!confirm('清除這一題所有 DD 的推理筆記？下載的紀錄與其他題不受影響。'))return;
      active.draft={version:1,caseId:active.c.id,diagnoses:{},reflection:''};
      save();active.selectedFact=null;render();
    },tools);
    const stat=el('div','','r-status',root);stat.id='r-status';stat.setAttribute('role','status');stat.setAttribute('aria-live','polite');
    if(active.draft.readError)announce('無法讀取先前筆記；可先下載目前內容。',true);
    else announce('推理筆記保留在此瀏覽器，可下載文字紀錄。');
    if(active.reveal<4) {
      const bar=el('div',null,'r-reveal',root);
      el('span','回顧 '+active.reveal+' / 4：'+['','History','PE / MSE','Investigation','DD'][active.reveal],'small',bar);
      button(active.reveal===3?'看 DD 與推理解析 →':'揭露下一象限 →',()=>{active.reveal++;active.tour=0;render();},bar,'primary');
      if(active.reveal===3){
        const prompt=el('div',null,'r-think',root);el('h3','看答案前，先留下你的判斷','',prompt);
        el('p','你最優先考慮的 1–3 個 DD 是什麼？哪一條線索最能改變你的選擇？（optional、不計分）','small',prompt);
        const input=el('textarea',null,'r-feedback',prompt);input.setAttribute('aria-label','揭曉前的推理');input.maxLength=3000;input.value=active.draft.firstThought||'';input.placeholder='例如：優先考慮…，因為…；另外還不能漏掉…';input.oninput=()=>{active.draft.firstThought=input.value;save();};
      }
    }
    if(active.reveal===4)renderDDs(root);
    if(active.reveal===4&&active.draft.firstThought){const thought=el('details',null,'r-snapshot',root);el('summary','對照我揭曉前寫的推理','',thought);el('p',active.draft.firstThought,'r-summary',thought);}
    if(active.reveal===4&&active.view==='reference'&&active.guided)renderTour(root);
    const legend=el('div',null,'r-legend',root);
    for(const [t,label] of Object.entries(TYPES))el('span',label,'r-'+t,legend);
    const filter=el('label','線索顯示：','r-filter',root), sel=el('select',null,'',filter);sel.setAttribute('aria-label','線索顯示範圍');
    for(const [v,l] of [['all','全部原題資料'],['seen','當時已取得'],['missed','當時未取得'],['related','目前 DD 已連結線索']]){const o=el('option',l,'',sel);o.value=v;}
    sel.value=active.filter;sel.onchange=()=>{active.filter=sel.value;active.selectedFact=null;render();};
    const grid=el('div',null,'r-grid',root);
    renderQuadrant(grid,'history','History / ROS',1);
    renderQuadrant(grid,'exam','PE / MSE',2);
    renderQuadrant(grid,'tests','Investigation',3);
    const dxbox=el('section',null,'r-quadrant r-diagnosis',grid);dxbox.id='r-diagnosis-quadrant';
    const dh=el('h3',null,'',dxbox);el('span','4','r-number',dh);el('span','DD / Diagnosis','',dh);
    if(active.reveal<4)el('div','先回顧病史、PE 與檢查，再揭露診斷對照。','r-locked',dxbox);
    else {
      el('div',active.dx,'r-active-dx',dxbox);
      el('div',active.view==='reference'?(reference()?'逐條教學解析':'原題資料回顧'):'個人推理筆記・未評分','small',dxbox);
      el('p',summary(),'r-summary',dxbox);
      if(active.view==='reference'&&!reference()&&active.dx===active.c.dx){
        el('h3','原題推理提醒','',dxbox);
        const pearls=el('ul',null,'small',dxbox);
        for(const p of (active.c.pearls||[]).slice(0,3))el('li',p,'',pearls);
      }
      if(active.view==='mine') {
        const lab=el('label','我的綜合判斷（optional）','small',dxbox),input=el('textarea',null,'r-feedback',lab);
        input.setAttribute('aria-label','我的綜合判斷');input.maxLength=3000;input.value=currentDraft().summary||'';
        input.placeholder='這個 DD 能解釋什麼？還有哪些地方解釋不足？';
        input.oninput=()=>{currentDraft(true).summary=input.value;save();};
      }else if(reference()?.pending&&(!active.guided||active.tour>=reference().links.length-1))el('p','仍待確認：'+reference().pending,'r-note',dxbox);
    }
    if(active.selectedFact)renderInspector(root);
    if(active.reveal===4) {
      renderRelations(root);renderTrace(root);
      if(active.view==='reference'&&(!active.guided||!reference()||active.tour>=reference().links.length-1))renderComparison(root);
      renderTeaching(root);renderReflection(root);
    }
    el('p','資料未取得 ≠ 陰性；不支持 ≠ 絕對排除。我的推理是自我整理，不另計核心分數。','r-footer-note',root);
    requestDraw();
    if(typeof ResizeObserver!=='undefined') {observer=new ResizeObserver(requestDraw);observer.observe(root);}
  }
  function renderSnapshot(root) {
    if(active.snapshot.mode==='review'){el('div','Review：顯示完整病例資料，沒有本次考站作答紀錄。','r-note',root);return;}
    const snap=el('details',null,'r-snapshot',root);el('summary','對照我當時的判斷與取得資料','',snap);
    el('div','當時 diagnosis：'+(active.snapshot.asked?.dx?.choice||'未作答'),'',snap);
    el('div','當時 supporting evidence：'+(active.snapshot.asked?.dx?.support||'未填寫'),'',snap);
    el('div','當時 dangerous DD：'+(active.snapshot.asked?.dx?.ddx||'未填寫'),'',snap);
    const missed=active.facts.filter(f=>f.core&&!f.seen);
    el('div','核心資料當時未取得 '+missed.length+' 條；可用下方篩選找出漏問／漏查的內容。','small',snap);
  }
  function renderDDs(root) {
    const dds=el('div',null,'r-dds',root);dds.setAttribute('aria-label','選擇鑑別診斷');
    active.candidates.forEach(dx=>{
      const b=button((dx===active.c.dx?'參考診斷｜':'DD｜')+dx,()=>{active.dx=dx;active.tour=0;active.selectedFact=null;render();},dds);
      b.setAttribute('aria-pressed',String(active.dx===dx));
    });
    if(active.view==='mine'){
      const form=el('form',null,'r-filter',root),label=el('label','還想比較其他 DD？','small',form),input=el('input',null,'',label);
      input.type='text';input.maxLength=200;input.placeholder='輸入另一個鑑別診斷';input.setAttribute('aria-label','新增鑑別診斷');
      const add=el('button','加入 DD','',form);add.type='submit';
      form.onsubmit=e=>{e.preventDefault();const dx=input.value.trim();if(!dx)return;
        if(!active.candidates.includes(dx)&&active.candidates.length>=50){announce('本題已達 50 個 DD，請先整理現有內容。',true);return;}
        if(!active.candidates.includes(dx))active.candidates.push(dx);active.dx=dx;currentDraft(true);const ok=save();active.selectedFact=null;render();if(!ok)announce('此 DD 尚無法儲存，請下載紀錄保留。',true);
      };
    }
  }
  function renderTour(root) {
    const r=reference();if(!r||!r.links.length)return;
    active.tour=Math.max(0,Math.min(active.tour,r.links.length-1));
    const [id,type,why]=r.links[active.tour],fact=active.facts.find(f=>f.id===id);if(!fact)return;
    const panel=el('section',null,'r-tour',root);panel.id='r-tour';panel.setAttribute('aria-label','逐條推理帶讀');
    const label=el('div',null,'r-tour-label',panel);el('span','帶我推理','r-tour-pill',label);el('span','線索 '+(active.tour+1)+' / '+r.links.length,'small',label);
    el('h3',fact.label+' → '+active.dx,'',panel);el('p',fact.value,'r-tour-finding',panel);
    el('p',TYPES[type]+'：'+why,'r-tour-why r-'+type,panel);
    const controls=el('div',null,'r-tools',panel);
    const prev=button('← 上一條',()=>{active.tour--;active.selectedFact=null;render();},controls);prev.disabled=active.tour===0;
    const next=button(active.tour===r.links.length-1?'此 DD 已帶讀完成':'下一條線索 →',()=>{active.tour++;active.selectedFact=null;render();},controls,'primary');next.disabled=active.tour===r.links.length-1;
    button('定位原始線索',()=>{active.filter='all';render();document.querySelector('#reasoningReport [data-fact-id="'+id+'"]')?.scrollIntoView({behavior:'smooth',block:'center'});},controls);
    if(active.tour===r.links.length-1){
      el('div','接著選上方其他 DD，比較哪些資料能解釋、哪些仍不相符。','r-note',panel);
      const take=window.NP_REASONING_REFERENCES?.[active.c.id]?.takeaway;
      if(take&&active.dx===active.c.dx)el('p','這題要帶走：'+take,'r-summary',panel);
    }
  }
  function renderQuadrant(grid,group,label,step) {
    const q=el('section',null,'r-quadrant',grid),h=el('h3',null,'',q);el('span',String(step),'r-number',h);el('span',label,'',h);
    if(active.reveal<step){el('div','下一步揭露 '+label,'r-locked',q);return;}
    const list=el('div',null,'r-fact-list',q),map=new Map();
    for(const l of (active.reveal===4?links():[])){if(!map.has(l.fact))map.set(l.fact,[]);map.get(l.fact).push(l);}
    let count=0;
    for(const f of active.facts.filter(f=>f.group===group&&visible(f))) {
      count++;
      const factLinks=map.get(f.id)||[],types=[...new Set(factLinks.map(l=>l.type))],link=factLinks[0];
      const currentId=active.guided&&active.reveal===4&&active.view==='reference'?reference()?.links[active.tour]?.[0]:null;
      const b=button('',()=>{active.selectedFact=active.selectedFact===f.id?null:f.id;render();if(active.selectedFact)document.getElementById('r-inspector')?.scrollIntoView({behavior:'smooth',block:'nearest'});},list,'r-fact'+(types.length>1?' r-mixed':link?' r-'+link.type:'')+(active.selectedFact===f.id?' r-picked':'')+(currentId===f.id?' r-current-fact':''));
      b.dataset.factId=f.id;b.setAttribute('aria-pressed',String(active.selectedFact===f.id));
      el('b',f.label,'',b);el('span',f.value,'r-value',b);
      const meta=el('span',null,'r-meta',b);
      el('span',active.snapshot.mode==='review'?'Review 完整資料':(f.seen?'✓ 當時已取得':'未取得'),'r-tag '+(f.seen?'r-seen':'r-missed'),meta);
      if(f.core)el('span','原題核心','r-tag',meta);
      for(const type of types)el('span',TYPES[type],'r-tag',meta);
      for(const l of factLinks)if(l.type!=='core')el('span',TYPES[l.type]+'：'+(l.why||'尚未寫下理由'),'r-why',b);
    }
    if(!count)el('div','此篩選範圍沒有線索。','r-empty',list);
  }
  function renderInspector(root) {
    const f=active.facts.find(x=>x.id===active.selectedFact);if(!f)return;
    const p=el('section',null,'r-editor',root);p.id='r-inspector';
    el('h3',f.label+' → '+(active.reveal===4?active.dx:'先看線索'),' ',p);el('p',f.value,'small',p);
    if(active.reveal<4){el('p','先整理資訊，揭露 DD 後再連結推理。','r-note',p);return;}
    if(active.view==='reference') {
      const related=links().filter(l=>l.fact===f.id);
      if(!related.length)el('p',active.guided?'這條資料的參考關係尚未揭露，或此 DD 未另列其診斷意義。可繼續帶讀或切換完整解析。':'這條原題資料未另列參考關係；不表示它沒有臨床意義。','r-note',p);
      for(const link of related)el('p',TYPES[link.type]+'：'+link.why,'r-note',p);
      button('把這條線索放入我的推理',()=>{active.view='mine';render();document.getElementById('r-inspector')?.scrollIntoView({block:'nearest'});},p);return;
    }
    const old=currentDraft().links?.[f.id];
    const label=el('label','這條線索對目前 DD 的意義','',p),select=el('select',null,'',label);select.setAttribute('aria-label','線索關係');
    for(const [v,l] of [['support',TYPES.support],['against',TYPES.against],['pending',TYPES.pending]]){const o=el('option',l,'',select);o.value=v;}
    select.value=old?.type||'pending';
    const reasonLabel=el('label','理由（請區分已知事實與自己的推論）','',p),reason=el('textarea',null,'',reasonLabel);reason.setAttribute('aria-label','線索推理理由');reason.maxLength=3000;reason.value=old?.why||'';
    reason.placeholder='例如：這項結果支持哪個機轉？是否也可能見於其他疾病？';
    const actions=el('div',null,'r-actions',p);
    button('儲存這條連結',()=>{
      currentDraft(true).links[f.id]={type:select.value,why:reason.value.trim()};
      const ok=save();active.selectedFact=null;render();announce(ok?'已儲存推理連結。':'無法儲存於瀏覽器，請下載紀錄保留。',!ok);
    },actions,'primary');
    if(old)button('移除這條連結',()=>{delete currentDraft(true).links[f.id];const ok=save();active.selectedFact=null;render();if(!ok)announce('無法更新瀏覽器儲存，請下載紀錄保留。',true);},actions);
    button('取消',()=>{active.selectedFact=null;render();},actions);
  }
  function renderRelations(root) {
    el('h3','線索 → '+active.dx,'r-section-title',root);
    const all=links(),grid=el('div',null,'r-relations',root);
    if(active.view==='reference'&&!reference()){
      grid.remove();
      const note=el('div',null,'r-note',root);
      el('div','此 DD 尚無逐條支持／不支持的參考標註。可用原題資料與 teaching pearls 建立自己的推理。','',note);
      button('開始整理我的推理',()=>{active.view='mine';render();},note);
      return;
    }
    for(const type of ['support','against','pending']) {
      const box=el('section',null,'r-relation-box r-'+type,grid);el('h3',TYPES[type],'',box);
      const items=all.filter(l=>l.type===type);
      if(!items.length)el('p',active.view==='mine'?'尚未標註。':active.guided&&reference()&&active.tour<reference().links.length-1?'此類線索尚未出現，請繼續帶讀。':(type==='against'?'原題未列明確反對線索；不代表已排除所有其他 DD。':type==='support'?'本題沒有列出此 DD 的明確支持線索。':'目前未另列待確認線索；仍須綜合判斷。'),'r-empty',box);
      const list=el('ul',null,'',box);
      for(const l of items){const f=active.facts.find(f=>f.id===l.fact);if(!f)continue;const li=el('li',f.label+'：'+f.value,'',list);el('small',l.why||'尚未寫下理由','',li);}
    }
  }
  function renderTrace(root) {
    const available=links().filter(l=>active.facts.some(f=>f.id===l.fact));
    const items=[];
    // Keep the compact graph balanced across sources; all links remain in the grids.
    for(const group of ['history','exam','tests'])items.push(...available.filter(l=>active.facts.find(f=>f.id===l.fact)?.group===group).slice(0,2));
    if(!items.length)return;
    el('h3','推理路徑','r-section-title',root);
    el('div','呈現 '+items.length+' 條關鍵連結；同一線索可能同時有支持與限制。','small',root);
    const trace=el('div',null,'r-trace',root);trace.id='r-trace';
    const sources=el('div',null,'r-trace-sources',trace);
    for(const l of items){const f=active.facts.find(f=>f.id===l.fact);const n=button(TYPES[l.type]+'｜'+f.label+'：'+f.value,()=>{active.filter='all';active.selectedFact=f.id;render();document.getElementById('r-inspector')?.scrollIntoView({behavior:'smooth',block:'nearest'});},sources,'r-trace-node r-'+l.type);n.dataset.linkType=l.type;}
    el('div',active.dx,'r-trace-node r-trace-target',trace);
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('r-trace-svg');svg.setAttribute('aria-hidden','true');trace.appendChild(svg);
  }
  function requestDraw() {cancelAnimationFrame(drawFrame);drawFrame=requestAnimationFrame(draw);}
  function draw() {
    const box=document.getElementById('r-trace'),svg=box?.querySelector('svg'),target=box?.querySelector('.r-trace-target');
    if(!box||!svg||!target||window.innerWidth<=720)return;
    const rect=box.getBoundingClientRect(),t=target.getBoundingClientRect();svg.replaceChildren();svg.setAttribute('viewBox',`0 0 ${rect.width} ${rect.height}`);
    for(const node of box.querySelectorAll('.r-trace-sources .r-trace-node')){
      const r=node.getBoundingClientRect(),x=r.right-rect.left,y=r.top+r.height/2-rect.top,tx=t.left-rect.left,ty=t.top+t.height/2-rect.top;
      const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',`M${x},${y} C${x+30},${y} ${tx-30},${ty} ${tx},${ty}`);path.setAttribute('fill','none');path.setAttribute('stroke',({support:'#137052',against:'#a93330',pending:'#8a5b0a',core:'#285d99'})[node.dataset.linkType]);path.setAttribute('stroke-width','2');if(node.dataset.linkType==='pending'||node.dataset.linkType==='core')path.setAttribute('stroke-dasharray','5 4');svg.appendChild(path);
    }
  }
  function renderTeaching(root) {
    const details=el('details',null,'r-snapshot',root);el('summary','原題 teaching pearls、重要缺漏與處置','',details);
    const list=el('ul',null,'small',details);
    for(const p of active.c.pearls||[])el('li',p,'',list);
    el('h3','本題不可漏掉','',details);const red=el('ul',null,'small',details);for(const p of active.c.critical||[])el('li',p,'',red);
    el('h3','Management 參考項目','',details);const plans=el('ul',null,'small',details);for(const p of (active.c.plan||[]).filter(x=>x[1]))el('li',p[0],'',plans);
    el('p','原題來源：'+(active.c.origin||'原有題庫'),'small',details);
    const pack=window.NP_REASONING_REFERENCES?.[active.c.id];
    if(pack){
      const sources=el('div',null,'r-source-links',root);el('div','逐條解析依原題模擬資料撰寫，屬教學推論、待專業覆核。'+(pack.sources.length?'下列連結供核對相關診斷原則，並非每句解析的直接引文。':''),'',sources);
      for(const s of pack.sources){const a=el('a',s.label,'',sources);a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';el('br',null,'',sources);}
    }
  }
  function renderComparison(root) {
    const pack=window.NP_REASONING_REFERENCES?.[active.c.id];if(!pack)return;
    const details=el('details',null,'r-snapshot',root);el('summary','一次比較本題所有 DD','',details);
    el('p','比較解釋力與未確定處，不把候選診斷當成互斥選項；部分疾病可能共存。','small',details);
    const wrap=el('div',null,'r-comparison-scroll',details),table=el('table',null,'r-comparison',wrap);
    const head=el('tr',null,'',el('thead',null,'',table));for(const title of ['DD','本題支持與限制','對照原始資料'])el('th',title,'',head);
    const body=el('tbody',null,'',table);
    for(const [key,ref] of Object.entries(pack.diagnoses)){
      const name=key==='primary'?active.c.dx:key,row=el('tr',null,key==='primary'?'r-comparison-primary':'',body),cell=el('td',null,'',row);
      el('b',name,'',cell);if(key==='primary')el('div','原題參考方向','small',cell);
      el('td',ref.summary,'',row);const facts=el('td',null,'',row);
      for(const id of [...new Set(ref.links.map(l=>l[0]))].slice(0,3)){const f=active.facts.find(f=>f.id===id);if(f)el('p',f.label+'：'+f.value,'',facts);}
    }
  }
  function renderReflection(root) {
    const details=el('details',null,'r-snapshot',root);el('summary','這一題，我下次要改變什麼？','',details);
    const lab=el('label','用一句話記下漏掉的線索或太早下結論的地方。','small',details),input=el('textarea',null,'r-feedback',lab);input.setAttribute('aria-label','本題反思');input.maxLength=3000;input.value=active.draft.reflection||'';input.placeholder='例如：先確認時間軸，再用 PE 和檢查比較兩個最重要的 DD。';input.oninput=()=>{active.draft.reflection=input.value;save();};
  }
  function download() {
    const lines=['NP OSCE Leader V1.8.1｜考後推理紀錄',active.c.id+'｜'+active.c.patient,'主訴：'+active.c.chief,'參考診斷：'+active.c.dx,'匯出時間：'+new Date().toISOString(),''];
    lines.push('【揭曉前的推理】',active.draft.firstThought||'未填寫','');
    if(active.snapshot.mode!=='review') {
      lines.push('【當時作答】','Diagnosis：'+(active.snapshot.asked?.dx?.choice||'未作答'),'Supporting evidence：'+(active.snapshot.asked?.dx?.support||'未填寫'),'Dangerous DD：'+(active.snapshot.asked?.dx?.ddx||'未填寫'),'');
    }
    lines.push('【原題資料】');
    active.facts.forEach(f=>lines.push('['+SOURCE_NAMES[f.group]+'] '+f.label+'：'+f.value+'｜'+(active.snapshot.mode==='review'?'Review':f.seen?'已取得':'未取得')));
    lines.push('','【我的推理・自我整理，未評分】');
    for(const [dx,draft] of Object.entries(active.draft.diagnoses)){
      lines.push('DD：'+dx,'綜合判斷：'+(draft.summary||'尚未填寫'));
      for(const [id,l] of Object.entries(draft.links||{})) {const f=active.facts.find(f=>f.id===id);if(f)lines.push(TYPES[l.type]+'｜'+f.label+'：'+f.value,'理由：'+(l.why||'尚未填寫'));}
      lines.push('');
    }
    lines.push('【目前 DD 參考】',active.dx);
    const pack=window.NP_REASONING_REFERENCES?.[active.c.id],key=active.dx===active.c.dx?'primary':active.dx,ref=pack?.diagnoses&&own(pack.diagnoses,key)?pack.diagnoses[key]:null;
    if(ref){lines.push(ref.summary);ref.links.forEach(([id,t,why])=>{const f=active.facts.find(f=>f.id===id);if(f)lines.push(TYPES[t]+'｜'+f.label+'：'+f.value,'理由：'+why);});if(ref.pending)lines.push('待確認：'+ref.pending);}
    else lines.push('尚無此 DD 的逐條參考解析；未標註不代表已排除。');
    lines.push('','【原題 Teaching pearls】',...(active.c.pearls||[]),'','【我的反思】',active.draft.reflection||'尚未填寫','',...(pack?.sources||[]).map(s=>s.label+' '+s.url));
    const blob=new Blob(['\ufeff'+lines.join('\n')],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='NP_OSCE_'+active.c.id+'_Reasoning.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);announce('已產生本題推理紀錄。');
  }
  window.addEventListener('resize',requestDraw);
  window.NPReasoning={open(c,opts={}){
    // Only the completed report or explicit Review may reveal the answer map.
    if(!c||opts.finished!==true||!document.getElementById('report')||document.getElementById('report').classList.contains('hidden'))return;
    const snapshot=JSON.parse(JSON.stringify({mode:opts.mode||'review',asked:opts.asked||null}));
    const draft=loadDraft(c.id),candidates=[...new Set([c.dx,...(c.dx_options||[]),snapshot.asked?.dx?.choice,...Object.keys(draft.diagnoses)].filter(Boolean))];
    active={c,snapshot,candidates,facts:getFacts(c,snapshot),draft,view:'reference',dx:c.dx,filter:'all',reveal:1,guided:true,tour:0,selectedFact:null};render();
  }};
})();
