{
const $=(s,r=document)=>r.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='flightcheck1';
const blank=()=>({v:1,lists:{},sops:{},nums:{},ok:{},added:[],mins:'',prog:{},night:false,last:''});
let S=blank(),canSave=true,editing=null,armed='',msg='';
const clean=o=>{const b=blank();if(!o||typeof o!=='object')return b;for(const k in b)if(o[k]!=null&&typeof o[k]===typeof b[k]&&Array.isArray(o[k])===Array.isArray(b[k]))b[k]=o[k];
  b.added=b.added.filter(a=>a&&/^[a-z0-9]+$/.test(a.id)&&Object.hasOwn(MODELS,a.model));return b};
try{S=clean(JSON.parse(localStorage.getItem(KEY)))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));canSave=true}catch{canSave=false}};

/* ---- lookups ---- */
const fleet=()=>[...FLEET,...S.added];
const plane=id=>fleet().find(a=>a.id===id);
const rows=a=>MODELS[a.model].rows.map(([k,l,v,u,n])=>{const o=S.nums[a.id]?.[k];return{k,l,v:o?o.v:v,u:o?o.u:u,n:o?'Changed by you':n||'',mine:!!o}});
const groupLists=(a,tab)=>tab==='vfr'?SOPS:MODELS[a.model].lists[tab==='emer'?'emerg':'normal'];
const raw=(a,tab,l)=>(tab==='vfr'?S.sops[l.id]:S.lists[a.id+'.'+l.id])??l.text;
const map=a=>Object.fromEntries(rows(a).map(r=>[r.k,(r.v+' '+r.u).trim()]));
const parse=(a,tab,l)=>{const m=map(a);let n=0;return raw(a,tab,l).split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{
  if(x[0]==='#')return{h:x.replace(/^#+\s*/,'')};
  const now=x[0]==='!';if(now)x=x.slice(1).trim();
  const p=x.indexOf('|'),q=p<0?x:x.slice(0,p).trim(),r=p<0?'':x.slice(p+1).trim();
  return{i:n++,q,r,now,m}})};
const fill=(s,m)=>esc(s).replace(/\{(\w+)\}/g,(_,k)=>m[k]?`<strong>${esc(m[k])}</strong>`:'<span class="miss">see handbook</span>');
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
const plain=(a,tab,l)=>{const m=map(a);return raw(a,tab,l).replace(/\{(\w+)\}/g,(_,k)=>m[k]||'?')};
const okKey=(a,id)=>a.id+'.'+id;
const isOk=(a,tab,l)=>S.ok[okKey(a,l.id)]?.h===hash(plain(a,tab,l));
const numHash=a=>hash(JSON.stringify(rows(a).map(r=>[r.k,r.v,r.u])));
const numOk=a=>S.ok[okKey(a,'numbers')]?.h===numHash(a);
const verified=a=>{const all=['check','emer'].flatMap(t=>groupLists(a,t).map(l=>isOk(a,t,l)));return[all.filter(Boolean).length+(numOk(a)?1:0),all.length+1]};
const prog=a=>S.prog[a.id]||(S.prog[a.id]={t:0,d:{}});
const doneSet=(a,tab,l)=>new Set(prog(a).d[tab+'.'+l.id]||[]);
const stale=a=>{const p=prog(a);return p.t&&Date.now()-p.t>4*36e5&&Object.values(p.d).some(x=>x.length)};
const day=t=>new Date(t).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});

/* ---- where we are: #tail-tab-list ---- */
const route=()=>{const[id,tab,list]=location.hash.slice(1).split('-');const a=plane(id);if(!a)return{};
  const t=['check','vfr','emer','num'].includes(tab)?tab:'check';
  const g=t==='num'?[]:groupLists(a,t);return{a,tab:t,g,l:g.find(x=>x.id===list)||(t==='emer'&&!list?null:g[0])}};
const go=h=>{editing=null;armed='';msg='';if(location.hash.slice(1)===h)draw();else location.hash=h};

