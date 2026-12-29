import { SITE_CONFIG, whatsappUrl } from '../src/site-config.js';
import { TOURS } from '../src/data/tours.js';
import { GOOGLE_REVIEW, REELS, getInstagramEmbedUrl } from '../src/data/site-content.js';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let tours=TOURS.slice(),current='';
const regions=['Jammu & Kashmir','Himachal Pradesh','Kerala','Goa','Tamil Nadu','Karnataka'];
const media={'kashmir-4n5d':'kashmir','manali-4n5d':'manali','vagamon-4n5d':'vagamon','goa-4n5d':'goa','ooty-2n3d':'ooty','mysore-2n3d':'karnataka','kerala-3n4d':'kerala','college':'ooty','industrial':'karnataka','school':'vagamon','corporate':'goa','leisure':'kerala','ticketing':'manali'};
const regional={'Jammu & Kashmir':'kashmir','Himachal Pradesh':'manali','Kerala':'kerala','Goa':'goa','Tamil Nadu':'ooty','Karnataka':'karnataka'};
const photoLabels={kashmir:'Dal Lake, Kashmir',manali:'Kullu Valley, Himachal Pradesh',vagamon:'Vagamon, Kerala',goa:'Palolem, Goa',ooty:'Nilgiri tea gardens',karnataka:'Mysore Palace',kerala:'Alappuzha backwaters'};
function dateText(t){if(!t.start)return 'Flexible dates';const f=d=>new Date(d+'T12:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});return f(t.start)+(t.end&&t.end!==t.start?' – '+f(t.end):'')}
const WHATSAPP_NUMBER=SITE_CONFIG.whatsappNumber;
function packageMessage(t){const sample=t.sample??/-[0-9]n[0-9]d$/.test(t.id||'');const items=['Hi '+SITE_CONFIG.name+'! I would like to enquire about this package.','','Package: '+t.name,'Category: '+t.type, t.region&&t.region!=='Custom / multiple'?'Destination: '+t.region:'',t.duration?'Duration: '+t.duration:'',t.start?'Listed dates: '+dateText(t):'Preferred dates: Flexible',t.price?'Listed price: '+t.price:'Price: On request',sample?'Please confirm the current itinerary, available dates and pricing.':'Please share availability, inclusions and booking details.'];return items.filter((v,i)=>v||i===1).join('\n')}
function packageWhatsAppLink(t){return whatsappUrl(packageMessage(t))}
function card(t){const key=media[t.id]||regional[t.region]||'kerala',sample=t.sample??/-[0-9]n[0-9]d$/.test(t.id),generic=t.type!=='Leisure Holiday'&&(!t.region||t.region==='Custom / multiple');return '<article class="tour'+(generic?' service-card':'')+'">'+(generic?'':'<div class="tour-top"><img loading="lazy" src="/media/'+key+'.webp" alt="'+esc(photoLabels[key])+'"><span class="type-tag">'+esc(sample?'Suggested itinerary':t.type)+'</span><span class="photo-location">'+esc(photoLabels[key])+'</span></div>')+'<div class="tour-body"><div class="tour-meta">'+(t.duration?'<span class="pill">'+esc(t.duration)+'</span>':'')+'<span class="pill">'+esc(dateText(t))+'</span></div><h3><a href="/package/'+encodeURIComponent(t.id)+'">'+esc(t.name)+'</a></h3><p>'+esc(t.description)+'</p>'+(t.highlights?'<details class="tour-details"><summary>'+ (sample?'View suggested itinerary':'View trip details') +'</summary><ul>'+t.highlights.split('\n').filter(Boolean).map(h=>'<li>'+esc(h)+'</li>').join('')+'</ul></details>':'')+'<a class="trip-detail-link" href="/package/'+encodeURIComponent(t.id)+'">View full details</a><div class="tour-bottom"><strong>'+esc(t.price||'Price on request')+'</strong><a class="button primary enquire" href="'+esc(packageWhatsAppLink(t))+'" target="_blank" rel="noopener noreferrer" aria-label="Enquire about '+esc(t.name)+' on WhatsApp">Enquire now</a></div></div></article>'}

function renderReelMedia(v){
 const embed=v.instagramUrl?getInstagramEmbedUrl(v.instagramUrl):'';
 if(embed&&v.display==='embed'){
  return '<div class="reel-embed"><iframe src="'+esc(embed)+'" title="'+esc(v.title)+'" loading="lazy" allowtransparency="true" allow="encrypted-media" scrolling="no"></iframe></div>';
 }
 if(v.instagramUrl){
  return '<a class="reel-cover" href="'+esc(v.instagramUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="Watch '+esc(v.title)+' on Instagram"'+(v.poster?' style="--photo:url(\''+esc(v.poster)+'\')"':'')+'><span class="reel-play" aria-hidden="true">▶</span><span class="reel-badge">Watch on Instagram ↗</span></a>';
 }
 if(v.videoUrl){
  return '<video controls playsinline preload="none" '+(v.poster?'poster="'+esc(v.poster)+'" ':'')+'aria-label="'+esc(v.title)+'"><source src="'+esc(v.videoUrl)+'" type="video/mp4"></video>';
 }
 return '<div class="video-placeholder">▶<small>Customer reel space</small></div>';
}
function loadContent(){
 const visibleReels=REELS.filter(v=>v.visible!==false);
 const grid=$('#videoGrid');
 if(grid){
  grid.innerHTML=visibleReels.map(v=>'<article class="video-card '+(!v.instagramUrl&&!v.videoUrl?'placeholder-video':'')+'">'+renderReelMedia(v)+'<div><span class="demo-label">'+esc(v.sample?v.label:(v.instagramUrl?'Instagram Reel':'Customer trip video'))+'</span><h3>'+esc(v.title)+'</h3><p>'+esc(v.description)+'</p></div></article>').join('')||'<p>Customer travel reels will appear here.</p>';
 }
 if(GOOGLE_REVIEW&&!GOOGLE_REVIEW.sample&&GOOGLE_REVIEW.url){
  const r=GOOGLE_REVIEW,$g=$('#googleReview');
  if($g)$g.innerHTML='<span class="google-word">Google reviews</span><span class="stars" aria-label="'+esc(r.rating)+' out of five stars">'+'★'.repeat(Math.floor(r.rating))+'☆'.repeat(5-Math.floor(r.rating))+'</span><strong>'+esc(r.rating.toFixed(1))+' / 5 · '+esc(r.count)+' reviews</strong><a class="button outline" target="_blank" rel="noopener noreferrer" href="'+esc(r.url)+'">Read Google reviews</a><small>Verified Google rating</small>';
 }
}
loadContent();

const offer=$('#offerDialog');if(offer){let seen=false;try{seen=sessionStorage.getItem('sunOfferSeenV1')==='seen'}catch{}function dismiss(){if(offer.open)offer.close();else offer.removeAttribute('open');try{sessionStorage.setItem('sunOfferSeenV1','seen')}catch{}}$('#offerClose').onclick=dismiss;$('#offerSkip').onclick=dismiss;$('#offerAction').onclick=dismiss;offer.addEventListener('cancel',()=>{try{sessionStorage.setItem('sunOfferSeenV1','seen')}catch{}});offer.addEventListener('click',e=>{if(e.target===offer){const rect=offer.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dismiss()}});if(!seen&&location.pathname==='/')setTimeout(()=>{if(!offer.open){try{offer.showModal()}catch{offer.setAttribute('open','')}try{sessionStorage.setItem('sunOfferSeenV1','seen')}catch{}}},450)}

let motionObserver;
function observeReveals(){if(typeof IntersectionObserver==='undefined'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(!motionObserver)motionObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('in-view');motionObserver.unobserve(entry.target)}},{threshold:.05,rootMargin:'0px 0px 40px 0px'});const nodes=document.querySelectorAll('.reveal,.section-head,.tour,.photo-regions .region,.review,.video-card,.google-review-badge');nodes.forEach((el,index)=>{if(el.classList.contains('motion-ready'))return;el.style.setProperty('--motion-delay',((index%3)*65)+'ms');el.classList.add('motion-ready');motionObserver.observe(el)});}
observeReveals();
if(typeof MutationObserver!=='undefined'){const container=$('#videoGrid');if(container)new MutationObserver(()=>observeReveals()).observe(container,{childList:true});}

const categoryNames={all:'All packages',domestic:'Domestic holidays',education:'Educational tours',group:'Corporate & group travel',custom:'Custom trips'};
const categoryOf=t=>['College Tour','Industrial Visit','School Trip'].includes(t.type)?'education':t.type==='Corporate Travel'?'group':t.type==='Leisure Holiday'&&t.region!=='Custom / multiple'?'domestic':'custom';
const validCategory=c=>Object.hasOwn(categoryNames,c)?c:'all';
const route=location.pathname.replace(/\/$/,'')||'/',params=new URLSearchParams(location.search);
let category=validCategory(params.get('category')||'all'),region=params.get('region')||'',search=params.get('q')||'';
const visibleTours=()=>tours.filter(t=>t.visible&&!t.archived);
const photoKey=t=>media[t.id]||regional[t.region]||'kerala';
const sectionIDs=['homeHero','categoryIntro','catalogue','packageDetail','blogs','education','packages','about','destinations','why','reviews','stories','enquiry'];
const visibleSections={
 '/':['homeHero','categoryIntro','about','destinations','why','reviews','stories','enquiry'],
 '/about':['about','why','enquiry'],
 '/packages':['catalogue'],
 '/services':['education','why','enquiry'],
 '/blogs':['blogs'],
 '/diary':['stories','reviews'],
 '/contact':['enquiry'],
};
const showing=route.startsWith('/package/')?['packageDetail']:visibleSections[route]||['catalogue'];
for(const id of sectionIDs){const el=document.getElementById(id);if(el)el.hidden=!showing.includes(id)}
$('.quick-wrap').hidden=route!=='/';
document.body.dataset.page=route==='/'?'home':route.startsWith('/package/')?'detail':route.slice(1);
document.querySelectorAll('header nav a').forEach(a=>{if(new URL(a.href).pathname===route)a.setAttribute('aria-current','page')});
const dropdown=$('#packageMenu'),menuItems=$('#packageMenuItems');
dropdown.onclick=()=>{menuItems.hidden=!menuItems.hidden;dropdown.setAttribute('aria-expanded',String(!menuItems.hidden))};
document.addEventListener('click',e=>{if(!e.target.closest('.nav-drop')){menuItems.hidden=true;dropdown.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menuItems.hidden=true;dropdown.setAttribute('aria-expanded','false')}});
$('#menuToggle').onclick=()=>{const menu=$('#mobileNav'),show=menu.hidden;menu.hidden=!show;$('#menuToggle').setAttribute('aria-expanded',String(show))};
$('#mobileNav').querySelectorAll('a').forEach(a=>a.onclick=()=>{$('#mobileNav').hidden=true;$('#menuToggle').setAttribute('aria-expanded','false')});
function makeCatalogueUrl(c='all',r='',q=''){const u=new URLSearchParams();if(c!=='all')u.set('category',c);if(r)u.set('region',r);if(q)u.set('q',q);return '/packages'+(u.size?'?'+u:'')}
function destTile(name,items){const k=photoKey(items[0]);return '<a class="destination-tile reveal" href="'+esc(makeCatalogueUrl(category,name))+'" style="--photo:url(\'/media/'+k+'.webp\')"><div><h2>'+esc(name)+'</h2><p>'+items.length+' '+(items.length===1?'package':'packages')+'</p></div></a>'}
function filterCatalogue(){
 const q=$('#packageSearch').value.trim().toLowerCase(),budget=$('#budgetFilter').value,duration=$('#durationFilter').value,selected=category;
 let list=visibleTours().filter(t=>selected==='all'||categoryOf(t)===selected);
 if(region)list=list.filter(t=>t.region===region);
 if(q)list=list.filter(t=>[t.name,t.region,t.type,t.description,t.duration].join(' ').toLowerCase().includes(q));
 if(budget)list=list.filter(t=>{const n=Number(t.pricePerPerson);return budget==='request'?!n:n>0&&(budget==='under5'?n<5000:budget==='5to15'?n>=5000&&n<=15000:n>15000)});
 if(duration)list=list.filter(t=>{const m=(t.duration||'').match(/(\d+)\s*days?/i);const d=m?Number(m[1]):0;return duration==='flex'?!d:duration==='short'?d>0&&d<=3:d>3});
 return{list,filtered:!!(q||budget||duration)};
}
function renderCatalogue(){
 const {list,filtered}=filterCatalogue();
 $('#catalogueTitle').textContent=region?region:categoryNames[category];
 $('#catalogueSubtitle').textContent=region?'Explore the available trips and view the details.':category==='domestic'&&!filtered?'Select a destination to see its packages.':'Explore available itineraries and travel services.';
 $('#catalogueCrumb').innerHTML='<a href="/packages">All packages</a>'+(category!=='all'?' <span>›</span> <a href="'+esc(makeCatalogueUrl(category))+'">'+esc(categoryNames[category])+'</a>':'')+(region?' <span>›</span> <strong>'+esc(region)+'</strong>':'')+' <span class="result-count">'+list.length+' '+(list.length===1?'result':'results')+'</span>';
 const grid=$('#catalogueGrid');
 if(!list.length){grid.innerHTML='<div class="empty"><h3>No matching packages</h3><p>Try another search or ask our travel team for a personalised itinerary.</p><a class="button primary" href="/contact">Plan a custom trip</a></div>';return}
 if(category==='domestic'&&!region&&!filtered){const groups=new Map();for(const t of list){if(!groups.has(t.region))groups.set(t.region,[]);groups.get(t.region).push(t)}grid.classList.add('destination-mode');grid.innerHTML=[...groups].map(([name,items])=>destTile(name,items)).join('')}
 else{grid.classList.remove('destination-mode');grid.innerHTML=list.map(card).join('')}
 observeReveals();
}
function renderDetail(){const id=decodeURIComponent(route.split('/').pop());const t=visibleTours().find(x=>x.id===id),el=$('#detailBody');if(!t){el.innerHTML='<div class="page-title"><h1>Package unavailable</h1><p>Ask about a customised trip or browse our listed packages.</p><a class="button primary" href="/packages">Browse packages</a></div>';return}
 document.title=t.name+' | Sun Holidays';
 const key=photoKey(t),sample=t.sample??/-[0-9]n[0-9]d$/.test(t.id),highlights=(t.highlights||'').split('\n').filter(Boolean);
 el.innerHTML='<div class="breadcrumbs"><a href="/packages">Packages</a> <span>›</span> <a href="'+esc(makeCatalogueUrl(categoryOf(t)))+'">'+esc(categoryNames[categoryOf(t)])+'</a> <span>›</span> <strong>'+esc(t.name)+'</strong></div><div class="detail-layout"><div class="detail-photo" style="--photo:url(\'/media/'+key+'.webp\')"><span>'+esc(photoLabels[key])+' · Destination image</span></div><div class="detail-content"><span class="eyebrow">'+esc(sample?'SUGGESTED ITINERARY':t.type)+'</span><h1>'+esc(t.name)+'</h1><p>'+esc(t.description)+'</p><div class="detail-facts"><div><span>Destination</span><strong>'+esc(t.region||'Custom')+'</strong></div><div><span>Duration</span><strong>'+esc(t.duration||'Flexible')+'</strong></div><div><span>Travel dates</span><strong>'+esc(dateText(t))+'</strong></div></div><div class="detail-price">'+esc(t.price||'Price on request')+'</div><a class="button primary enquire" href="'+esc(packageWhatsAppLink(t))+'" target="_blank" rel="noopener noreferrer">Enquire now on WhatsApp</a><small>Confirm inclusions, dates and availability before booking.</small></div></div><div class="detail-itinerary"><h2>'+ (sample?'Suggested itinerary':'Trip highlights') +'</h2>'+(highlights.length?'<ol>'+highlights.map(h=>'<li>'+esc(h)+'</li>').join('')+'</ol>':'<p>Discuss a personalised plan with the travel team.</p>')+'<p>Accommodation, transport, meals, activities and other inclusions are subject to agreement with Sun Holidays.</p><a class="button outline" href="'+esc(packageWhatsAppLink(t))+'" target="_blank" rel="noopener noreferrer">Request full details</a></div>';
}
function render(){
 const visible=visibleTours(),holiday=visible.filter(t=>categoryOf(t)==='domestic');
 $('#tours').innerHTML=holiday.map(card).join('')||'<p>Request a custom itinerary.</p>';
 $('#eduTours').innerHTML=visible.filter(t=>categoryOf(t)!=='domestic').map(card).join('')||'<p>Enquire for group travel.</p>';
 if(route==='/packages')renderCatalogue();if(route.startsWith('/package/'))renderDetail();if(route==='/')renderAtlas();observeReveals();
}
$('#categoryFilter').value=category;$('#packageSearch').value=search;
$('#categoryFilter').onchange=()=>{category=validCategory($('#categoryFilter').value);region='';history.replaceState(null,'',makeCatalogueUrl(category));renderCatalogue()};
for(const id of ['packageSearch','budgetFilter','durationFilter'])$('#'+id).addEventListener(id==='packageSearch'?'input':'change',renderCatalogue);
$('#quickGo').onclick=()=>{const type=$('#quickType').value,r=$('#quickRegion').value;location.href=makeCatalogueUrl(type==='education'?'education':type==='group'?'group':'domestic',r)};
document.querySelectorAll('[data-region]').forEach(b=>b.onclick=()=>location.href=makeCatalogueUrl('domestic',b.dataset.region));
const slides=[['kashmir','Dal Lake, Kashmir'],['manali','Kullu Valley, Himachal Pradesh'],['kerala','Alappuzha backwaters'],['goa','Palolem Beach, Goa'],['ooty','Nilgiri tea gardens'],['karnataka','Mysore Palace'],['vagamon','Vagamon, Kerala']];
const carousel=$('#carouselStage');let slide=0,timer,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
carousel.innerHTML=slides.map(([k,label],i)=>'<button type="button" class="carousel-photo" data-index="'+i+'" aria-label="Show '+esc(label)+'" style="--photo:url(\'/media/'+k+'.webp\')"><span>'+esc(label)+'</span></button>').join('');
function showSlide(i){slide=(i+slides.length)%slides.length;$('#heroLabel').textContent=slides[slide][1];carousel.querySelectorAll('.carousel-photo').forEach((el,n)=>{let rel=(n-slide+slides.length)%slides.length;if(rel>3)rel-=slides.length;el.dataset.offset=String(rel);el.setAttribute('aria-pressed',String(!rel))})}
function cycle(){clearInterval(timer);if(!paused&&route==='/')timer=setInterval(()=>showSlide(slide+1),4300)}
$('#slidePrev').onclick=()=>{showSlide(slide-1);cycle()};$('#slideNext').onclick=()=>{showSlide(slide+1);cycle()};$('#slidePause').onclick=()=>{paused=!paused;$('#slidePause').textContent=paused?'▶':'Ⅱ';$('#slidePause').setAttribute('aria-label',paused?'Play carousel':'Pause carousel');cycle()};carousel.addEventListener('click',e=>{const b=e.target.closest('[data-index]');if(b){showSlide(Number(b.dataset.index));cycle()}});showSlide(0);cycle();
$('#enquiryForm').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const message=['Hi Sun Holidays, I’d like to enquire about a trip.','Name: '+d.name,'Travel type: '+d.type,'Destination: '+d.region,d.date?'Preferred date: '+d.date:'',d.size?'Group size: '+d.size:'',d.phone?'Phone: '+d.phone:'',d.details?'Details: '+d.details:''].filter(Boolean).join('\n');$('#enquiryMessage').value=message;$('#enquiryPreview').hidden=false;updateLink();$('#enquiryPreview').scrollIntoView({behavior:'smooth',block:'nearest'})};
function updateLink(){$('#waLink').href=whatsappUrl($('#enquiryMessage').value)}
$('#enquiryMessage').oninput=updateLink;
const atlasPlaces=[
 ['Jammu & Kashmir','Kashmir','kashmir','Mountain & lake escapes','Cruise along Dal Lake, discover mountain views and take a slower pace.'],
 ['Himachal Pradesh','Himachal','manali','Himalayan escapes','Riverside valleys, crisp mountain air and scenic drives.'],
 ['Kerala','Kerala','kerala','Backwaters & green hills','Lush landscapes, backwater journeys and peaceful hill stays.'],
 ['Goa','Goa','goa','Coastal breaks','Golden beaches, coastal towns and easy-going days.'],
 ['Tamil Nadu','Tamil Nadu','ooty','Hill stations & heritage','Tea gardens, heritage sites and refreshing Nilgiri views.'],
 ['Karnataka','Karnataka','karnataka','Culture & heritage','Historic architecture, vibrant cities and green escapes.']
];
let atlasIndex=0;
function renderAtlas(){
 const list=$('#atlasList');if(!list)return;
 list.innerHTML=atlasPlaces.map(([region,name,key],i)=>'<button type="button" class="atlas-pick" data-atlas="'+i+'" aria-pressed="'+String(i===atlasIndex)+'"><img src="/media/'+key+'.webp" alt="" loading="lazy"><span><strong>'+esc(name)+'</strong><small>'+visibleTours().filter(t=>categoryOf(t)==='domestic'&&t.region===region).length+' listed trip option(s)</small></span><span class="atlas-chevron" aria-hidden="true">›</span></button>').join('');
 list.querySelectorAll('button').forEach(b=>b.onclick=()=>selectAtlas(Number(b.dataset.atlas)));selectAtlas(atlasIndex);
}
function selectAtlas(i){atlasIndex=(i+atlasPlaces.length)%atlasPlaces.length;const [region,name,key,tag,description]=atlasPlaces[atlasIndex],photo=$('#atlasPhoto');photo.style.setProperty('--photo',"url('/media/"+key+".webp')");photo.classList.remove('atlas-enter');void photo.offsetWidth;photo.classList.add('atlas-enter');$('#atlasTag').textContent=tag.toUpperCase();$('#atlasName').textContent=name;$('#atlasDescription').textContent=description;$('#atlasLink').href=makeCatalogueUrl('domestic',region);const count=visibleTours().filter(t=>categoryOf(t)==='domestic'&&t.region===region).length;$('#atlasCount').textContent=count+' '+(count===1?'listed trip':'listed trips');document.querySelectorAll('[data-atlas]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.atlas)===atlasIndex)))}
$('#atlasPrev').onclick=()=>selectAtlas(atlasIndex-1);$('#atlasNext').onclick=()=>selectAtlas(atlasIndex+1);
render();
