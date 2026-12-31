'use strict';
const businessWhatsApp='2349010488340';
const whatsappDraft=(text,recipient=businessWhatsApp)=>'https://wa.me/'+recipient+'?text='+encodeURIComponent(text);
const chatIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="M3.9 16.8a9.45 9.45 0 1 1 3.3 3.3L2 22Z"/><path stroke="none" fill="currentColor" d="M8.5 6.8c.45-.08.82.1 1 .54l.93 2.12c.1.28.07.47-.1.73l-.83 1.07a7.38 7.38 0 0 0 3.7 3.28l1.14-1.25c.19-.21.42-.26.69-.15l2.12 1c.29.14.41.34.38.67-.16 1.82-1.45 2.76-3.13 2.53-3.92-.63-7.92-4.44-8.14-7.77-.06-1.41.77-2.66 2.24-2.77Z"/></svg>';
function bindWhatsApp(container,recipient=businessWhatsApp){
 const draft=$('.copytext',container),link=$('.wa-draft',container);
 const update=()=>{const message=draft.value.trim();link.href=whatsappDraft(message,recipient);link.hidden=!message};
 draft.addEventListener('input',update);
 update();
}
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const main=$('#app'), panel=$('#panel');
const store={read(key,init){try{return JSON.parse(localStorage.getItem('ai-v1-'+key))??init}catch{return init}},write(key,val){try{localStorage.setItem('ai-v1-'+key,JSON.stringify(val))}catch{}}};
const pad=n=>String(n).padStart(2,'0');
const art=(name)=>'assets/'+name+'.webp';
const symbols={
 heart:'<path d="M20.7 5.9a5.55 5.55 0 0 0-8 0l-.7.76-.76-.76a5.55 5.55 0 0 0-8 0c-2.17 2.33-1.85 5.65.14 7.85L12 21.4l8.55-7.66c2.1-2.16 2.21-5.67.15-7.84Z"/>',
 tune:'<path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>',
 prev:'<path d="m14.7 5-7 7 7 7"/>',next:'<path d="m9.3 5 7 7-7 7"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',check:'<path d="m4 12 5 5L20 6"/>',
 download:'<path d="M4 16v4h16v-4M12 3v12M7 10l5 5 5-5"/>',menu:'<path d="M2 8h20M2 16h20"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h1"/>',
 moon:'<path d="M20.6 14.4A9 9 0 0 1 9.6 3.3a9 9 0 1 0 11 11.1Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',
};
const icon=(n,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${symbols[n]}</svg>`;
const names=['The Atelier','Form & Line','Rouge','In Bloom','After Hours','Studio Joy'];
const headlines=['The <em>Atelier</em>','Form <em>& Line</em>','<em>Rouge</em>','In <em>Bloom</em>','After <em>Hours</em>','Studio <em>Joy</em>'];
const desc=['An intimate look at bespoke womenswear and the art of couture.','A pared-back shop for modern tailoring and everyday essentials.','A fashion editorial built around colour, volume and movement.','A garden wedding, from the first fitting to the flowers on the table.','Eveningwear, party styling and a night planned down to the last toast.','A playful studio for personal styling, creative launches and celebrations.'];
const alt=['A model in copper satin looking over her shoulder','A seated model in a tailored ivory suit','Sculptural red couture on a scarlet backdrop','A candlelit wedding table in a green garden','A guest in sequins dancing at an evening party','Orange lilies and tangerines against a pink backdrop'];
const logos=['Original','Letterspace','Starburst','Camellia','Monogram','Petal'];
const mixes=[
 ['Cocoa','#faf4eb','#351b11','#834127','#251813','#ffeeda','#efb78f'],
 ['Chalk','#f9f9f7','#191a19','#344852','#17191a','#faf9f6','#bdd7dc'],
 ['Carmine','#fff1ef','#380c10','#bc1523','#21090c','#fff2e9','#ff8276'],
 ['Olive','#f6f5e9','#283828','#4b5d30','#15251e','#faf3de','#d3db98'],
 ['Champagne','#f4ebdc','#251c13','#775021','#141210','#faf0e1','#dfbb83'],
 ['Sorbet','#ffe3e8','#4d1320','#af2715','#401022','#ffe4e9','#ffb494']
];
const faces=['Signature','Romantic','Modern','Editorial','Bold'];
const fonts=['','Corm','DM','Bod','Grotesk'];
const categories=['All','Fashion','Fashion & Events'];
const cat=i=>categories[i<3?1:2];
let prefs=store.read('prefs',{}),saved=store.read('saved',[]),current=0,filter=0,mode='gallery',panelMode='',activePiece=null,chosenSize='',story=0,editFilter=0,plan=0,thumbFocus=false;
const initial=i=>({mark:i,palette:i,font:0,dark:i===4});
const pref=(i=current)=>prefs[i]||initial(i);
const cssVars=(i=current)=>{
 const {palette,font,dark}=pref(i),pal=mixes[palette],j=dark?4:1;
 return `--bg:${pal[j]};--fg:${pal[j+1]};--accent:${pal[j+2]};--display:${fonts[font]||['Bod','DM','Tall','Corm','Bod','Grotesk'][i]};--hero:${fonts[font]||'Corm'};--weight:${font===4?700:400}`;
};
const mark=(index,cl='')=>`<span role="img" aria-label="Ami’Idara · ${logos[index]}" class="wordmark m${index} ${cl}" style="--logo:url('marks/${index+1}.svg')"></span>`;
const has=i=>saved.includes(i);
function heart(i,cl=''){
 const title=has(i)?'Remove '+names[i]+' from favourites':'Save '+names[i]+' to favourites';
 return `<button class="heart ${cl} ${has(i)?'liked':''}" aria-label="${title}" aria-pressed="${has(i)}" title="${title}" data-act="fave" data-n="${i}">${icon('heart',22)}</button>`
}
const personalise=()=>`<button class="pill brown" data-act="tune" aria-label="Personalise ${names[current]}">${icon('tune',19)}<span>Personalise</span></button>`;
const switcher=(action)=>`<div class="switch"><button class="round" data-act="${action}" data-n="-1" aria-label="Previous ${action==='story'?'look':'concept'}">${icon('prev')}</button><button class="round" data-act="${action}" data-n="1" aria-label="Next ${action==='story'?'look':'concept'}">${icon('next')}</button></div>`;
const header=()=>`<header class="gallery-head">
 <button data-act="home" class="brand" aria-label="Ami’Idara home">${mark(0)}</button>
 <nav aria-label="Design gallery"><button data-act="home" ${mode==='gallery'?'aria-current="page"':''}>Website concepts</button><button data-act="logos" ${mode==='logos'?'aria-current="page"':''}>Logo studio</button></nav>
 <div class="tools"><button class="saved-btn" data-act="saved" aria-label="Favourites, ${saved.length} saved">${icon('heart')}<span>Favourites</span>${saved.length?`<b>${saved.length}</b>`:''}</button>${personalise()}</div>
</header>`;
const list=()=>names.map((_,i)=>i).filter(i=>!filter||cat(i)===categories[filter]);
function hero(){
 const i=current, cfg=pref(),items=list(),width=(items.indexOf(i)+1)/items.length*100;
 return `<section class="hero slide${i} ${cfg.font>1?'custom':''}" aria-label="Featured concept" aria-roledescription="carousel" style="${cssVars()}">
 <img class="hero-img" src="${art('cover'+(i+1))}" alt="${alt[i]}" fetchpriority="high" draggable="false">
 <div class="intro" aria-live="polite" aria-atomic="true">
 <div class="eyebrow"><span>Concept ${pad(i+1)}</span><i></i>${cat(i)}</div>
 <h1>${headlines[i]}</h1><p>${desc[i]}</p>
 <div class="actions"><button class="pill ivory" data-act="open" data-n="${i}">View website</button>${heart(i,'round')}</div>
 </div><div class="pagination"><span class="count">${pad(items.indexOf(i)+1)}<i><b style="width:${width}%"></b></i>${pad(items.length)}</span>${switcher('step')}</div>
 </section>`
}
const galleryFooter=()=>`<footer class="gallery-foot"><span>Design study for <a href="https://www.instagram.com/amiidara_/" rel="noopener" target="_blank">@amiidara_</a></span><span>AI campaign imagery · Sample collections and services</span></footer>`;
function selector(){
 return `<section class="selector"><div class="sel-head"><h2>Explore concepts</h2>
 <div class="filters" aria-label="Filter concepts">${categories.map((s,i)=>`<button data-act="filter" data-n="${i}" aria-pressed="${filter===i}">${s}</button>`).join('')}</div></div>
 <div class="concepts ${filter?'filtered':''}">${list().map(i=>`<button class="tile slide${i}" data-act="choose" data-n="${i}" aria-label="Preview ${names[i]}" aria-pressed="${current===i}">
 <span class="thumb"><img alt="" src="${art('thumb'+(i+1))}" draggable="false">${has(i)?icon('heart',16):''}</span>
 <span class="tile-name"><small>${pad(i+1)}</small>${names[i]}</span>
 </button>`).join('')}</div></section>`
}
function collection(){
 main.innerHTML=header()+hero()+selector()+galleryFooter()
}
function changeSelection(i,backToTop=false){
 current=i;
 if(!list().includes(i))filter=0;
 if(mode!=='gallery'){go('gallery');return}
 $('.hero').outerHTML=hero(); $('.selector').outerHTML=selector();$('.gallery-head').outerHTML=header();
 if(backToTop&&scrollY>40)window.scrollTo({top:0,behavior:motion()});
}
function logoStudio(){
 main.innerHTML=header()+`<section class="logo-page"><div class="logo-title"><div><div class="label">Brand identity</div><h1>Logo <em>studio</em></h1></div><p>Try a mark on <button data-act="picker" class="underline">${names[current]}</button> or download a transparent SVG. Each design can have its own logo.</p></div>
 <div class="logo-grid">${logos.map((n,i)=>`<article style="${cssVars(i)}"><button class="logo-sample" data-act="useMark" data-n="${i}" aria-label="Try ${n} on ${names[current]}">${mark(i)}</button>
 <div class="logo-info"><span>${n}</span><button data-act="useMark" data-n="${i}" class="underline">${pref().mark===i?'View on site':'Try on site'}</button>
 <a href="marks/${i+1}.svg" download="AmiIdara-${n}.svg" class="download" title="Download ${n} SVG" aria-label="Download ${n} SVG">${icon('download')}</a></div></article>`).join('')}</div>
 <p class="fine">Original is a vector redraw of the supplied wordmark. The other five marks are new proposals.</p></section>`+galleryFooter()
}
const motion=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth';
const hash=(view,i)=>view==='site'?'#concept-'+(i+1):view==='logos'?'#logos':'#gallery';
function go(view,i=current,replace=false){
 current=i; if(!list().includes(current))filter=0;
 const target=hash(view,i);
 if(location.hash!==target){try{history[replace?'replaceState':'pushState']({i},'',target)}catch{ /* local document viewers can disable navigation */ }}
 render(view);
}
function render(view){
 if(panel.open)panel.close();mode=view;story=0;editFilter=0;plan=0;
 document.title='Ami’Idara — '+(view==='site'?names[current]:view==='logos'?'Logo studio':'Website concepts');
 if(mode==='site')website();else if(mode==='logos')logoStudio();else collection();
 window.scrollTo({top:0,behavior:'instant'});document.body.classList.remove('immersive')
}
function readRoute(){
 const num=location.hash.match(/^#concept-([1-6])$/);
 if(num)current=+num[1]-1;
 if(!list().includes(current))filter=0;
 render(num?'site':location.hash==='#logos'?'logos':'gallery')
}
window.addEventListener('popstate',readRoute);
function refresh(){
 if(mode==='site'){
  $('.site').setAttribute('style',cssVars());
  $('.site').classList.toggle('font-change',!!pref().font);
  $$('.site .wordmark').forEach(el=>el.outerHTML=mark(pref().mark));
  $('.preview-tools').outerHTML=toolbar()
 }else if(mode==='logos')logoStudio();
 else{
   $('.hero').style.cssText=cssVars();
   $('.hero').classList.toggle('custom',pref().font>1);
   $('.gallery-head').outerHTML=header();$('.selector').outerHTML=selector();
   $('.hero .heart').outerHTML=heart(current,'round')
 }
}

const pieces=[
 ['Copper drape','590c-0','A low, folded neckline wraps over one shoulder. The satin gathers at the hip and falls into a small train.','Copper satin','Gowns'],
 ['The ivory suit','590c-1','Wide-leg trousers sit just below the waist. Wear the longline jacket closed or loose over a silk vest.','Soft suiting','Tailoring'],
 ['The sculpted rose','590c-2','A single gathered shoulder gives this fitted dress its shape. Keep the neckline bare and add a small gold stud.','Scarlet taffeta','Gowns'],
 ['Porcelain','590c-3','A fitted black bodice meets a cloud of ivory folds. The contrast draws the eye down to the full skirt.','Two-tone taffeta','Gowns'],
 ['In the workroom','4373-0','Fine stitches keep the drape in place without interrupting the fall of the fabric.','Hand finishing','Craft'],
 ['The Sunday set','4373-1','An airy, oversized blue shirt and a pair of deep navy trousers. Tuck in one side to give the waist a little shape.','Cotton & twill','Separates'],
 ['Open back','4373-2','A high front and a low back frame the shoulders. A sculpted sleeve holds its shape as you move.','Black crepe','Tailoring'],
 ['Merlot','4373-3','Soft folds across the collarbone give way to an uninterrupted sweep of wine-red fabric.','Wine jersey','Gowns'],
 ['Garden vows','d997-0','Carry the ivory of a satin gown through the day with arum lilies, pale linens and a light veil.','Bridal styling','Weddings'],
 ['The first toast','d997-1','A tower of glasses catches candlelight. Gather the room for a toast before the evening shifts to the dance floor.','Table styling','Parties'],
 ['Citrus lunch','d997-2','Pair a striped canopy with orange blooms, citrus and gingham napkins for a birthday lunch in the sun.','Tables & flowers','Lunches'],
 ['Blush volume','d997-3','Full sleeves in petal pink frame the face. Finish with a polished bun and one pair of gold drops.','Occasion styling','Styling']
];
const img=(n,cl='')=>`<img class="${cl}" src="${art(pieces[n][1])}" alt="${pieces[n][0]} · ${pieces[n][3]}" loading="${cl==='detail-img'?'eager':'lazy'}" width="${n<4?506:762}" height="${n<4?762:506}">`;
const cover=(n,cl='')=>`<img class="${cl}" src="${art('cover'+(n+1))}" alt="${alt[n]}">`;
const jump=(label,id,cl='')=>`<button class="${cl}" data-act="jump" data-id="${id}">${label}</button>`;
const call=(label,cl='cta')=>`<button class="${cl}" data-act="enquire">${label}</button>`;
const detail=(n,label,cl='')=>`<button class="${cl}" data-act="detail" data-n="${n}">${label}</button>`;
const card=n=>detail(n,`<div class="item-img">${img(n)}</div><div class="item-name"><h3>${pieces[n][0]}</h3>${icon('plus',19)}</div><p>${pieces[n][3]}</p>`,'item');
const links=[
 [['Collection','collection'],['Process','process'],'Request a fitting'],
 [['Shop the edit','collection'],['Style notes','notes'],'Size enquiry'],
 [['Lookbook','lookbook'],['Colour stories','collection'],'Enquire'],
 [['Services','services'],['Moodboard','collection'],'Plan a wedding'],
 [['The evening','services'],['Gallery','collection'],'Plan a party'],
 [['Our work','collection'],['Studio menu','services'],'Start a brief']
];
const toolbar=()=>`<div class="preview-tools"><button data-act="home" class="back">${icon('grid',18)}<span>All concepts</span></button><div class="mini-switch">${switcher('change')}<button data-act="picker" class="site-name">${pad(current+1)} <span>${names[current]}</span></button></div><div class="preview-end">${heart(current)}${personalise()}<button data-act="hide" aria-label="Hide concept controls" title="Hide concept controls">${icon('expand',17)}</button></div></div>`;
function siteHead(){
 const l=links[current];return `<header class="inner-head"><button class="mobile-menu" data-act="menu" aria-label="Open website menu">${icon('menu',26)}</button>
 <button class="inner-brand" data-act="jump" data-id="top" aria-label="Ami’Idara, top">${mark(pref().mark)}</button>
 <nav>${jump(...l[0])}${jump(...l[1])}</nav>${call(l[2],'contact-link')}</header>`
}
function siteFoot(){
 return `<footer class="end"><div class="foot-top"><button data-act="jump" data-id="top" aria-label="Top of website">${mark(pref().mark)}</button><a href="https://www.instagram.com/amiidara_/" target="_blank" rel="noopener">@amiidara_</a>
 <a class="wa-contact" href="${whatsappDraft('Hello Ami’Idara, I’d like to find out more about '+names[current]+'.')}" target="_blank" rel="noopener noreferrer">${chatIcon} WhatsApp</a>${call(links[current][2],'underline')}</div>
 <div class="foot-note">Website concept · AI imagery and illustrative offerings. Review your enquiry in WhatsApp before sending.</div></footer>`
}
function website(){
 main.innerHTML=toolbar()+`<button class="restore" data-act="hide" aria-label="Show concept controls">${icon('grid',19)}<span>Concepts</span></button>
 <article class="site s${current} ${pref().font?'font-change':''}" style="${cssVars()}">${siteHead()}${[atelier,line,rouge,bloom,hours,joy][current]()}${siteFoot()}</article>`;
}
const faq=(a,b)=>`<details><summary>${a}${icon('plus')}</summary><p>${b}</p></details>`;
function atelier(){
 return `<section class="atelier"><div class="atelier-photo">${cover(0)}</div>
 <div class="atelier-copy"><div class="label">Made to measure</div><h1>The art <br>of <em>drape</em></h1>
 <p>It starts with a length of satin and the way you want to feel when you walk into the room.</p>
 ${jump('Explore the gowns','collection','cta')}</div></section>
 <section class="block" id="collection"><div class="center"><div class="label">The occasion collection</div><h2>Three <em>silhouettes</em></h2></div>
 <div class="triptych">${[0,3,7].map(card).join('')}</div></section>
 <section class="process" id="process"><div><div class="label">From sketch to fitting</div><h2>In the <em>workroom</em></h2>
 ${faq('The consultation','Bring one reference you love and tell us about the occasion. We’ll look at the neckline, length and fabric together.')}
 ${faq('The first fitting','A pinned version lets you sit, walk and turn in the shape before we commit to the final fabric.')}
 ${faq('Finishing touches','Bring your shoes to the final fitting so the hem falls exactly where you want it.')}
 ${call('Request a fitting')}</div>${img(4)}</section>`
}
const filters2=['All pieces','Tailoring','Separates','Gowns'];
function lineGrid(){
 return `<div class="line-grid"><div class="shop-tabs">${filters2.map((s,i)=>`<button data-act="edit" data-n="${i}" aria-pressed="${editFilter===i}">${s}</button>`).join('')}</div>
 <div class="shop-grid">${[1,5,6,3].filter(n=>!editFilter||pieces[n][4]===filters2[editFilter]).map(card).join('')}</div></div>`
}
function line(){
 return `<section class="line-hero"><div><h1>The everyday edit</h1>${jump('View all pieces','collection','underline')}</div>
 <div class="line-images">${detail(1,cover(1)+'<span>The ivory suit</span>') }${detail(5,img(5)+'<span>The Sunday set</span>')}</div></section>
 <section class="block" id="collection"><h2>Shop the edit</h2>${lineGrid()}</section>
 <section id="notes" class="line-notes">${img(6)}<div><div class="label">Style notes</div><h2>Leave the back bare.</h2><p>A high collar frames your face. A deep back keeps the rest simple. Just add a pair of sculpted earrings.</p>${detail(6,'View the look','cta')}</div></section>`
}
const stories=[[2,'In full<br>colour','Scarlet'],[7,'Slow<br>burn','Merlot'],[6,'Into the<br>shadow','Noir']];
function lookbook(){
 return `<section class="lookbook look${story}" id="lookbook">
 ${story?img(stories[story][0]):cover(2)}
 <div class="poster"><div class="label">The colour issue</div><h1>${stories[story][1]}</h1>${detail(stories[story][0],'Discover this look','cta')}</div>
 <div class="story-foot"><span class="label">${stories[story][2]} &nbsp; / &nbsp; ${pad(story+1)} of 03</span>${switcher('story')}</div></section>`
}
function rouge(){
 return lookbook()+`<section class="block" id="collection"><h2>Colour stories</h2><div class="triptych">${stories.map(([n])=>card(n)).join('')}</div></section>
 <div class="rouge-end"><h2>Make it yours.</h2>${call('Talk to the studio')}</div>`
}
function bloom(){
 return `<section class="bloom"><div class="bloom-copy"><div class="label">Bridal styling & wedding planning</div><h1>The dress.<br><em>The day.</em></h1><p>One thread of ivory, from the silk of your gown to the flowers on the table.</p>${call('Plan a wedding')}</div>
 <div class="garden">${cover(3)}${img(8)}</div></section>
 <section id="services" class="block promise"><div class="center"><div class="label">Our services</div><h2>Together, <em>from the start</em></h2></div><div>
 <article><h3>Bridal wardrobe</h3><p>Choose your ceremony gown, an evening change and a shared palette for your bridal party.</p></article>
 <article><h3>Wedding design</h3><p>Carry a favourite detail from your dress into the invitations, flowers and place settings.</p></article>
 <article><h3>Planning the day</h3><p>Map out arrivals, coordinate suppliers and leave room for a quiet moment together.</p></article></div></section>
 <section id="collection" class="mood"><h2>Garden <em>moodboard</em></h2>
 <div>${detail(8,img(8))}${detail(3,img(3))}${detail(9,img(9))}</div>${call('Start a wedding brief')}</section>`
}
const evenings=[
 ['Private dinner','Welcome drinks','A candlelit supper','Dessert & a toast','A low-backed black dress and silver earrings pick up the glint of glassware.'],
 ['Birthday','Portraits on arrival','Cake & speeches','After-party','Start in wine-red draping, then change into sequins for the dance floor.'],
 ['Gala','Cocktail reception','Dinner & awards','Dancing','A two-tone ballgown makes an entrance against a candlelit room.']
];
function schedule(){
 const e=evenings[plan];
 return `<section id="services" class="block schedule"><div><div class="label">Plan the evening</div><h2>Set the <em>tone</em></h2>
 <div class="shop-tabs">${evenings.map(([s],i)=>`<button data-act="evening" data-n="${i}" aria-pressed="${plan===i}">${s}</button>`).join('')}</div>
 <ol>${e.slice(1,4).map((x,i)=>`<li><time>${['6 pm','8 pm','10 pm'][i]}</time>${x}</li>`).join('')}</ol><p>${e[4]}</p>${call('Start a party brief')}</div>${img([6,7,3][plan])}</section>`
}
function hours(){
 return `<section class="hours">${cover(4)}<div><div class="label">Eveningwear & private events</div>
 <h1>After<br><em>Hours</em></h1>${jump('Design your night','services','cta')}</div></section>`+schedule()+`<section class="block night-pics" id="collection"><h2>The guest <em>list</em></h2><div class="triptych">${[7,9,6].map(card).join('')}</div></section>`
}
function joy(){
 return `<section class="joy"><div><h1>Dress up.<br>Show <em>up.</em></h1><p>What you wear, where you gather and all the delicious details in between.</p>${call('Start a brief')}</div><div class="paper">${cover(5)}${img(11)}</div></section>
 <div class="ribbon"><span>Personal styling</span><i>✳</i><span>Parties</span><i>✳</i><span>Brand launches</span></div>
 <section class="block joy-grid" id="collection"><h2>On the pinboard</h2><div class="triptych">${[10,11,2].map(card).join('')}</div></section>
 <section class="block services-joy" id="services"><h2>Studio menu</h2>
 ${faq('Style me','Choose a hero piece, play with colour and build an outfit around the mood of your invitation.')}
 ${faq('Throw a party','From the dress code to a table of your favourite foods, we’ll sketch a celebration around your guests.')}
 ${faq('Launch a brand','Set the scene for a new collection with a launch concept, creative direction, styling and a guest experience.')}
 ${call('Build my brief')}</section>`
}

let timeout;
function message(text){
 const el=$('.toast');el.textContent=text;el.classList.add('show');clearTimeout(timeout);
 timeout=setTimeout(()=>el.classList.remove('show'),2600);
}
function sheet(type,title,content){
 const oldPos=panelMode===type&&panel.open?panel.scrollTop:0;
 const focusTarget=panel.open&&panelMode===type?document.activeElement.dataset:null;
 panelMode=type;panel.className=type;
 panel.innerHTML=`<div class="sheet-head"><h2 id="dialogTitle">${title}</h2><button class="x" data-act="close" aria-label="Close">${icon('close',24)}</button></div><div class="sheet-content">${content}</div>`;
 if(!panel.open)panel.showModal();
 panel.scrollTop=oldPos;
 if(focusTarget?.act)$(`[data-act="${focusTarget.act}"]${focusTarget.n!=null?'[data-n="'+focusTarget.n+'"]':''}`,panel)?.focus({preventScroll:true});
}
function tune(){
 const p=pref();
 sheet('tuning','Personalise',`<div class="sample" style="${cssVars()}">${mark(p.mark)}<span>${names[current]}</span></div>
 <div class="row"><b>Appearance</b><div class="seg">${['Light','Dark'].map((n,i)=>`<button data-act="dark" data-n="${i}" aria-pressed="${+p.dark===i}">${icon(i?'moon':'sun',16)}${n}</button>`).join('')}</div></div>
 <div class="row"><b>Palette</b><span>${mixes[p.palette][0]}</span></div>
 <div class="swatches">${mixes.map(([s,a,b,c,d,e,f],i)=>`<button data-act="palette" data-n="${i}" aria-pressed="${p.palette===i}" aria-label="${s}" title="${s}" style="background:linear-gradient(110deg,${p.dark?d:a} 35%,${p.dark?f:c} 35% 67%,${p.dark?e:b} 67%)"></button>`).join('')}</div>
 <div class="row"><b>Headline font</b><span>${faces[p.font]}</span></div>
 <div class="font-list">${faces.map((s,i)=>`<button data-act="font" data-n="${i}" title="${s}" aria-label="${s}" aria-pressed="${i===p.font}" style="font-family:${fonts[i]||'var(--display)'};${i===0?cssVarsDefault():''}">Aa</button>`).join('')}</div>
 <div class="row"><b>Logo</b><span>${logos[p.mark]}</span></div>
 <div class="mark-list">${logos.map((s,i)=>`<button data-act="mark" data-n="${i}" title="${s}" aria-label="${s}" aria-pressed="${i===p.mark}">${mark(i)}</button>`).join('')}</div>
 <div class="row"><button data-act="reset" class="underline">Reset design</button><button data-act="open" data-n="${current}" class="pill brown">${mode==='site'?'Done':'View website'}</button></div>
 <p class="fine">Saved on this device for ${names[current]}.</p>`)
}
function cssVarsDefault(){return '--display:'+['Bod','DM','Tall','Corm','Bod','Grotesk'][current]}
function favSummary(i){
 const p=pref(i);return `${pad(i+1)}. ${names[i]} · ${logos[p.mark]} logo · ${mixes[p.palette][0]} · ${p.dark?'Dark':'Light'} · ${faces[p.font]} type`
}
function favouriteList(){
 const txt='My Ami’Idara favourites\n\n'+saved.map(favSummary).join('\n\n');
 sheet('saved','Favourites',saved.length?`<p>These designs use your latest logo, colours and type choices.</p>
 ${saved.map(i=>`<div class="fav-row"><button data-act="open" data-n="${i}"><img src="${art('thumb'+(i+1))}" alt=""><span><strong>${names[i]}</strong><small>${favSummary(i).split(' · ').slice(1).join(' · ')}</small></span></button>${heart(i)}</div>`).join('')}
 <textarea class="copytext" aria-label="Favourite concepts">${txt}</textarea><p class="fine">Add a note, then choose who to share your feedback with in WhatsApp.</p>
 <a class="wa-draft pill brown wide" target="_blank" rel="noopener noreferrer">${chatIcon} Share on WhatsApp</a>
 <button class="copy-alt" data-act="copy">${icon('copy',17)} Copy my choices</button>`:
 `<div class="empty">${icon('heart',45)}<h3>Find your favourites</h3><p>Tap the heart on a concept to keep it here with your personal touches.</p><button data-act="home" class="pill brown">Explore concepts</button></div>`)
 if(saved.length)bindWhatsApp(panel,'')
}
function picker(){
 sheet('picker','Select a concept',names.map((s,i)=>`<button class="pick" data-act="pick" data-n="${i}"><img src="${art('thumb'+(i+1))}" alt=""><span>${s}<small>${cat(i)}</small></span>${current===i?icon('check'):''}</button>`).join(''))
}
function showPiece(n){
 activePiece=n;const [name,file,body,type]=pieces[n];
 sheet('detail',name,`${img(n,'detail-img')}<div class="label">${type}</div><p>${body}</p>
 ${current===1?`<div class="row"><b>UK size</b><span>${chosenSize||'Optional'}</span></div><div class="sizes">${[6,8,10,12,14,16,18,20].map(s=>`<button data-act="size" data-n="${s}" aria-pressed="${chosenSize===s}">${s}</button>`).join('')}</div>`:''}
 <button data-act="askpiece" class="pill brown wide">${current<3?'Enquire about this look':'Add to my brief'}</button><p class="fine">Illustrative concept · No purchase or booking required.</p>`)
}
const services=[
 ['Bespoke gown','Fitting','Alterations'],
 ['Size & fit','Styling','Availability'],
 ['Editorial look','Private styling','Custom piece'],
 ['Full wedding planning','Bridal styling','Wedding design'],
 ['Private dinner','Birthday','Gala'],
 ['Personal styling','Party planning','Brand launch']
];
function enquiry(withPiece=false){
 const event=current>=3; if(!withPiece){activePiece=null;chosenSize=''}
 const chosen=activePiece===null?null:pieces[activePiece][0];
 sheet('enquiry',event?'Your event brief':'Your enquiry',`<p>Review your message before opening WhatsApp. You choose when to send it to Ami’Idara at +234 901 048 8340.</p>
 <form id="brief">${chosen?`<strong>${chosen}${chosenSize?' · UK '+chosenSize:''}</strong>`:''}
 <label>${event?'Service':'Interested in'}<select name="service">${services[current].map((s,i)=>`<option ${current===4&&plan===i?'selected':''}>${s}</option>`).join('')}</select></label>
 <label>${event?'Event date':'Preferred date'} (optional)<input type="date" name="date"></label>
 ${event?'<label>Number of guests (optional)<input type="number" min="1" max="100000" name="guests" placeholder="e.g. 40"></label>':''}
 <label>${event?'Tell us about the occasion':'What do you have in mind?'}<textarea name="notes" maxlength="900" rows="4" placeholder="${event?'Location, colours, style or budget…':'Colour, occasion, fit or other questions…'}"></textarea></label>
 <button type="submit" class="pill brown wide">Preview message</button></form>
 <div hidden class="draft"><textarea class="copytext" rows="7" aria-label="Your draft"></textarea>
 <a class="wa-draft pill brown wide" target="_blank" rel="noopener noreferrer">${chatIcon} Continue to WhatsApp</a>
 <button class="copy-alt" data-act="copy">${icon('copy',17)} Copy message</button>
 <div class="row"><button class="underline" data-act="editdraft">Edit details</button><a class="underline" href="https://www.instagram.com/amiidara_/" target="_blank" rel="noopener">Open Instagram</a></div></div>`);
 bindWhatsApp($('.draft'));
 $('#brief').addEventListener('submit',ev=>{
  ev.preventDefault();const data=new FormData(ev.target);
  const lines=[`Hello Ami’Idara, I’d like to ask about the “${data.get('service')}” option.`];
  if(chosen)lines.push(`I liked “${chosen}” from the ${names[current]} concept.${chosenSize?' I wear UK size '+chosenSize+'.':''}`);
  if(data.get('date'))lines.push('My preferred date is '+new Date(data.get('date')+'T12:00:00').toLocaleDateString('en-GB',{dateStyle:'long'})+'.');
  if(data.get('guests'))lines.push('I’m expecting '+data.get('guests')+' guests.');
  if(data.get('notes').trim())lines.push(data.get('notes').trim());
  lines.push('Could you let me know the next steps? Thank you!');
  $('.draft textarea').value=lines.join('\n\n');$('.draft textarea').dispatchEvent(new Event('input'));
  $('#brief').hidden=true;$('.draft').hidden=false;panel.scrollTop=0
 })
}
async function copyText(btn){
 const input=$('.copytext',panel);
 try{await navigator.clipboard.writeText(input.value)}
 catch{input.focus();input.select();try{if(!document.execCommand('copy'))throw Error()}catch{btn.textContent='Select and copy the text below';return}}
 const html=btn.innerHTML;btn.innerHTML=icon('check',18)+' Copied';setTimeout(()=>btn.innerHTML=html,2000)
}
function slide(n){
 const options=list();changeSelection(options[(options.indexOf(current)+n+options.length)%options.length])
}
function showStory(n){story=(story+n+3)%3;$('.lookbook').outerHTML=lookbook()}
function closePanel(){if(panel.open)panel.close()}
function navigate(id){
 closePanel();
 if(id==='top')window.scrollTo({top:0,behavior:motion()});else $('#'+id)?.scrollIntoView({behavior:motion(),block:'start'})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const {act,id}=b.dataset,n=Number(b.dataset.n);
 switch(act){
  case 'close':closePanel();break;
  case 'home':closePanel();filter=0;go('gallery');break;
  case 'logos':go('logos');break;
  case 'choose':changeSelection(n,true);break;
  case 'step':slide(n);break;
  case 'change':go('site',(current+n+6)%6,true);break;
  case 'filter':filter=n;changeSelection(list().includes(current)?current:list()[0],true);break;
  case 'open':closePanel();if(mode!=='site'||n!==current)go('site',n);break;
  case 'picker':picker();break;
  case 'pick':closePanel();if(mode==='logos'){current=n;logoStudio()}else go('site',n,true);break;
  case 'tune':tune();break;
  case 'palette':case 'font':case 'mark':case 'dark':case 'reset':
   prefs[current]=act==='reset'?initial(current):{...pref(),[act]:act==='dark'?!!n:n};
   store.write('prefs',prefs);refresh();tune();break;
  case 'useMark':prefs[current]={...pref(),mark:n};store.write('prefs',prefs);go('site');break;
  case 'fave':
   saved=has(n)?saved.filter(k=>k!==n):[...saved,n];store.write('saved',saved);refresh();
   if(panel.open)favouriteList();else message(has(n)?'Saved to favourites':'Removed from favourites');break;
  case 'saved':favouriteList();break;
  case 'copy':copyText(b);break;
  case 'jump':navigate(id);break;
  case 'hide':document.body.classList.toggle('immersive');break;
  case 'story':showStory(n);break;
  case 'edit':editFilter=n;$('.line-grid').outerHTML=lineGrid();break;
  case 'evening':plan=n;$('.schedule').outerHTML=schedule();break;
  case 'detail':chosenSize='';showPiece(n);break;
  case 'size':chosenSize=n;showPiece(activePiece);break;
  case 'enquire':enquiry();break;
  case 'askpiece':enquiry(true);break;
  case 'editdraft':$('.draft').hidden=true;$('#brief').hidden=false;break;
  case 'menu':sheet('menu','Menu',jump(...links[current][0])+jump(...links[current][1])+call(links[current][2],'')+'<button data-act="saved">Favourites</button>');break;
 }
});
panel.addEventListener('click',e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)panel.close()}});
document.addEventListener('keydown',e=>{
 if(panel.open||e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.key==='Escape'&&mode==='site'){if(document.body.classList.contains('immersive'))document.body.classList.remove('immersive');else go('gallery');return}
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
 const step=e.key==='ArrowLeft'?-1:1;
 if(mode==='gallery')slide(step);
 else if(mode==='site'&&current===2)showStory(step);
});
let start;
document.addEventListener('touchstart',e=>{
 start=!panel.open&&e.target.closest('.hero,.lookbook')&&e.touches.length===1?e.touches[0]:null
},{passive:true});
document.addEventListener('touchend',e=>{
 if(!start)return;const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)(mode==='gallery'?slide:showStory)(dx>0?-1:1);
 start=null
},{passive:true});
readRoute();