/* ---- pictures ---- */
const fin=a=>{const piper=a.model==='pa28',c=['#a01f63','#e2a32b','#2f8f9d'][a.hue||0],t=esc(a.tail);
  return `<svg viewBox="0 0 220 170" aria-hidden="true">
  <path d="M0 116 Q110 104 ${piper?196:204} 108 L${piper?200:208} 132 Q110 162 0 166Z" fill="#f7f8f8"/>
  <path d="M0 148 Q110 146 ${piper?200:208} 124 L${piper?200:208} 132 Q110 162 0 166Z" fill="#cfd6dc"/>
  <path d="${piper?'M96 108 L140 26 Q143 20 150 20 L178 20 Q184 20 185 26 L196 108Z':'M60 110 L110 90 L160 14 Q163 10 169 10 L192 10 Q198 10 198 16 L188 108Z'}" fill="#fff"/>
  <path d="${piper?'M169 20 L178 20 Q184 20 185 26 L196 108 L178 108Z':'M182 10 L192 10 Q198 10 198 16 L188 108 L168 108Z'}" fill="#d9dfe4"/>
  <path d="${piper?'M114 74 L191 74 L193 88 L107 88Z':'M124 69 L193 69 L191 84 L114 84Z'}" fill="${c}"/>
  <path d="${piper?'M118 66 L190 66 L191 70 L116 70Z':'M130 60 L194 60 L193 64 L127 64Z'}" fill="${c}"/>
  <text x="${piper?100:102}" y="139" text-anchor="middle" font-family="B612,Verdana,sans-serif" font-weight="700" font-size="${t.length>7?25:31}" fill="#14181c">${t}</text></svg>`};

/* ---- views ---- */
const nightBtn=()=>`<button class="nightb" data-a="night" aria-pressed="${S.night}">${S.night?'Day':'Night'}</button>`;
function hangar(){
  const last=plane(S.last);
  return `<div class="hang pad"><div class="row" style="justify-content:space-between"><h1>Which airplane?</h1>${nightBtn()}</div>
  <div class="fins">${fleet().map(a=>{const[v,n]=verified(a);return`<button class="fin" data-go="${a.id}-check"${last===a?' aria-describedby="lastp"':''}>${fin(a)}<b>${esc(MODELS[a.model].name)}</b><span>${esc(a.sub)}</span><span>${a.sim?'Simulator only':v===n?'All verified':`${v} of ${n} verified`}</span></button>`}).join('')}</div>
  </div>
  <div class="pad"><section class="sect"><p>These lists are drafts until you check them. Compare each one with the manual in the airplane, then mark it verified. The airplane's own manual and placards always win.</p>
  ${canSave?'':'<p class="note">This browser is not saving your changes. Private browsing can cause that.</p>'}<p id="off" class="dim" style="margin-top:8px"></p></section>
  <section class="sect"><h2>My personal minimums</h2><p class="dim">Shown at the top of Go or no-go.</p>
  <textarea class="sm" id="mins" aria-label="My personal minimums" placeholder="Ceiling, visibility, wind, crosswind, night, days since last flight">${esc(S.mins)}</textarea></section>
  <section class="sect"><h2>Add an airplane</h2><p class="dim">It starts from one of the types here, unverified.</p>
  <form id="addf"><label for="nt">Tail number</label><input id="nt" required maxlength="8" autocapitalize="characters" autocomplete="off" placeholder="N12345">
  <label for="nm">Start from</label><select class="f" id="nm">${Object.entries(MODELS).filter(([k])=>k!=='c172s').map(([k,m])=>`<option value="${k}">${esc(m.name)}</option>`).join('')}</select>
  <label for="ns">Note</label><input id="ns" maxlength="60" autocomplete="off" placeholder="Operator and airport"><p id="adderr" class="state" role="alert"></p><button class="btn fill">Add airplane</button></form></section>
  <section class="sect"><h2>Move or back up my changes</h2><p class="dim">Your edits stay on this device. Copy them here, then paste them into the app on your other device.</p>
  <div class="row" style="margin-top:10px"><button class="btn" data-a="copy">Copy my changes</button></div>
  <label for="imp">Paste changes from another device</label><textarea class="sm" id="imp" spellcheck="false"></textarea>
  <div class="row" style="margin-top:10px"><button class="btn" data-a="import">${armed==='import'?'Tap again to replace everything here':'Load pasted changes'}</button></div><p class="state" role="status" id="bmsg">${esc(msg)}</p></section></div>`}

