'use strict';
// A shared look is temporary until the recipient saves or edits it.
const defaults=['Bod','DM','Tall','Corm','Bod','Grotesk'];
const bodyFonts=['DM','Manrope','Jost','Lora'];
const bodyNames=['DM Sans','Manrope','Jost','Lora'];
const styleNames=['Original','Square','Soft','Pill'];
const scaleNames=['Compact','Regular','Large'];
const motionNames=['Reduced','Smooth','Expressive'];
const themeNames=['Light','Dark','System'];
const osDark=matchMedia('(prefers-color-scheme: dark)');
const isDemo=window.frameElement?.id==='designView' && parent!==window && typeof parent.studioLook==='function';
const editor=$('#studio');
const system=i=>({mark:i,palette:i,font:0,body:0,theme:i===4?1:0,shape:0,scale:1,movement:1,accent:''});
const bounds={mark:6,palette:mixes.length,font:faces.length,body:bodyNames.length,theme:3,shape:4,scale:3,movement:3};
const validHex=s=>typeof s==='string' && /^#[0-9a-f]{6}$/i.test(s);
function normal(raw,i){
 const base=system(i);
 if(!raw||typeof raw!=='object')return base;
 if(typeof raw.dark==='boolean')base.theme=Number(raw.dark);
 for(const [key,max] of Object.entries(bounds))if(Number.isInteger(raw[key])&&raw[key]>=0&&raw[key]<max)base[key]=raw[key];
 if(validHex(raw.accent))base.accent=raw.accent.toLowerCase();
 return base;
}
let settings=Object.fromEntries(names.map((_,i)=>[i,normal(prefs?.[i],i)]));
prefs={...settings}; saved=Array.isArray(saved)?[...new Set(saved.filter(i=>Number.isInteger(i)&&i>=0&&i<6))]:[];
let incoming=null;
function pack(p){return Object.keys(bounds).map(k=>p[k].toString(36)).join('')+p.accent.slice(1)}
function unpack(s,i){
 if(!/^[0-9a-z]{8}([0-9a-f]{6})?$/.test(s))return;
 const result=normal(Object.fromEntries(Object.keys(bounds).map((k,j)=>[k,parseInt(s[j],36)])),i);
 if(s.length===14)result.accent='#'+s.slice(8);
 return pack(result)===s?result:null;
}
const designLink=i=>location.href.split(/[?#]/)[0]+'#concept-'+(i+1)+'~'+pack(pref(i));
const darkMode=p=>p.theme===2?osDark.matches:p.theme===1;
function rgb(s){return s.slice(1).match(/../g).map(v=>parseInt(v,16))}
function lightness(s){
 const c=rgb(s).map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
 return c[0]*.2126+c[1]*.7152+c[2]*.0722;
}
function contrast(a,b){const x=lightness(a)+.05,y=lightness(b)+.05;return Math.max(x/y,y/x)}
function tint(from,to,t){const other=rgb(to);return '#'+rgb(from).map((v,i)=>Math.round(v+(other[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function themeColours(p){
 const m=mixes[p.palette],j=darkMode(p)?4:1;
 const bg=m[j],fg=m[j+1],raw=p.accent||m[j+2];
 let accent=raw;
 for(let t=1;t<=40&&contrast(accent,bg)<4.85;t++)accent=tint(raw,fg,t/40);
 return {bg,fg,accent,raw};
}
function signature(i){return fonts[pref(i).font]||defaults[i]}
function tokens(i){
 const p=pref(i),{bg,fg,accent}=themeColours(p);
 const display=signature(i);
 return `--bg:${bg};--fg:${fg};--accent:${accent};--display:${display};--hero:${fonts[p.font]||'Corm'};--weight:${display==='Grotesk'?700:400};--read:${bodyFonts[p.body]};--text-scale:${[.94,1,1.14][p.scale]};--radius:${['0px','0px','12px','999px'][p.shape]}`
}
function styleChrome(){
 const p=pref(),{bg,fg,accent}=themeColours(p), root=document.documentElement;
 const dark=darkMode(p);
 root.style.cssText=tokens(current)+`;--paper:${bg};--ink:${fg};--line:${tint(bg,fg,.19)};--muted:${tint(fg,bg,.3)};--soft:${tint(bg,fg,.06)};--photo-text:${dark?fg:bg};color-scheme:${dark?'dark':'light'}`;
 root.dataset.theme=dark?'dark':'light';root.dataset.motion=p.movement;root.dataset.shape=p.shape;root.dataset.type=p.font;root.dataset.scale=p.scale;
 $('meta[name="theme-color"]').content=bg;
}
function persist(indices=[current]){
 if(!isDemo){
  for(const i of indices)settings[i]=pref(i);
  store.write('prefs',settings);
  if(incoming!==null&&indices.includes(incoming)){
   incoming=null;
   if(location.hash.includes('~'))history.replaceState({i:current},'',hash(mode,current));
  }
 }
}
function readLook(){
 if(!location.hash.includes('~'))return;
 const match=location.hash.match(/^#concept-([1-6])~([a-z0-9]+)$/);if(!match)return;
 const i=Number(match[1])-1,look=unpack(match[2],i);if(!look)return;
 if(incoming!==null)prefs[incoming]=settings[incoming];
 incoming=i;prefs[i]=look;
}
const classicToggle=()=>`<button type="button" class="day-switch" title="Switch to ${darkMode(pref())?'light':'dark'} mode" aria-label="Switch to ${darkMode(pref())?'light':'dark'} mode" data-act="themeFlip">${icon(darkMode(pref())?'sun':'moon',20)}</button>`;
const pinIcon=(name,sz=18)=>`<svg aria-hidden="true" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${({
 mix:'<path d="m9 4 2.3 6.5L18 13l-6.7 2.5L9 22l-2.3-6.5L1 13l5.7-2.5Z M18 2v6M15 5h6M20 16v4M18 18h4"/>',
 undo:'<path d="M9 4 3 10l6 6M4 10h10c5 0 7 3 7 8"/>',
 desktop:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 19h2"/>',
 link:'<path d="M10 13a5 5 0 0 0 7 .4l3-3a5 5 0 0 0-7-7L11 5M14 11a5 5 0 0 0-7-.4l-3 3a5 5 0 0 0 7 7l2-2"/>',
 auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none"/>'
})[name]}</svg>`;
let studioTab=0, device='full',versions=[],statusTimer,resizeStudio;
const studioSections=['Colour','Fonts','Logos','Details'];
const option=(key,n,label,body,cl='',style='')=>`<button type="button" class="opt ${cl}" data-style="${key}" data-n="${n}" aria-label="${label}" title="${label}" aria-pressed="${pref()[key]===n}" style="${style}">${body||label}</button>`;
const group=(title,html,alt='')=>`<section class="design-group"><h3>${title}<small>${alt}</small></h3>${html}</section>`;
const choices=(k,labels,values=[])=>`<div class="choice-row">${labels.map((s,i)=>option(k,i,s,values[i])).join('')}</div>`;
function colourSection(p){
 const j=darkMode(p)?4:1,{raw}=themeColours(p);
 const palettes=mixes.map((m,i)=>option('palette',i,m[0],`<i class="spectrum" style="--one:${m[j]};--two:${m[j+2]};--three:${m[j+1]}"></i><span>${m[0]}</span>`,'pal')).join('');
 return group('Appearance',choices('theme',themeNames,[icon('sun',16)+'Light',icon('moon',16)+'Dark',pinIcon('auto',16)+'System']))+
 group('Palette',`<div class="pal-grid">${palettes}</div>`,mixes[p.palette][0])+
 group('Custom accent',`<div class="accent-row"><label class="custom-colour"><input type="color" value="${raw}" aria-label="Custom accent colour"><span id="hex">${raw.toUpperCase()}</span></label>
 <button data-studio="clear" class="text-action" ${p.accent?'':'disabled'}>Use palette colour</button></div>
 <p class="note" id="contrast-info">${contrastNote(p)}</p>`);
}
function contrastNote(p){
 const {accent,raw}=themeColours(p);
 return raw===accent?'Choose a colour for buttons and highlights.':`Using ${accent.toUpperCase()} for readable contrast. Your chosen colour is saved.`;
}
function typeSection(p){
 const samples=(k,names,types)=>`<div class="type-grid ${k}">${names.map((s,i)=>option(k,i,s,`<span style="font-family:${types[i]||defaults[current]}">Aa</span><small>${s}</small>`,'type-opt')).join('')}</div>`;
 return group('Headlines',samples('font',faces,fonts),faces[p.font])+
 group('Body text',samples('body',bodyNames,bodyFonts),bodyNames[p.body])+
 group('Text size',choices('scale',scaleNames));
}
function markSection(p){
 return group('Brand mark',`<div class="logo-picks">${logos.map((s,i)=>option('mark',i,s,mark(i)+'<small>'+s+'</small>','logo-opt')).join('')}</div>`,logos[p.mark])+
 `<a class="download-mark" href="marks/${p.mark+1}.svg" download="AmiIdara-${logos[p.mark]}.svg">${icon('download',18)}Download ${logos[p.mark]} SVG</a>`;
}
function detailSection(p){
 return group('Button shape',`<div class="shape-grid">${styleNames.map((s,i)=>option('shape',i,s,`<i style="border-radius:${i?['','0','7px','99px'][i]:[3,4,5].includes(current)?'99px':'0'}"></i>${s}`)).join('')}</div>`)+
 group('Motion',choices('movement',motionNames))+
 `<p class="note">Motion follows your device’s reduced motion setting.</p>
 <div class="replicate"><h3>One look across all six</h3><p>Copy these colours, fonts, logo and details to every concept. Each layout stays the same.</p>
 <button data-studio="all" class="pill brown">Apply to all six</button></div>`
}


function controls(keepScroll=false){
 const p=pref(),scroller=$('.options-pane',editor),prev=keepScroll?scroller.scrollTop:0;
 const from=document.activeElement,action=from?.dataset?.style,index=from?.dataset?.n;
 $('.studio-name',editor).textContent=names[current];
 $('.studio-save',editor).innerHTML=heart(current);
 $('.studio-save button',editor).removeAttribute('data-act');
 $('.studio-save button',editor).dataset.studio='favourite';
 $('.actions-bar [data-studio="undo"]',editor).disabled=versions.length===0;
 $$('.tabs button',editor).forEach((btn,i)=>btn.setAttribute('aria-pressed',i===studioTab));
 scroller.innerHTML=[colourSection,typeSection,markSection,detailSection][studioTab](p);
 scroller.scrollTop=prev;
 if(action)$(`[data-style="${action}"][data-n="${index}"]`,editor)?.focus({preventScroll:true});
}
function notice(s){
 const el=$('.studio-notice',editor);if(!el)return;
 clearTimeout(statusTimer);el.textContent=s;
 statusTimer=setTimeout(()=>{el.textContent=''},2400);
}
function studioLook(){return {id:current,p:{...pref()}}}
function acceptDesign(data){
 if(!isDemo)return;
 const changed=current!==data.id||mode!=='site';
 current=data.id;prefs[current]=normal(data.p,current);
 if(changed)render('site');else refresh();
}
function previewLook(){
 const frame=$('#designView',editor);
 if(frame?.contentWindow?.acceptDesign)frame.contentWindow.acceptDesign(studioLook());
}
function sizePreview(){
 const well=$('.device-area',editor),frame=$('#designView',editor);if(!frame||!well.clientWidth)return;
 const w=well.clientWidth,h=well.clientHeight,compact=matchMedia('(max-width: 850px)').matches;
 const phone=device==='phone'||compact;
 const width=phone?390:Math.max(1140,w);
 const gutter=compact&&!matchMedia('(max-height:560px)').matches?112:0;
 const zoom=phone?Math.min(1,Math.max(1,w-gutter)/width,h/(compact?575:775)):w/width;
 frame.style.width=width+'px';
 frame.style.height=Math.ceil(Math.min(h/zoom,phone?850:Infinity))+'px';
 frame.style.transform=`translate(-50%,-50%) scale(${zoom})`;
 frame.classList.toggle('phone',phone);
 $$('.device-controls button',editor).forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.studio===device))
}
function openStudio(){
 if(isDemo||editor.open)return;
 versions=[];studioTab=0;device='full';
 editor.innerHTML=`<header class="studio-top"><h2 id="studio-title">${icon('tune',21)} Personalise</h2>
 <div class="studio-selector"><button data-studio="prev" aria-label="Previous design">${icon('prev')}</button><span class="studio-name" aria-live="polite"></span><button data-studio="next" aria-label="Next design">${icon('next')}</button></div>
 <div class="studio-end"><button class="pill brown" data-studio="view">${mode==='site'?'Done':'View website'}</button><button aria-label="Close personalisation" data-studio="close">${icon('close',22)}</button></div></header>
 <section class="canvas"><div class="studio-bar"><div class="studio-save"></div><span class="live-label">Live preview</span>
 <div class="device-controls"><button data-studio="full" aria-label="Desktop preview" title="Desktop preview">${pinIcon('desktop')}</button><button data-studio="phone" aria-label="Phone preview" title="Phone preview">${pinIcon('phone')}</button></div>
 <button data-studio="copy" title="Copy look link" aria-label="Copy look link" class="copy-look">${pinIcon('link')}<span>Copy look link</span></button></div>
 <div class="device-area"><iframe id="designView" title="Interactive website preview" src="./index.html?preview=live"></iframe></div>
 </section>
 <section class="studio-options"><div class="tabs" role="group" aria-label="Personalisation options">${studioSections.map((s,i)=>`<button data-studio="tab" data-n="${i}">${s}</button>`).join('')}</div>
 <div class="options-pane"></div><div class="actions-bar"><button data-studio="mix">${pinIcon('mix')} Surprise me</button>
 <button data-studio="undo">${pinIcon('undo')} Undo</button><button data-studio="reset">Reset</button></div></section>
 <div aria-live="polite" class="studio-notice"></div>`;
 editor.showModal();controls();
 resizeStudio=new ResizeObserver(sizePreview);resizeStudio.observe($('.device-area',editor));sizePreview();
}
function rememberState(){versions.push({values:{...prefs},id:current});if(versions.length>60)versions.shift()}
function updateDesign(changes,track=true,redraw=true){
 if(track)rememberState();
 prefs[current]=normal({...pref(),...changes},current);
 persist();styleChrome();previewLook();if(redraw)controls(true);
}
function themeFlip(){
 const p=pref();prefs[current]={...p,theme:darkMode(p)?0:1};persist();refresh();
 $('.day-switch')?.focus({preventScroll:true});
}
function randomise(){
 const pick=(n,old)=>((old??0)+1+Math.floor(Math.random()*(n-1)))%n;
 const p=pref();
 updateDesign({palette:pick(mixes.length,p.palette),font:pick(faces.length,p.font),body:pick(bodyNames.length,p.body),mark:pick(6,p.mark),shape:pick(4,p.shape),theme:Math.round(Math.random()),accent:''});
 notice('New combination saved');
}
function endStudio(openSite=false){
 const old=mode;
 editor.close();resizeStudio?.disconnect();editor.innerHTML='';
 if(location.hash==='#personalise')history.replaceState({i:current},'','#gallery');
 if(openSite&&old!=='site')go('site',current);else{
   if(!list().includes(current))filter=0;
   if(old==='site'&&location.hash.split('~')[0]!==hash('site',current))go('site',current,true);
   else if(old==='gallery'){styleChrome();changeSelection(current)}
   else refresh();
 }
 if(!openSite)$('[data-act="tune"]')?.focus({preventScroll:true})
}
editor.addEventListener('cancel',e=>{e.preventDefault();endStudio()});
editor.addEventListener('click',async e=>{
 const opt=e.target.closest('[data-style]'),btn=e.target.closest('[data-studio]');
 if(opt){
  const key=opt.dataset.style,n=Number(opt.dataset.n);
  if(n!==pref()[key]||key==='palette'&&pref().accent)updateDesign({[key]:n,...(key==='palette'?{accent:''}:{})});
  return;
 }
 if(!btn)return;
 const a=btn.dataset.studio;
 switch(a){
 case 'close':endStudio();break;
 case 'view':endStudio(true);break;
 case 'full':case 'phone':device=a;sizePreview();break;
 case 'tab':studioTab=Number(btn.dataset.n);controls();break;
 case 'mix':randomise();break;
 case 'prev':case 'next':
  current=(current+(a==='prev'?5:1))%6;
  styleChrome();controls();previewLook();break;
 case 'reset':updateDesign(system(current));notice('Original design restored');break;
 case 'favourite':
  saved=has(current)?saved.filter(n=>n!==current):[...saved,current];store.write('saved',saved);
  if(has(current))persist();controls(true);notice(has(current)?'Saved to favourites':'Removed from favourites');
  $('.studio-save button',editor).focus({preventScroll:true});break;
 case 'clear':updateDesign({accent:''});break;
 case 'undo':{
  const prev=versions.pop();if(!prev)break;
  const keys=names.map((_,i)=>i).filter(i=>prefs[i]!==prev.values[i]);
  prefs=prev.values;current=prev.id;persist(keys);styleChrome();controls(true);previewLook();notice('Last change undone');break;
 }
 case 'all':{
  rememberState();const base=pref(),look=base.font?base:{...base,font:fonts.indexOf(defaults[current])};
  for(let i=0;i<names.length;i++)prefs[i]={...look};
  persist([0,1,2,3,4,5]);styleChrome();previewLook();controls(true);notice('Applied to all six designs');break;
 }
 case 'copy':{
  const url=designLink(current);
  try{await navigator.clipboard.writeText(url);notice('Link copied with your design choices')}
  catch{const field=document.createElement('input');field.value=url;field.readOnly=true;field.setAttribute('aria-label','Link to your design');field.className='manual-link';btn.replaceWith(field);field.select();field.addEventListener('blur',()=>field.replaceWith(btn),{once:true})}
  break;
 }
 }
});
editor.addEventListener('input',e=>{
 if(e.target.type!=='color')return;
 if(e.target.dataset.changing!=='true'){rememberState();e.target.dataset.changing='true'}
 updateDesign({accent:e.target.value},false,false);
 $('#hex',editor).textContent=e.target.value.toUpperCase();
 $('#contrast-info',editor).textContent=contrastNote(pref());
 $('[data-studio="clear"]',editor).disabled=false;
 $('[data-studio="undo"]',editor).disabled=false;
});
editor.addEventListener('change',e=>{if(e.target.type==='color')delete e.target.dataset.changing});
osDark.addEventListener('change',()=>{
 if(editor.open){styleChrome();controls(true);previewLook()}else refresh()
});
if(isDemo){
 document.documentElement.classList.add('demo');
 const data=parent.studioLook();current=data.id;prefs[current]=normal(data.p,current);render('site')
}else readRoute();

