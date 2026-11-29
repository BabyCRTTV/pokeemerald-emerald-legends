"use strict";
(() => {
 const root=document.getElementById("content"),nav=document.getElementById("sidebar"),outline=document.getElementById("outline"),menu=document.getElementById("menu");
 if(/LegendsWikiAndroid\/\d+/.test(navigator.userAgent))document.documentElement.classList.add("legends-wiki-android");
 const categories=["Start here","Core gameplay","World & time","Customization","Exploration","Kanto postgame","Reference"];
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 let pages=[],byId=new Map();
 const walkthroughStops=[
  {label:'New Game',page:'walkthrough-littleroot',section:'before-choosing-new-game',hint:'Settings and starter choices'},
  {label:'Littleroot',page:'walkthrough-littleroot',section:'arriving-in-littleroot',hint:'Settle in and rescue the Professor'},
  {label:'Oldale',page:'walkthrough-littleroot',section:'oldale-and-the-first-rival-battle',hint:'Heal and meet your rival'},
  {label:'Petalburg',page:'walkthrough-petalburg',section:'meet-norman-and-help-wally',hint:'Meet Norman and help Wally'},
  {label:'Petalburg Woods',page:'walkthrough-petalburg',section:'route-104-and-the-woods',hint:'Cross the forest and help Devon'},
  {label:'Rustboro',page:'walkthrough-rustboro',section:'prepare-in-rustboro',hint:'Prepare for your first badge'},
  {label:'Rusturf Tunnel',page:'walkthrough-rustboro',section:'rescue-peeko-in-rusturf-tunnel',hint:'Rescue Peeko and recover the goods'},
  {label:'Devon Corporation',page:'walkthrough-rustboro',section:'devon-corporation-and-your-delivery-jobs',hint:'Collect your delivery jobs'},
  {label:'Boat to Dewford',page:'walkthrough-rustboro',section:'reach-the-boat-for-dewford',hint:"Return to Mr. Briney's cottage"},
  {label:'Dewford / Granite Cave',page:'walkthrough-dewford',section:'arrive-in-dewford',hint:'Brawly and Steven'},
  {label:'Slateport',page:'walkthrough-slateport',section:'route-109-and-slateport',hint:'Deliver the Devon Parts'},
  {label:'Mauville',page:'walkthrough-mauville',section:'explore-mauville',hint:'Bike and Dynamo Badge'},
  {label:'Fallarbor / Meteor Falls',page:'walkthrough-meteor-falls',section:'fallarbor-and-route-114',hint:'The meteorite theft'},
  {label:'Lavaridge',page:'walkthrough-lavaridge',section:'prepare-in-lavaridge',hint:'Heat Badge and Go-Goggles'},
  {label:'Petalburg — return',page:'walkthrough-norman',section:'petalburg-gym',hint:'Norman and Surf'},
  {label:'Fortree',page:'walkthrough-fortree',section:'rival-battle-and-fortree',hint:'Devon Scope and Feather Badge'},
  {label:'Lilycove / Mt. Pyre',page:'walkthrough-lilycove',section:'routes-120-and-121-to-lilycove',hint:'The stolen orbs and hideouts'},
  {label:'Mossdeep',page:'walkthrough-mossdeep',section:'route-124-to-mossdeep',hint:'Mind Badge and Dive'},
  {label:'Sootopolis / Sky Pillar',page:'walkthrough-sootopolis',section:'enter-sootopolis',hint:'Rayquaza and Rain Badge'},
  {label:'Ever Grande / League',page:'walkthrough-league',section:'ever-grande-and-victory-road',hint:'Victory Road and Wallace'},
  {label:'Lilycove — Kanto ferry',page:'walkthrough-kanto-arrival',section:'collect-your-invitation',hint:'Invite Ticket and first trip'},
  {label:'Vermilion — arrival',page:'walkthrough-kanto-arrival',section:'arrive-in-vermilion',hint:'Settle in and meet Oak’s aide'},
  {label:'Vermilion — Gym',page:'walkthrough-kanto-survey',section:'lt-surge-in-vermilion',hint:'Surge’s visiting challenge'},
  {label:'Fuchsia — Gym',page:'walkthrough-kanto-survey',section:'koga-in-fuchsia',hint:'Koga and the opening report'},
  {label:'Celadon — Gym',page:'walkthrough-kanto-voice',section:'route-7-and-celadon-gym',hint:'Erika’s visiting challenge'},
  {label:'Route 16 — leaf survey',page:'walkthrough-kanto-voice',section:'route-16-leaf-observation',hint:'Birdwatcher’s field scene'},
  {label:'Saffron — Gym',page:'walkthrough-kanto-voice',section:'sabrina-and-the-teleport-pads',hint:'Sabrina’s visiting challenge'},
  {label:'Route 8 — call survey',page:'walkthrough-kanto-voice',section:'route-8-call-observation',hint:'Listen with the researcher'},
  {label:'Vermilion — field report',page:'walkthrough-kanto-voice',section:'file-the-borrowed-voice-report',hint:'Finish The Borrowed Voice'},
  {label:'Lavender / Rock Tunnel',page:'walkthrough-kanto-current',section:'lavender-to-rock-tunnel',hint:'The northern survey road'},
  {label:'Route 10 / Power Plant',page:'walkthrough-kanto-current',section:'route-10-and-the-river',hint:'Center and Surf approach'},
  {label:'Power Plant — feeds',page:'walkthrough-kanto-current',section:'make-both-unused-feeds-safe',hint:'Isolate both terminals'},
  {label:'Power Plant — Zapdos',page:'walkthrough-kanto-current',section:'observe-zapdos-at-the-roost',hint:'Observation and optional battle'},
  {"label": "Seafoam — currents", "page": "walkthrough-kanto-stillwater", "section": "follow-both-boulder-shafts", "hint": "Both native channels"},
  {"label": "Seafoam — Articuno", "page": "walkthrough-kanto-stillwater", "section": "find-articuno-on-b4f", "hint": "Observation and optional battle"},
  {"label": "Weather Institute — call", "page": "walkthrough-hoenn-continent", "section": "answer-the-weather-institute-call", "hint": "The Hoenn intermission"},
  {"label": "Hoenn — field readings", "page": "walkthrough-hoenn-continent", "section": "collect-both-field-readings", "hint": "River and ground readings"},
  {"label": "Fiery Path — vault", "page": "walkthrough-hoenn-continent", "section": "enter-the-fault-beside-fiery-path", "hint": "Regulators and Regigigas"},
  {"label": "Cerulean — Misty", "page": "walkthrough-kanto-stone", "section": "misty-and-the-river-comparison", "hint": "Gym and river observation"},
  {"label": "Route 4 / Mt. Moon", "page": "walkthrough-kanto-stone", "section": "route-4-and-the-return-trail", "hint": "The westbound return guide"},
  {"label": "Pewter — Brock", "page": "walkthrough-kanto-stone", "section": "brock-and-the-stone-comparison", "hint": "Gym and stone observation"},
  {"label": "Cinnabar — Blaine", "page": "walkthrough-kanto-ember", "section": "blaines-visiting-challenge", "hint": "Volcanic record"},
  {"label": "Mt. Ember — summit path", "page": "walkthrough-kanto-ember", "section": "climb-the-summit-path", "hint": "Three cave rooms"},
  {"label": "Mt. Ember — Moltres", "page": "walkthrough-kanto-ember", "section": "observe-moltres", "hint": "Observation and optional battle"},
  {"label": "Viridian — Blue", "page": "walkthrough-kanto-record", "section": "blues-actingleader-challenge", "hint": "The eighth visiting record"},
  {"label": "Pallet — Oak", "page": "walkthrough-kanto-shadow", "section": "compare-the-survey-with-oak", "hint": "Analysis and Old Sea Map"},
  {"label": "Faraway Island — Mew", "page": "walkthrough-kanto-horizon", "section": "record-the-final-observation", "hint": "Native deep-grass search"},
  {"label": "Pallet — final report", "page": "walkthrough-kanto-horizon", "section": "file-the-final-report-with-oak", "hint": "One-time Master Ball"},
  {label:"Viridian — road to Johto",page:"walkthrough-johto-opening",section:"leave-viridian-by-the-west-road",hint:"Route 22 and Tohjo Falls"},
  {label:"New Bark — Elm’s lab",page:"walkthrough-johto-opening",section:"meet-elm-and-cross-to-violet",hint:"Field survey and Zephyr Badge"},
  {label:"Goldenrod — Radio Square",page:"walkthrough-johto-opening",section:"visit-goldenrod-radio-square",hint:"Plain Badge and Route 35"},
  {label:"Ecruteak",page:"walkthrough-johto-league",section:"follow-route-35-to-ecruteak",hint:"National Park and Morty"},
  {label:"Olivine / Cianwood",page:"walkthrough-johto-league",section:"cross-from-olivine-to-cianwood",hint:"Lighthouse and coastal passage"},
  {label:"Mahogany / Blackthorn",page:"walkthrough-johto-league",section:"continue-east-to-mahogany-and-blackthorn",hint:"Lake of Rage, Ice Path and Dragon’s Den"},
  {label:"Indigo League",page:"walkthrough-johto-league",section:"travel-to-the-indigo-league",hint:"League and Mt. Silver"},
  {label:"Dewford — Wyrmtide Isle",page:"wyrmtide-isle",section:"starting-the-expedition",hint:"Briney’s voyage and Regidrago"},
  {label:"Lilycove — Mira’s nightmare",page:"when-morning-never-comes",section:"the-call-and-investigation",hint:"Lunar Wing and Darkrai"}
 ];
 function readingWalkthrough(active){document.documentElement.classList.toggle('reading-walkthrough',active);root.dataset.walkthroughPage='';}
 function walkthroughNavigation(id){
   const options=walkthroughStops.map(stop=>'<option value="'+stop.page+'#section-'+stop.section+'">'+escape(stop.label)+'</option>').join('');
   const chapters=walkthroughChapters(),groups=[];
   for(let i=0;i<chapters.length;i+=10)groups.push(chapters.slice(i,i+10));
   const cards=id==='walkthrough'?'<div class="chapter-browser"><div class="chapter-pager"><button type="button" id="previous-chapter-group" aria-label="Previous ten chapters" disabled>←</button><span id="chapter-group-label" role="status">Chapters 1–'+Math.min(10,chapters.length)+' of '+chapters.length+'</span><button type="button" id="next-chapter-group" aria-label="Next ten chapters" '+(groups.length<2?'disabled':'')+'>→</button></div><p class="chapter-rotom-tip"><img src="rotom-dex.png" width="30" height="30" alt=""><span>Swipe left or right to browse ten chapters at a time! You can also use the arrows.</span></p><div class="chapter-groups" id="chapter-groups" tabindex="0" aria-label="Walkthrough chapter groups">'+groups.map((group,i)=>'<div class="chapter-group walkthrough-stops" aria-label="Chapters '+(i*10+1)+'–'+(i*10+group.length)+'">'+group.map(ch=>'<a href="?page='+ch.id+'" data-page="'+ch.id+'"><span class="stop-number" aria-hidden="true">'+ch.chapter+'</span><span><strong>'+escape(ch.previewTitle||ch.title.replace(/^Chapter \d+: /,''))+'</strong><small>'+escape(ch.previewHint||ch.summary)+'</small></span></a>').join('')+'</div>').join('')+'</div></div>':'';
   return '<nav class="walkthrough-navigation" aria-label="Walkthrough locations"><div class="walkthrough-nav-heading"><label for="walkthrough-town">Jump to a town or stop</label>'+(id!=='walkthrough'?'<a href="?page=walkthrough" data-page="walkthrough">All walkthrough stops</a>':'')+'</div><select id="walkthrough-town"><option value="">Choose your current location…</option>'+options+'</select>'+cards+'</nav>';
 }
 function walkthroughChapters(){return pages.filter(p=>Number.isInteger(p.chapter)).sort((a,b)=>a.chapter-b.chapter);}
 function chapterNavigation(id){
   const chapters=walkthroughChapters(),index=chapters.findIndex(p=>p.id===id);if(index<0)return '';
   const link=(p,label)=>'<a class="action chapter-step" href="?page='+p.id+'" data-page="'+p.id+'"><span>'+label+'</span><small>'+escape(p.title)+'</small></a>';
   return '<nav class="chapter-sequence" aria-label="Chapter navigation">'+(index>0?link(chapters[index-1],'← Previous chapter'):'')+'<a class="chapter-index-link" href="?page=walkthrough" data-page="walkthrough">All chapters</a>'+(index<chapters.length-1?link(chapters[index+1],'Next chapter →'):'')+'</nav>';
 }
 function bindChapterGroups(){
   const track=document.getElementById('chapter-groups');if(!track)return;
   const total=walkthroughChapters().length,max=Math.ceil(total/10)-1,previous=document.getElementById('previous-chapter-group'),next=document.getElementById('next-chapter-group'),label=document.getElementById('chapter-group-label');
   const current=()=>Math.max(0,Math.min(max,Math.round(track.scrollLeft/track.clientWidth)));
   const update=()=>{const i=current();previous.disabled=i===0;next.disabled=i===max;label.textContent='Chapters '+(i*10+1)+'–'+Math.min((i+1)*10,total)+' of '+total;};
   const move=direction=>track.scrollTo({left:Math.max(0,Math.min(max,current()+direction))*track.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   previous.onclick=()=>move(-1);next.onclick=()=>move(1);track.addEventListener('scroll',update,{passive:true});
   track.addEventListener('keydown',e=>{if(e.target!==track)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});update();
 }
 function focusSection(section){const target=section&&document.getElementById(section);if(!target)return;target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'});}

 const descriptions={"Start here":"Start the walkthrough, install the game, and prepare your save.","Core gameplay":"Starters, experience, shiny odds, and battle essentials.","World & time":"Understand seasons, weather, and the game clock.","Customization":"Outfits, shoes, costumes, and your Trainer Card.","Exploration":"Quest adventures, DexNav, field moves, followers, and travel tools.","Kanto postgame":"Plan your journey through Kanto and its gym challenge.","Reference":"Answers, troubleshooting, and project information."};
 function setLocation(params,push,section=""){
   if(!push)return;
   const url=new URL(location.href);url.search='';url.hash='';
   for(const [key,value] of Object.entries(params))url.searchParams.set(key,value);
   if(section)url.hash=section;
   if(url.href!==location.href)history.pushState({},'',url);
 }
 function focusContent(){root.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
 function articleCards(selected){return '<div class="cards">'+selected.map(p=>'<a class="card" href="?page='+p.id+'" data-page="'+p.id+'"><strong>'+escape(p.title)+'</strong><p>'+escape(p.summary)+'</p></a>').join('')+'</div>';}
 function category(cat,push=true){
   if(cat!=='all'&&!categories.includes(cat)){home(push);return;}
   readingWalkthrough(false);setLocation({category:cat},push);side(cat);outline.innerHTML='';
   const selected=cat==='all'?pages:pages.filter(p=>p.category===cat);
   root.innerHTML='<section class="article"><div class="crumbs"><a href="./" data-home>Wiki home</a> › Browse</div><h1>'+escape(cat==='all'?'All articles':cat)+'</h1><p class="lede">'+escape(descriptions[cat]||'Browse the complete wiki article index.')+'</p>'+articleCards(selected)+'</section>';
   document.title=(cat==='all'?'All articles':cat)+' · Emerald: Legends Wiki';menuClose();focusContent();
 }
 function readLocation(){const params=new URLSearchParams(location.search);if(params.has('page'))navigate(params.get('page'),false,location.hash.slice(1));else if(params.has('category'))category(params.get('category'),false);else home(false);}
 function inline(s){
   s=escape(s);
   s=s.replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g,(_,id,label)=>byId.has(id)?'<a href="?page='+id+'" data-page="'+id+'">'+label+'</a>':label);
   s=s.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,label,url)=>{
     const safe=/^(https?:\/\/|\.{1,2}\/|#|\/)/.test(url);
     return safe?'<a href="'+escape(url)+'"'+(/^https?:/.test(url)?' target="_blank" rel="noopener noreferrer"':'')+'>'+label+'</a>':label;
   });
   s=s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>');
   return s;
 }
 function tableItem(label,icon){
   if(!Number.isInteger(icon)||icon<0||icon>=40)return inline(label);
   const x=(icon%8)*48,y=Math.floor(icon/8)*48;
   return '<span class="crafting-table-item"><span class="crafting-table-icon" aria-hidden="true" style="background-position:-'+x+'px -'+y+'px"></span>'+inline(label)+'</span>';
 }
 function render(md,catalogues={},tableIcons={}) {
   const lines=md.trim().split(/\r?\n/),out=[],heads=[];
   let list=null,para=[],table=[],section='';
   const flushCatalogue=()=>{
     const entries=catalogues[section];
     if(!Array.isArray(entries)||!entries.length)return;
     out.push('<div class="interaction-catalogue">'+entries.map(entry=>
       '<details><summary>'+escape(entry.name)+'</summary><p>'+escape(entry.effect)+'</p></details>'
     ).join('')+'</div>');
   };
   const flushP=()=>{if(para.length){out.push('<p>'+inline(para.join(' '))+'</p>');para=[];}};
   const flushL=()=>{if(list){out.push('</'+list+'>');list=null;}};
   const flushT=()=>{if(table.length){out.push('<div class="scroll-table"><table><thead><tr>'+table[0].map(c=>'<th>'+inline(c)+'</th>').join('')+'</tr></thead><tbody>'+table.slice(1).map(r=>'<tr>'+r.map((c,i)=>'<td>'+(i===0?tableItem(c,tableIcons[c]):inline(c))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');table=[];}};
   for(let i=0;i<lines.length;i++){
     let l=lines[i].trim();if(!l){flushP();flushL();flushT();continue;}
     if(/^\|/.test(l)){flushP();flushL();if(/^\|\s*:?-{3,}/.test(l))continue;table.push(l.replace(/^\||\|$/g,'').split('|').map(c=>c.trim()));continue;}
     flushT();
     const h=l.match(/^(#{2,3})\s+(.+)$/);
     if(h){flushP();flushL();flushCatalogue();let id="section-"+h[2].toLowerCase().replace(/[^a-z0-9 ]/g,'').trim().replace(/\s+/g,'-');section=h[2].normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();heads.push({id,label:h[2]});out.push('<h'+h[1].length+' id="'+id+'">'+inline(h[2])+'</h'+h[1].length+'>');continue;}
     const li=l.match(/^([-*]|\d+\.)\s+(.+)$/);
     if(li){flushP();let next=/\d/.test(li[1][0])?'ol':'ul';if(list!==next){flushL();out.push('<'+next+'>');list=next;}out.push('<li>'+inline(li[2])+'</li>');continue;}
     flushL();para.push(l);
   }
   flushP();flushL();flushT();flushCatalogue();return {html:out.join('\n'),heads};
 }

 const interactionTopics=[
   {key:"poffins",title:"Poffins",icon:""},
   {key:"pokeblocks",title:"Pokéblocks",icon:"pokeblock-case.png"},
   {key:"berries",title:"Berries",icon:"berries/oran_berry.png"}
 ];
 const poffinFlavors=["spicy","dry","sweet","bitter","sour"];
 const pokeblockColors={"red":"#e6505c","blue":"#4886dc","pink":"#e9a0c6","green":"#5ab778","yellow":"#edc949","purple":"#9770cc","indigo":"#6e70b3","brown":"#ae8254","liteblue":"#83cfe3","olive":"#a0aa57","gray":"#9797a0","black":"#555361","white":"#f1eef9","gold":"#d8a83f"};
 function poffinArt(primary,accent){
   const x=poffinFlavors.indexOf(primary),y=poffinFlavors.indexOf(accent);
   if(x<0||y<0)return "";
   return '<span class="interaction-poffin-art" style="background-position:-'+(x*45)+'px -'+(y*45)+'px" aria-hidden="true"></span>';
 }
 function interactionPicture(group,item){
   const name=item.name;
   if(group==="berries"){
     const berry=name.split(" Berry")[0].toLowerCase().replace(/[^a-z]/g,"");
     return '<span class="interaction-pic"><img src="art/interactions/berries/'+berry+'_berry.png" width="40" height="40" loading="lazy" decoding="async" alt=""></span>';
   }
   if(group==="poffins"){
     const primary=item.primary||name.split(" ")[0].toLowerCase();
     const accent=item.accent||primary;
     return '<span class="interaction-pic interaction-poffin">'+poffinArt(primary,accent)+'</span>';
   }
   const color=pokeblockColors[name.replace(/ Pokéblock$/,"").toLowerCase().replace(/[^a-z]/g,"")]||"#9677aa";
   return '<span class="interaction-pic interaction-block" style="--block-color:'+color+'"><img src="art/interactions/pokeblock.png" width="40" height="40" loading="lazy" decoding="async" alt=""></span>';
 }
 function interactionItems(group,entries){
   return '<div class="interaction-items">'+entries.map(item=>
      '<div class="interaction-item">'+interactionPicture(group,item)+'<div><strong>'+escape(item.name)+'</strong><p>'+escape(item.effect)+'</p></div></div>'
   ).join('')+'</div>';
 }
 function interactionGroups(article){
   if(!article?.catalogues)return "";
   return '<div class="interaction-groups">'+interactionTopics.map(topic=>{
     const entries=article.catalogues[topic.key]||[];
     const mixes=topic.key==="poffins"?(article.catalogues.poffinMixes||[]):[];
     const count=entries.length+mixes.length;
     const marker="## "+topic.title+"\n";
     const start=article.content.indexOf(marker);
     const text=start<0?"":article.content.slice(start+marker.length);
     const end=text.indexOf("\n## ");
     const description=start<0?"":render((end<0?text:text.slice(0,end)).trim()).html;
     const icon=topic.key==="poffins"
       ?'<span class="interaction-topic-icon interaction-topic-icon-poffin"><span class="interaction-poffin-art" aria-hidden="true"></span></span>'
       :'<span class="interaction-topic-icon"><img src="art/interactions/'+topic.icon+'" width="32" height="32" loading="lazy" alt=""></span>';
     const body=topic.key==="poffins"
       ?'<h3 class="interaction-subheading">Five named flavors</h3>'+interactionItems(topic.key,entries)
         +'<h3 class="interaction-subheading">Cross-mixed flavors and sprinkles</h3>'
         +'<p class="interaction-mix-note">These 20 appearances are labeled by the main flavor in the Treat Case. Sprinkle colors show the strongest secondary flavor, not additional inventory item types.</p>'
         +interactionItems(topic.key,mixes)
       :interactionItems(topic.key,entries);
     return '<details class="interaction-topic"><summary id="interaction-'+topic.key+'">'+icon+'<strong>'+escape(topic.title)+'</strong><small>'+count+' entries</small><span class="interaction-arrow" aria-hidden="true">⌄</span></summary><div class="interaction-topic-body"><div class="interaction-description">'+description+'</div>'+body+'</div></details>';
   }).join('')+'</div>';
 }

 function guideShortcut(id,label){
   if(!byId.has(id))return "";
   return '<a class="guide-shortcut" href="?page='+id+'" data-page="'+id+'">'+escape(label)+'<span aria-hidden="true">→</span></a>';
 }

 function side(active){
   const current=byId.get(active)?.category||(categories.includes(active)?active:'');
   nav.innerHTML='<a href="./" data-home>Wiki home</a><div class="sidetitle">Topics</div>'+categories.map(cat=>'<a class="'+(cat===current?'current':'')+'" href="?category='+encodeURIComponent(cat)+'" data-category="'+escape(cat)+'">'+escape(cat)+'</a>').join('')+'<a href="?category=all" data-category="all">All articles</a>';
   if(byId.has(active))nav.innerHTML+='<div class="sidetitle">In this section</div>'+pages.filter(p=>p.category===current).map(p=>'<a class="'+(p.id===active?'current':'')+'" href="?page='+p.id+'" data-page="'+p.id+'">'+escape(p.title)+'</a>').join('');
 }
 function navigate(id,push=true,section=""){
   if(!byId.has(id)){home(push);return;}
   const p=byId.get(id),r=id==='interacting-with-your-pokemon'?{html:interactionGroups(p),heads:interactionTopics.map(t=>({id:'interaction-'+t.key,label:t.title}))}:render(p.content,p.catalogues,p.tableIcons);
   const walkthrough=id==='walkthrough'||id.startsWith('walkthrough-')||Number.isInteger(p.chapter);readingWalkthrough(walkthrough);
   setLocation({page:id},push,section);
   side(id);
   root.innerHTML='<article class="article"><div class="crumbs"><button id="home" type="button">Wiki home</button> › '+'<a href="?category='+encodeURIComponent(p.category)+'" data-category="'+escape(p.category)+'">'+escape(p.category)+'</a></div><h1>'+escape(p.title)+'</h1><p class="lede">'+escape(p.summary)+'</p>'+(walkthrough?walkthroughNavigation(id):'')+'<div class="articlebody">'+(Number.isInteger(p.chapter)?'<aside class="chapter-intro-tip" aria-label="RotomDex tip"><img src="rotom-dex.png" width="30" height="30" alt="RotomDex"><p>New here? Follow one section at a time. Use the town selector to jump back, or open <a href="?page=walkthrough" data-page="walkthrough">beginner tips</a>.</p></aside>':'')+r.html+'</div>'+chapterNavigation(id)+'<div class="articlefooter"><button class="action" id="back" type="button">← '+escape(p.category)+'</button><button class="action" id="share" type="button">Copy article link</button></div></article>';
   outline.innerHTML='<strong>On this page</strong>'+r.heads.filter(h=>h.id).map(h=>'<a href="#'+h.id+'">'+escape(h.label)+'</a>').join('');
   document.title=p.title+' · Emerald: Legends Wiki';menuClose();focusContent();focusSection(section);
   if(walkthrough){root.dataset.walkthroughPage=id;window.LegendsWalkthroughMaps?.decorate(root,id);bindChapterGroups();}
   const towns=document.getElementById('walkthrough-town');if(towns){if(section)towns.value=id+'#'+section;towns.onchange=()=>{if(!towns.value)return;const [page,anchor]=towns.value.split('#');navigate(page,true,anchor);};}
   document.getElementById('home').onclick=()=>home();document.getElementById('back').onclick=()=>category(p.category);
   document.getElementById('share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);document.getElementById('share').textContent='Link copied!';}catch{document.getElementById('share').textContent='Copy the URL from your browser';}};
 }
 function home(push=true){
   readingWalkthrough(false);setLocation({},push);side('');
   outline.innerHTML='<strong>Wiki guide</strong><p>Choose an article or search for a feature. Everything is open to read.</p>';
   root.innerHTML='<section class="welcome"><h1 class="wiki-game-logo"><img src="legends-logo.svg" width="166" height="93" alt="Pokémon Emerald: Legends"></h1><p>Choose a topic below, or jump straight to Pokémon and wild encounters.</p><div class="dex-shortcuts" aria-label="Wiki shortcuts"><a href="dex.html?view=routes">⌁ Routes <small>Wild encounter guide</small></a><a href="dex.html?view=species">◈ Pokédex <small>Browse Pokémon</small></a><a href="?page=walkthrough" data-page="walkthrough" class="walkthrough-shortcut">Walkthrough <span aria-hidden="true">→</span></a>'+guideShortcut('interacting-with-your-pokemon','Pokémon Interactions')+guideShortcut('crafting','Crafting')+'</div><label class="searchrow"><span aria-hidden="true">⌕</span><input id="search" type="search" placeholder="Search articles, features, and places…" aria-label="Search wiki" autocomplete="off"><span class="small">/</span></label><p class="results-note" id="resultsnote">Browse '+pages.length+' articles across seven sections.</p></section><div id="cards"></div>';
   const input=document.getElementById('search');input.addEventListener('input',()=>cards(input.value));cards('');document.title='Emerald: Legends Wiki';menuClose();focusContent();
 }
 function cards(q){
   const box=document.getElementById('cards'),query=q.trim().toLocaleLowerCase();
   if(!query){
     document.getElementById('resultsnote').textContent='Choose a section to explore.';
     box.innerHTML='<h2 class="section-head">Browse by topic</h2><div class="cards topic-cards">'+categories.map(cat=>'<a class="card" href="?category='+encodeURIComponent(cat)+'" data-category="'+escape(cat)+'"><strong>'+escape(cat)+'</strong><p>'+escape(descriptions[cat])+'</p><span class="topic-count">'+pages.filter(p=>p.category===cat).length+' articles <span aria-hidden="true">→</span></span></a>').join('')+'</div><p class="index-link"><a href="?category=all" data-category="all">View all '+pages.length+' articles →</a></p>';return;
   }
   const selected=pages.filter(p=>(p.title+' '+p.category+' '+p.summary+' '+p.content).toLocaleLowerCase().includes(query));
   document.getElementById('resultsnote').textContent=query?selected.length+' matching '+(selected.length===1?'article':'articles'):'Browse '+pages.length+' articles across seven sections.';
   if(!selected.length){box.innerHTML='<p>No articles found. Try a different search term, like “Kanto”, “shiny”, or “wardrobe”.</p>';return;}
   box.innerHTML=(query?'<h2 class="section-head">Search results</h2>':'<h2 class="section-head">Explore the wiki</h2>')+'<div class="cards">'+selected.map(p=>'<button class="card" type="button" data-page="'+p.id+'"><span class="kind">'+escape(p.category)+'</span><strong>'+escape(p.title)+'</strong><p>'+escape(p.summary)+'</p></button>').join('')+'</div>';
 }
 function menuClose(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 const headerSearch=document.getElementById('header-search');
 if(headerSearch)headerSearch.addEventListener('click',()=>{home();document.getElementById('search')?.focus();});
 document.addEventListener('click',e=>{const cat=e.target.closest('[data-category]'),homeLink=e.target.closest('[data-home]');if(cat){e.preventDefault();category(cat.dataset.category);return;}if(homeLink){e.preventDefault();home();return;}const item=e.target.closest('[data-page]');if(item){e.preventDefault();navigate(item.dataset.page,true,item.dataset.section||"");}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menuClose();if((e.key==='/'||(e.ctrlKey&&e.key.toLowerCase()==='k'))&&!/input|textarea/i.test(document.activeElement?.tagName)){e.preventDefault();home();document.getElementById('search').focus();}});
 window.addEventListener('popstate',readLocation);
 fetch('articles.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('Network response');return r.json();}).then(data=>{
   if(!Array.isArray(data.articles))throw new Error('Invalid articles');pages=data.articles;byId=new Map(pages.map(p=>[p.id,p]));
   readLocation();
 }).catch(()=>{root.innerHTML='<div class="article"><h1>Wiki unavailable offline</h1><p>The wiki could not load its article catalogue. Reconnect to the internet and refresh. No login is required.</p><button class="action" type="button" id="retry">Try again</button></div>';document.getElementById('retry').onclick=()=>location.reload();});
})();