function head(a,tab){const m=map(a),big=k=>{const r=rows(a).find(x=>x.k===k);return r&&r.v?esc(r.v.replace(/ to /g,'-')):'?'};
  const u=esc(rows(a).find(x=>x.k==='glide').u);
  return `<header><div class="top pad"><button class="who" data-go=""><b>${esc(a.tail)}</b><span>${esc(MODELS[a.model].name)}${a.sim?', simulator only':''}. Change airplane</span></button>${nightBtn()}</div>
  <div class="strip pad">${[['vr','Rotate'],['vx','Best angle'],['vy','Best rate'],['glide','Glide']].map(([k,l])=>`<div><b>${big(k)}</b>${l}, ${u}</div>`).join('')}</div></header>
  <nav aria-label="Sections">${[['check','Aircraft'],['vfr','VFR ops'],['num','Numbers'],['emer','Emergency']].map(([t,l])=>`<button data-go="${a.id}-${t}" class="${t==='emer'?'em':''}"${t===tab?' aria-current="page"':''}>${l}</button>`).join('')}</nav>`}

const count=(a,tab,l)=>{const n=parse(a,tab,l).filter(x=>!x.h).length,d=[...doneSet(a,tab,l)].filter(i=>i<n).length;return[d,n]};
function listView({a,tab,g,l}){
  const side=`<div class="side">${g.map(x=>{const[d,n]=count(a,tab,x);return`<button data-go="${a.id}-${tab}-${x.id}" data-side="${x.id}" class="${x.alt?'alt':''}" aria-current="${x===l}"><span>${esc(x.name)}</span><small>${d===n?'Done':d?d+'/'+n:''}</small></button>`}).join('')}</div>`;
  const pick=`<div class="pick pad"><select id="jump" aria-label="Choose a list">${l?'':'<option value="">Choose the emergency</option>'}${g.map(x=>`<option value="${x.id}"${x===l?' selected':''}>${x.alt?'\u00a0\u00a0\u00a0':''}${esc(x.name)}</option>`).join('')}</select></div>`;
  if(!l)return head(a,tab)+`<div class="work two">${side}<div><main class="pad"><h2 style="font-size:24px">Fly the airplane first</h2><p style="margin:8px 0 14px">Then pick the problem. Red items are the ones to do right away.</p>${g.map(x=>`<button class="btn" style="display:block;width:100%;text-align:left;margin-bottom:10px;border-color:var(--red);color:var(--redink)" data-go="${a.id}-emer-${x.id}">${esc(x.name)}</button>`).join('')}</main></div></div>`;
  if(editing==='list')return head(a,tab)+`<div class="work"><main class="pad"><h2 style="font-size:24px">Edit: ${esc(l.name)}</h2>
   <p class="state">One item per line, with | between the item and the action. Start a line with # for a heading, or ! for an act-now item. Codes such as {vy} pull the speed from Numbers.</p>
   <textarea id="ed" spellcheck="false" aria-label="Checklist text">${esc(raw(a,tab,l))}</textarea>
   <div class="row" style="margin-top:12px"><button class="btn fill" data-a="saveList">Save</button><button class="btn" data-a="cancel">Cancel</button><button class="btn" data-a="orig">${armed==='orig'?'Tap again to restore':'Restore original'}</button></div>${tab==='vfr'?'<p class="state">VFR lists are shared by every airplane.</p>':''}</main></div>`;
  const items=parse(a,tab,l),done=doneSet(a,tab,l),ok=isOk(a,tab,l);
  const next=g.slice(g.indexOf(l)+1).find(x=>!x.alt);
  return head(a,tab)+`<div class="work two">${side}<div>${pick}<main class="pad">
   ${stale(a)?`<div class="note"><b>Checks from ${esc(day(prog(a).t))} are still here.</b><div style="margin-top:8px"><button class="btn fill" data-a="reset">Start a new flight</button></div></div>`:''}
   <div class="lh"><h2>${esc(l.name)}</h2><span id="cnt"></span></div><div class="bar"><i id="bar"></i></div>
   ${tab==='vfr'?'<p class="state">General VFR practice from FAA guidance</p>':a.sim?'<p class="state">Simulator only</p>':`<p class="state">${ok?`Verified ${esc(day(S.ok[okKey(a,l.id)].t))}`:'Draft, not verified against this airplane\'s manual'}</p>`}
   ${l.id==='gonogo'&&S.mins?`<div class="note"><b>My minimums</b><div style="white-space:pre-wrap">${esc(S.mins)}</div></div>`:''}
   <div id="items">${items.map(x=>x.h!=null?`<h3 class="sec">${esc(x.h)}</h3>`:`<button class="it${x.now?' now':''}" role="checkbox" data-i="${x.i}" aria-checked="${done.has(x.i)}"><i></i><span>${fill(x.q,x.m)}</span><b>${fill(x.r,x.m)}</b></button>`).join('')}</div>
   <div class="row tools">${tab==='vfr'||a.sim?'':`<button class="btn" data-a="verify">${ok?'Remove verification':armed==='verify'?'Tap again: I checked every line':'Mark verified'}</button>`}<button class="btn" data-a="edit">Edit list</button><button class="btn" data-a="clear">Clear this list</button><button class="btn" data-a="reset">${armed==='reset'?'Tap again to clear all':'New flight'}</button></div>
   </main></div></div>
   <div class="foot pad"><div><button class="btn" data-a="undo">Undo</button>${next&&tab!=='emer'?`<button class="btn fill go" id="nx" data-go="${a.id}-${tab}-${next.id}">Next: ${esc(next.name)}</button>`:tab==='emer'&&g.some(x=>x.id==='forced')&&['efflt','fireflt'].includes(l.id)?`<button class="btn fill go" data-go="${a.id}-emer-forced">Forced landing</button>`:`<button class="btn fill go" data-go="${a.id}-${tab==='emer'?'emer':'check'}">${tab==='emer'?'All emergencies':'Aircraft checklists'}</button>`}</div></div>`}

