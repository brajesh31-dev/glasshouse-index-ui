const specimens=Object.freeze({fern:'Silver fern',moss:'Pillow moss',orchid:'Glass orchid'});
const benches=Object.freeze(['A1','A2','B1','B2','C1','C2']);
const where=[[101,97],[154,116],[207,135],[288,92],[341,111],[394,130]];
export function checkLedger(v){
 if(!v||typeof v!=='object'||Object.keys(v).length!==3||Object.keys(specimens).some(s=>!Object.hasOwn(v,s)||!benches.includes(v[s]))||new Set(Object.values(v)).size!==3)throw new RangeError('Assign one distinct bench to each known specimen.');
 return Object.fromEntries(Object.keys(specimens).map(s=>[s,v[s]]));
}
export function previewMove(v,s,to){const b=checkLedger(v);if(!Object.hasOwn(b,s)||!benches.includes(to)||Object.values(b).includes(to))return null;return {...b,[s]:to};}
const Base=globalThis.HTMLElement??class {};
class BenchLedger extends Base{
 #v={fern:'A1',moss:'B2',orchid:'C2'};#draft=null;#r;#frame;#pref=matchMedia('(prefers-reduced-motion: reduce)');
 constructor(){
  super();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
   :host{display:block;color:#e0f8ea;background:linear-gradient(144deg,#193832,#101f21 70%);border:1px solid #59887a;border-radius:24px;padding:clamp(.8rem,3vw,1.6rem);font:15px/1.5 system-ui;box-shadow:inset 0 0 0 4px #142a29}*{box-sizing:border-box}h2{font:600 2rem Georgia;margin:.2em 0}small{color:#b1e7c6;letter-spacing:.2em}.intro{margin:.25em 0 .85em}.readout{margin:.7em 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:.4em}.readout div{padding:.4em .6em;background:#172d2c;border:1px solid #446e64;border-radius:.55em}.readout dt{color:#c7e7d4}.readout dd{font:600 1.14em monospace;margin:0;color:#f8e5aa}.controls,.actions{display:flex;flex-wrap:wrap;gap:.45em;align-items:end}label{display:grid;flex:1 1 9em}button,select{min-height:44px;border:1px solid #648f7d;border-radius:.6em;background:#233f38;color:#f0fbe4;font:inherit;padding:.4em .6em}button:not(:disabled){cursor:pointer}button:disabled{opacity:.55}.actions{margin-top:.6em}:focus-visible{outline:3px solid #f5dc8a;outline-offset:2px}output{display:block;margin-top:.65em;color:#ffe6a5}svg{display:block;width:100%;max-height:300px;border:1px solid #678679;border-radius:13px;background:#162d31}</style>
  <small>GLASSHOUSE / COLLECTION INDEX</small><h2>Bench ledger</h2><p class="intro">Assign one specimen to each bench. Preview a move, then confirm it or cancel it without changing the ledger.</p>
  <svg viewBox="0 0 490 228" aria-hidden="true"><defs>
    <linearGradient id="roof" x2=".28" y2="1"><stop stop-color="#9ae2c1" stop-opacity=".7"/><stop offset=".42" stop-color="#497b70" stop-opacity=".45"/><stop offset="1" stop-color="#182f35" stop-opacity=".16"/></linearGradient>
    <linearGradient id="floor" x2=".55" y2="1"><stop stop-color="#425e58"/><stop offset="1" stop-color="#102324"/></linearGradient>
    <linearGradient id="panel" x2=".3" y2="1"><stop stop-color="#b3ffdc" stop-opacity=".76"/><stop offset=".48" stop-color="#65bbab" stop-opacity=".57"/><stop offset="1" stop-color="#254960" stop-opacity=".69"/></linearGradient>
    <linearGradient id="rack" x2=".36" y2="1"><stop stop-color="#537c6b"/><stop offset="1" stop-color="#243d3c"/></linearGradient>
    <pattern id="etch" width="22" height="15" patternUnits="userSpaceOnUse"><path d="M0 15 22 0M0 0h22M0 0v15" fill="none" stroke="#c0d5b8" stroke-opacity=".13"/></pattern>
    <filter id="soft" x="-100%" y="-120%" width="300%" height="340%"><feGaussianBlur stdDeviation="4"/></filter>
    <g id="fern"><path d="M0 3q-6-14-2-33M-1-20q-13 4-16-8m15 5q8-12 15-9m-14 14q-9-5-17-1m17 5q8-9 16-6m-16 9q-13-3-15 2m16-2q11-6 16-1" fill="none" stroke="#a4e883" stroke-width="2.5" stroke-linecap="round"/><path d="M-8 0H9L6 8H-6Z" fill="#efd0a2"/></g>
    <g id="moss"><path d="M-15 1q0-9 8-10q7-10 14-3q9 3 10 13Z" fill="#97c68b"/><path d="M-12-3q3-3 6 0m2-5q3-3 7 0m2 2q4-3 7 0" fill="none" stroke="#e0efa6"/><path d="M-17 1h34l-4 6h-26Z" fill="#d0bd92"/></g>
    <g id="orchid"><path d="M0 2q-3-23 5-31M0-3q-11-8-15-3M0-5q13-8 15-3" fill="none" stroke="#a8cd7f" stroke-width="2"/><path d="M5-23q-11 0-9-7q3-4 7 0q-3-10 5-8q5 2 1 8q9-3 10 4q-3 5-11 3Z" fill="#eadbd7"/><ellipse cx="7" cy="-27" rx="3" ry="2" fill="#dfad75"/><path d="M-7 0H8L6 8H-5Z" fill="#dbb790"/></g>
  </defs><path d="M0 168 166 67 490 104v124H0Z" fill="url(#floor)"/><path d="M0 168 166 67 490 104v124H0Z" fill="url(#etch)"/>
  <path d="M13 164 95 44 235 11 389 28 477 109 477 158 389 68 235 35 95 78Z" fill="url(#roof)" stroke="#87b59e"/><path d="M95 44v99m140-131v57m154-42v66M45 118 207 31l155 26 95 77M13 164v27m464-82v91" fill="none" stroke="#acd7c2" stroke-opacity=".55" stroke-width="2"/>
  <path d="M36 186 194 104 270 135 107 217m133-54 147-91 83 41-146 99" fill="none" stroke="#14262a" stroke-width="8"/><path d="M36 181 194 99 270 130 107 212m133-54 147-91 83 41-146 99" fill="none" stroke="#b0c2a4" stroke-opacity=".68"/>
  ${where.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M-30 7 12 0 33 11-9 20Z" fill="#13262a" opacity=".65"/><path d="M-30-4 11-12 32 0-9 9Z" fill="url(#rack)" stroke="#bed1ab"/><path d="M-29-3v12m21 1v13m40-22v10" stroke="#87a994"/><path d="M-25-3 10-10 27 0-9 7Z" fill="url(#etch)"/><text x="-2" y="27" fill="#f1df9e" font-family="monospace" font-size="9" text-anchor="middle">${benches[i]}</text></g>`).join('')}
  <g class="placement"></g><g class="marker" opacity="0"><ellipse rx="28" ry="12" fill="#caecad" opacity=".56" filter="url(#soft)"/><path d="M-28-4 9-12 29 0-10 9Z" fill="none" stroke="#ffe59b" stroke-dasharray="4 3"/></g>
  <g class="sled" opacity="0"><ellipse cy="9" rx="27" ry="8" fill="#17313a" filter="url(#soft)"/><use class="traveler" href="#fern"/><path class="pane" d="M-25-36 11-47 28-30-9-18-9 13-25 0Z" fill="url(#panel)" stroke="#d6ffe7" stroke-width="1.1"/><path d="M-24-31 8-42 23-31-9-21" fill="none" stroke="#fcf5ce" opacity=".63"/></g><text x="20" y="22" fill="#abdbbf" font-family="monospace" font-size="9" letter-spacing="2">BENCH MAP / 01</text>
  </svg>
  <dl class="readout"></dl><div class="controls"><label>Specimen<select class="specimen">${Object.entries(specimens).map(([id,label])=>`<option value="${id}">${label}</option>`).join('')}</select></label><label>Destination bench<select class="bench"></select></label></div><div class="actions"><button class="preview">Preview move</button><button class="commit" disabled>Commit move</button><button class="cancel" disabled>Cancel preview</button></div><output aria-live="polite"></output>`;
  const r=this.#r;
  r.querySelector('.preview').onclick=()=>{const s=r.querySelector('.specimen').value,to=r.querySelector('.bench').value;if(!previewMove(this.#v,s,to))return;this.#draft={s,to};this.#buttons();this.#message(`Preview: ${specimens[s]} from ${this.#v[s]} to ${to}. No changes saved.`);this.#mark(to);this.#motion(s,this.#v[s],to,false);r.querySelector('.commit').focus();};
  r.querySelector('.commit').onclick=()=>{if(!this.#draft)return;const {s,to}=this.#draft,from=this.#v[s],next=previewMove(this.#v,s,to);if(!next)return;this.#draft=null;this.#v=next;this.#draw(s);this.#mark(null);this.#buttons();this.#message(`Moved ${specimens[s]} to ${to}.`);this.#motion(s,from,to,true);r.querySelector('.preview').focus();this.dispatchEvent(new CustomEvent('glasshouse-change',{detail:this.value,bubbles:true,composed:true}));};
  r.querySelector('.cancel').onclick=()=>this.#cancel(true);
  for(const sel of r.querySelectorAll('select'))sel.addEventListener('change',()=>{if(this.#draft)this.#cancel(false);});
  this.#draw();this.#message('No pending move.');
 }
 connectedCallback(){this.#r.addEventListener('keydown',this.#key);this.#pref.addEventListener('change',this.#sync);}
 disconnectedCallback(){this.#r.removeEventListener('keydown',this.#key);this.#pref.removeEventListener('change',this.#sync);this.#clear();}
 #key=e=>{if(e.key==='Escape'&&this.#draft){e.preventDefault();this.#cancel(true);}};
 #sync=()=>{this.#clear();this.#draw();this.#mark(this.#draft?.to??null);};
 #message(s){this.#r.querySelector('output').textContent=s;}
 #buttons(){this.#r.querySelector('.commit').disabled=!this.#draft;this.#r.querySelector('.cancel').disabled=!this.#draft;}
 #draw(skip){const r=this.#r;r.querySelector('.placement').innerHTML=Object.entries(this.#v).filter(([s])=>s!==skip).map(([s,b])=>{const [x,y]=where[benches.indexOf(b)];return `<use href="#${s}" transform="translate(${x} ${y})"/>`;}).join('');r.querySelector('.readout').innerHTML=Object.entries(this.#v).map(([s,b])=>`<div><dt>${specimens[s]}</dt><dd>${b}</dd></div>`).join('');const sel=r.querySelector('.bench'),pick=sel.value;sel.innerHTML=benches.filter(b=>!Object.values(this.#v).includes(b)).map(b=>`<option value="${b}">${b}</option>`).join('');if([...sel.options].some(o=>o.value===pick))sel.value=pick;}
 #mark(to){const m=this.#r.querySelector('.marker');if(!to){m.setAttribute('opacity',0);return;}const [x,y]=where[benches.indexOf(to)];m.setAttribute('transform',`translate(${x} ${y})`);m.setAttribute('opacity',1);}
 #clear(){cancelAnimationFrame(this.#frame);this.#r.querySelector('.sled').setAttribute('opacity',0);}
 #cancel(focus){this.#draft=null;this.#sync();this.#buttons();this.#message('Preview canceled. Ledger unchanged.');if(focus)this.#r.querySelector('.preview').focus();}
 #motion(s,from,to,commit){
  this.#clear();if(this.#pref.matches){this.#draw();return;}const r=this.#r,sl=r.querySelector('.sled'),pane=r.querySelector('.pane');r.querySelector('.traveler').setAttribute('href','#'+s);
  const [x,y]=where[benches.indexOf(from)],[nx,ny]=where[benches.indexOf(to)];const start=performance.now();
  const step=now=>{const t=(now-start)/790;if(t>=1){this.#clear();this.#draw();return;}const u=Math.max(0,Math.min(1,(t-.17)/.62)),q=u*u*(3-2*u),end=Math.max(0,(t-.79)/.21);sl.setAttribute('opacity',String(Math.min(1,t/.12)*(1-end)));sl.setAttribute('transform',`translate(${x+(nx-x)*q} ${y+(ny-y)*q-18*Math.sin(Math.PI*u)})`);pane.setAttribute('transform',`translate(${end*32-6*(1-u)} ${-9*end})`);pane.setAttribute('opacity',String(.96-end*.85));if(commit&&t>=.8)this.#draw();this.#frame=requestAnimationFrame(step);};this.#frame=requestAnimationFrame(step);
 }
 get value(){return {...this.#v};}
 set value(v){const next=checkLedger(v);this.#draft=null;this.#v=next;this.#sync();this.#buttons();this.#message('No pending move.');}
}
if(globalThis.customElements&&!customElements.get('glasshouse-bench-ledger'))customElements.define('glasshouse-bench-ledger',BenchLedger);