function numView(a){const R=rows(a),M=MODELS[a.model],ok=numOk(a);
  if(editing==='num')return head(a,'num')+`<div class="work"><main class="pad"><h2 style="font-size:24px">Edit numbers</h2><p class="state">A change here updates every list that uses the number, and those lists go back to draft.</p><form id="nf">${R.map(r=>`<div class="nf"><span>${esc(r.l)}</span><input id="v-${r.k}" value="${esc(r.v)}" aria-label="${esc(r.l)}" autocomplete="off"><input id="u-${r.k}" value="${esc(r.u)}" aria-label="${esc(r.l)} unit" autocomplete="off"></div>`).join('')}
   <div class="row" style="margin-top:14px"><button class="btn fill">Save</button><button type="button" class="btn" data-a="cancel">Cancel</button><button type="button" class="btn" data-a="origNum">${armed==='origNum'?'Tap again to restore':'Restore originals'}</button></div></form></main></div>`;
  return head(a,'num')+`<div class="work"><main class="pad" style="padding-bottom:40px"><h2 style="font-size:24px">${esc(a.tail)} numbers</h2>
   ${a.sim?'':`<p class="state">${ok?`Verified ${esc(day(S.ok[okKey(a,'numbers')].t))}`:'Draft, not verified against this airplane\'s manual'}</p>`}<p class="note">${esc(M.warn)}</p>
   <div class="nums">${R.map(r=>`<div class="num"><span>${esc(r.l)}${r.n?`<small>${esc(r.n)}</small>`:''}</span><b>${r.v?esc((r.v+' '+r.u).trim()):'<span class="miss">see handbook</span>'}</b></div>`).join('')}</div>
   <div class="row tools">${a.sim?'':`<button class="btn" data-a="verifyNum">${ok?'Remove verification':armed==='verifyNum'?'Tap again: I checked every number':'Mark verified'}</button>`}<button class="btn" data-a="editNum">Edit numbers</button>${S.added.includes(a)?`<button class="btn" data-a="del">${armed==='del'?'Tap again to delete':'Delete this airplane'}</button>`:''}</div>
   <h2 style="font-size:20px;margin-top:28px">Where these came from</h2><p>Handbook data first, flight-school checklists where the handbook was silent.</p><ul>${[...M.src,...S_FAA[1]].map(([t,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></main></div>`}

/* ---- draw ---- */
let lock=null,lastHash=null;
const awake=()=>{try{if(!lock&&document.visibilityState==='visible')navigator.wakeLock?.request('screen').then(w=>{lock=w;w.addEventListener('release',()=>lock=null)}).catch(()=>{})}catch{}};
function draw(){
  document.documentElement.classList.toggle('night',S.night);
  const r=route();app.innerHTML=!r.a?hangar():r.tab==='num'?numView(r.a):listView(r);
  if(r.a){S.last=r.a.id;save()}
  if(r.l&&!editing)marks(r,false);
  offline();
  if(location.hash!==lastHash){lastHash=location.hash;scrollTo(0,0)}
}
function marks({a,tab,l},move){
  const d=doneSet(a,tab,l),its=[...document.querySelectorAll('.it')];let nx=null,k=0;
  for(const e of its){const on=d.has(+e.dataset.i);k+=on;e.setAttribute('aria-checked',on);e.classList.remove('next');if(!on&&!nx)nx=e}
  nx?.classList.add('next');
  $('#cnt').textContent=k===its.length?'Complete':`${k} of ${its.length}`;$('#bar').style.width=100*k/its.length+'%';
  $('#nx')?.classList.toggle('done',k===its.length);
  const s=$(`[data-side="${l.id}"] small`);if(s)s.textContent=k===its.length?'Done':k?`${k}/${its.length}`:'';
  if(move&&nx){const b=nx.getBoundingClientRect(),lim=innerHeight-190;if(b.bottom>lim)scrollBy({top:b.bottom-lim+60,behavior:'smooth'})}
}
const setDone=(r,arr)=>{const p=prog(r.a);p.d[r.tab+'.'+r.l.id]=arr;p.t=Date.now();save()};
const arm=(k,fn)=>{if(armed===k){armed='';fn()}else{armed=k;const y=scrollY;keep(draw);scrollTo(0,y)}};
const keep=f=>{const v=[...document.querySelectorAll('textarea[id],input[id],select.f')].map(e=>[e.id,e.value]);f();for(const[i,x]of v){const e=document.getElementById(i);if(e)e.value=x}};

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const r=route();awake();
  if(b.dataset.go!=null)return go(b.dataset.go);
  if(b.dataset.i!=null){const i=+b.dataset.i,d=[...doneSet(r.a,r.tab,r.l)],on=d.includes(i);setDone(r,on?d.filter(x=>x!==i):[...d,i]);return marks(r,!on)}
  const A={
   night(){S.night=!S.night;save();const y=scrollY;keep(draw);scrollTo(0,y)},
   undo(){setDone(r,[...doneSet(r.a,r.tab,r.l)].slice(0,-1));marks(r)},
   clear(){setDone(r,[]);marks(r)},
   reset(){const f=()=>{S.prog[r.a.id]={t:0,d:{}};save();draw()};stale(r.a)?f():arm('reset',f)},
   verify(){const k=okKey(r.a,r.l.id);if(isOk(r.a,r.tab,r.l)){delete S.ok[k];save();draw()}else arm('verify',()=>{S.ok[k]={h:hash(plain(r.a,r.tab,r.l)),t:Date.now()};save();draw()})},
   verifyNum(){const k=okKey(r.a,'numbers');if(numOk(r.a)){delete S.ok[k];save();draw()}else arm('verifyNum',()=>{S.ok[k]={h:numHash(r.a),t:Date.now()};save();draw()})},
   edit(){editing='list';armed='';draw();scrollTo(0,0)},editNum(){editing='num';armed='';draw();scrollTo(0,0)},cancel(){editing=null;armed='';draw()},
   saveList(){const t=$('#ed').value.trim();if(!t)return;putList(r,t===r.l.text?null:t)},
   orig(){arm('orig',()=>putList(r,null))},
   origNum(){arm('origNum',()=>{delete S.nums[r.a.id];editing=null;save();draw()})},
   del(){arm('del',()=>{const id=r.a.id;S.added=S.added.filter(x=>x.id!==id);delete S.nums[id];delete S.prog[id];for(const o of[S.lists,S.ok])for(const k in o)if(k.startsWith(id+'.'))delete o[k];save();go('')})},
   copy(){const{prog,...x}=S,t=JSON.stringify(x);const show=m=>$('#bmsg').textContent=m;(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>show('Copied. Paste it into the app on your other device.')).catch(()=>{$('#imp').value=t;$('#imp').select();show('Copy the text selected above.')})},
   import(){let o;try{o=JSON.parse($('#imp').value)}catch{}if(!o||o.v!==1){$('#bmsg').textContent='That is not a copy of this app\'s changes. Copy it again from the other device.';return}
     arm('import',()=>{const p=S.prog;S=clean(o);S.prog=p;save();msg='Loaded.';$('#imp').value='';draw()})}
  };A[b.dataset.a]?.()});
function putList(r,t){const o=r.tab==='vfr'?S.sops:S.lists,k=r.tab==='vfr'?r.l.id:r.a.id+'.'+r.l.id;if(t==null)delete o[k];else o[k]=t;
  for(const id in S.prog)if(r.tab==='vfr'||id===r.a.id)delete S.prog[id].d[r.tab+'.'+r.l.id];editing=null;armed='';save();draw()}
document.addEventListener('change',e=>{if(e.target.id==='jump'&&e.target.value){const r=route();go(`${r.a.id}-${r.tab}-${e.target.value}`)}});
document.addEventListener('input',e=>{if(e.target.id==='mins'){S.mins=e.target.value;save()}});
document.addEventListener('submit',e=>{e.preventDefault();
  if(e.target.id==='addf'){const t=$('#nt').value.trim().toUpperCase(),id=t.toLowerCase().replace(/[^a-z0-9]/g,'');
    if(!id||plane(id)){$('#adderr').textContent=id?`${t} is already here.`:'Enter a tail number.';return}
    S.added.push({id,tail:t,model:$('#nm').value,sub:$('#ns').value.trim(),hue:S.added.length%3});save();go(id+'-num')}
  if(e.target.id==='nf'){const a=route().a,o={};for(const[k,,v,u]of MODELS[a.model].rows){const nv=$('#v-'+k).value.trim(),nu=$('#u-'+k).value.trim();if(nv!==v||nu!==u)o[k]={v:nv,u:nu}}S.nums[a.id]=o;editing=null;save();draw()}});
addEventListener('hashchange',()=>{editing=null;armed='';msg='';draw()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){lock=null;awake();if(!editing&&route().a)draw()}});

/* ---- offline copy only ---- */
let ready=false;
const offline=()=>{const e=$('#off');if(e&&window.OFFLINE_COPY)e.textContent=ready?'Saved on this device. It works with no signal.':'Saving for offline use. Stay online a moment.'};
if(window.OFFLINE_COPY&&'serviceWorker'in navigator){navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{ready=true;offline()}).catch(()=>{const e=$('#off');if(e)e.textContent='Could not save for offline use. Open the app from its https address.'});navigator.storage?.persist?.()}
/* carry unsaved typing across a page update */
const hot=window.claude?.hot;hot?.snapshot(()=>({e:editing,f:[...document.querySelectorAll('textarea[id],input[id]')].map(x=>[x.id,x.value])}));
const start=d=>{if(d?.e)editing=d.e;draw();for(const[i,v]of d?.f||[]){const x=document.getElementById(i);if(x)x.value=v}};
hot?.ready?hot.ready(start):start(hot?.data);
}
