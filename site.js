const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const src=n=>'assets/'+n+'.webp';
const menu=$('.menu'), dialog=$('dialog');
let sequence=works;
let lang='th', category=-1, visible=works, current;
const tr=(th,en)=>lang==='th'?th:en;
const names=$$('[data-en]').map(el=>[el,el.textContent]);
function setMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  $('#menu').classList.toggle('open',open);
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}
  if(!dialog.open||current===cover||$('.zoomed'))return;
  if(e.key==='ArrowRight')step(1);
  if(e.key==='ArrowLeft')step(-1);
});
const pick=n=>works.find(w=>w.pages[0]===n);
const featured=['besser',7,6,'mesa',13].map(pick);
const years={mesa:'2024–2025',6:'2020–2021, 2025–2026',13:'2023'};
const blurbs={6:['แบนเนอร์และโฆษณา Facebook สำหรับเครื่องมือช่าง แยกภาพสาธิตการใช้งานออกจากภาพโปรโมชันราคา','Web banners and Facebook ads that separate product demos from price promotions'],13:['อินโฟกราฟิกช่วยเลือกสินค้าเกษตร เทียบชนิดหญ้า ใบมีด และรุ่นปั๊มน้ำในภาพเดียว','Infographics that help customers compare grass types, blades and pump models at a glance']};
const framed=(n,ref,x,y,width,height,label)=>'<span class="fit" style="width:'+Math.min(90,86*(width/height)/1.5).toFixed(1)+'%">'+detail(n,ref,x,y,width,height,label)+'</span>';
function detail(n,ref,x,y,width,height,label){
 return '<span class="detail" style="aspect-ratio:'+width+'/'+height+'"><img alt="'+label+'" src="assets/t/'+n+'.webp" decoding="async" style="width:'+ref/width*100+'%;left:'+-x/width*100+'%;top:'+-y/height*100+'%"></span>';
}
const home=detail(7,1400,232,231,942,655,'ZmyHome');
const search=detail(7,1400,232,268,942,353,'ZmyHome search');
const areas=detail(7,1400,232,623,942,233,'ZmyHome locations');
const pack=detail(16,1400,71,241,1262,657,'EUROX');
const saw=detail(16,1400,91,253,416,332,'EUROX CS5800');
const motor=detail(16,1400,507,251,406,328,'EUROX 21V');
const cards=detail(3,1400,532,485,868,592,'Seven Sins');
const set=detail(3,1400,0,370,603,479,'Seven Sins');
const art=[88,535,979].map((x,i)=>detail(4,1400,x,328,355,441,['Frida Kahlo','Vincent van Gogh','Frida Kahlo in blue'][i]));
const studies={
 besser:{year:'APVC BESSER',title:['จากการเทียบสินค้าสู่การคำนวณจำนวนแผ่นหลังคา','From comparing roofing profiles to estimating sheet quantities'],get visual(){return pairDevices()}},

 7:{
   year:'2022–2023',
   title:['ค้นหาบ้านและคอนโดจากงบประมาณหรือทำเล','Finding a home by budget or neighborhood'],
   visual:'<span class="window"><img src="assets/zmy/live-home.webp" alt="ZmyHome" decoding="async"></span>',
   custom(){
    const im=(n,alt)=>'<img class="shot" src="assets/zmy/'+n+'.webp" alt="'+alt+'" decoding="async">';
    const ad=n=>'<img src="assets/zmy/'+n+'.webp" alt="'+tr('โฆษณา Facebook ZmyHome','ZmyHome Facebook ad')+'" decoding="async">';
    const part=(h,p,v)=>'<section class="case-part"><h3>'+h+'</h3><p>'+p+'</p>'+v+'</section>';
    const sec=this.sections;
    const live='<div class="live-pair"><span class="browser"><i></i>'+im('live-home',tr('หน้าแรก zmyhome.com บนคอมพิวเตอร์','zmyhome.com homepage on desktop'))+'</span><span class="handset">'+im('live-mobile',tr('หน้าแรก zmyhome.com บนมือถือ','zmyhome.com homepage on mobile'))+'</span></div>';
    return '<p class="case-lead">'+pick(7)[lang]+'</p><div class="case-links"><a class="live" href="https://zmyhome.com" target="_blank" rel="noopener">'+tr('ดูเว็บไซต์จริง','View live site')+icon('external')+'</a><span class="live-note">'+tr('ภาพหน้าจอจากเว็บไซต์จริง ธ.ค. 2569','Screenshots from the live site, Dec 2026')+'</span></div>'
     +part(tr('ค้นหาได้ทั้งจากชื่อโครงการและงบประมาณ','Search by project name or by budget'),tr(sec[0][1],sec[0][2]),live)
     +part(tr('การ์ดทำเลที่เทียบกันได้','Neighbourhood cards built for comparison'),tr(sec[1][1],sec[1][2]),im('live-areas',tr('การ์ดทำเลยอดนิยมบนเว็บไซต์จริง','Popular neighbourhood cards on the live site')))
     +part(tr('ใช้ระบบการ์ดเดียวกันทั้งหน้า','One card system across the page'),tr('ส่วนคอนโดใกล้รถไฟฟ้าและประกาศล่าสุดใช้โครงการ์ดชุดเดียวกับการ์ดทำเล ผู้ใช้จึงอ่านทั้งหน้าได้คุ้นตาและหาข้อมูลที่ต้องการได้เร็ว','Condos near transit and the latest listings reuse the neighbourhood card structure, so the whole page reads consistently and information is quick to find.'),im('live-listings',tr('คอนโดใกล้รถไฟฟ้าและประกาศล่าสุดบนเว็บไซต์จริง','Condos near transit and latest listings on the live site')))
     +part(tr('โฆษณา Facebook ภาษาภาพเดียวกับเว็บไซต์','Facebook ads in the same visual language'),tr('ออกแบบโฆษณาต่อเนื่องหลายแคมเปญ ทั้งโปรโมชันฝากขายและฝากเช่า แพ็กเกจสำหรับเอเจนต์ และโพสต์ช่วงเทศกาล โดยใช้สีส้ม โลโก้ และคาแรกเตอร์ชุดเดียวกับเว็บไซต์','Designed ads across many campaigns, from sale and rental promotions to agent packages and seasonal posts, using the same orange, logo and characters as the website.'),
       '<div class="ad-grid two">'+ad('ad-l1')+ad('ad-l2')+'</div><div class="ad-grid three">'+[1,2,3,4,5,6].map(i=>ad('ad-s'+i)).join('')+'</div><div class="ad-grid two">'+ad('ad-t1')+ad('ad-t2')+'</div>');
   },
   sections:[
    [search,'โจทย์คือผู้ใช้มีสองแบบ บางคนมีชื่อโครงการในใจ บางคนรู้เพียงงบประมาณ จึงวางช่องค้นหาชื่อโครงการไว้กลางหน้า และออกแบบทางลัดตามงบไว้ด้านล่าง เช่น เช่าคอนโดไม่เกิน 10,000 บาทต่อเดือน หรือซื้อบ้านเดี่ยวไม่เกิน 5 ล้านบาท','Some visitors arrive with a development in mind; others only know their budget. Project and location search sit above a row of price shortcuts, giving both a starting point.'],
    [areas,'สำหรับผู้ที่ยังไม่ได้เลือกทำเล ออกแบบการ์ดย่านให้มีภาพ ชื่อย่าน และจำนวนประกาศในรูปแบบเดียวกัน เพื่อให้เปรียบเทียบได้ก่อนคลิกดูรายละเอียด','Each neighborhood photo carries a place name and listing count. The repeated layout gives people the same information to compare before opening an area.']
   ]},
 16:{
   year:'2020–2021',
   title:['จัดระบบข้อมูลบนกล่องเครื่องมือช่างให้แยกรุ่นได้จากหน้ากล่อง','A packaging system for comparing power tools'],
   visual:pack,
   sections:[
    [pack,'โจทย์คือทำให้เลื่อยโซ่ เครื่องเป่าลม และเครื่องเชื่อมดูเป็นสินค้าตระกูลเดียวกัน แต่ยังแยกประเภทได้ทันที จึงใช้พื้นที่สีแดงกับขาวเป็นโครงร่วม และให้ภาพเครื่องมือกินพื้นที่ส่วนใหญ่ของหน้ากล่อง','Chainsaws, blowers and welders need to look related without becoming interchangeable. A consistent red and white layout ties the range together, while the largest image identifies the tool.'],
    ['<div class="pair">'+saw+motor+'</div>','กล่องเลื่อยวางรหัส CS5800 ใกล้ชื่อสินค้า ส่วนกล่องเครื่องเป่าลมเน้นแรงดัน 21V และจำนวนแบตเตอรี่ ข้อมูลที่เด่นจึงเปลี่ยนตามสิ่งที่ลูกค้าใช้เปรียบเทียบในแต่ละหมวด','The saw places CS5800 next to the product name. The blower calls out voltage and battery count. Each box emphasizes specifications that matter for that tool.']
   ]},
 3:{
   year:'2019',
   title:['จากตัวละครคณะละครสัตว์สู่กล่องเกม กระดาน และการ์ด','From circus characters to a complete tabletop game'],
   visual:cards,
   sections:[
    [set,'โปรเจกต์จบการศึกษาที่ตีความบาปทั้งเจ็ดเป็นคณะละครสัตว์ ใช้ลายทางและรูปทรงเต็นท์เป็นภาพหลักบนกล่อง เพื่อบอกฉากของเกมตั้งแต่ก่อนเปิดเล่น','A graduation project interpreting the seven deadly sins as a circus troupe. Stripes and a circus tent establish the setting before the box opens.'],
    [cards,'ตัวละครแต่ละตัวใช้สีประจำตัวและรูปทรงเดียวกันทั้งบนตัวหมากและการ์ด ผู้เล่นจึงจับคู่ตัวหมากบนกระดานกับการ์ดทักษะในมือได้ง่าย','Each character keeps its colors and silhouette across playing pieces and skill cards, helping players match the piece on the board with the card in their hand.']
   ]},
 4:{
   year:'2021',
   title:['ศึกษาสีและน้ำหนักฝีแปรงผ่านภาพบุคคลสามภาพ','Three portrait studies in color and brushwork'],
   visual:'<span class="triptych">'+art.join('')+'</span>',
   sections:[
    ['<div class="pair">'+art[0]+art[2]+'</div>','ตัวแบบเดียวกันวาดสองครั้ง ภาพแรกใช้ใบไม้สีเขียวเป็นฉากหลังและวางดอกไม้เหนือใบหน้า อีกภาพถอยออกมาให้เห็นท่าทาง และใช้สีแดงล้อมชุดสีน้ำเงิน','The same sitter, painted twice. One portrait frames her face with leaves and flowers; the other pulls back to show her posture, setting a blue dress against red.'],
    [art[1],'ภาพแวนโก๊ะใช้รอยแปรงสั้นตามแนวใบหน้าและเครา ตัดสีส้มกับพื้นหลังสีน้ำเงินอมเขียวเพื่อดึงสายตาไปที่แววตา','In the Van Gogh study, short marks follow the contours of the face and beard. Warm orange against blue-green brings the eyes forward.']
   ]}
};
function mesaCover(){
 return '<span class="ad-cover mesa-cover"><img src="assets/camp/thumb/lineup.webp" alt=""><img src="assets/justme/thumb/zom.webp" alt=""><img src="assets/justme/thumb/seafood.webp" alt=""></span>';
}
const euroxCover=()=>'<span class="ad-cover">'+['kv-01-steel-z-drill.webp','kv-05-belt-compressors.webp','campaign-5.webp'].map(f=>{const a=euroxArchive.find(x=>x.file===f);return '<img src="assets/eurox/thumb/'+f+'.webp" alt="'+(a?tr(a.altTh,a.altEn):'EUROX')+'" decoding="async">'}).join('')+'</span>';
function makeCard(w,asRow){
 const n=w.pages[0],study=studies[n],c=document.createElement('button');
 c.className='project p'+n;
 c.setAttribute('aria-haspopup','dialog');
 const [ref,x,y,width,height]=w.crop;
 const visual=n==='mesa'?mesaCover():n===6?euroxCover():study?study.visual:height?framed(n,ref,x,y,width,height,w.name):detail(n,ref,x,y,width,width/1.5,w.name);
 const blurb=study?study.title:blurbs[n];
 if(asRow){
   c.classList.add('row');
   const isRoof=n==='besser';
   const desc=isRoof?roofLead():(w[lang]||(blurb?tr(...blurb):''));
   const when=study?study.year:years[n];
   c.innerHTML='<span class="thumb">'+(isRoof?pairDevices():visual)+'</span><span class="row-text"><small>'+w.type+(when&&!isRoof?' · '+when:'')+(isRoof?' · APVC BESSER':'')+'</small><strong>'+w.name+'</strong><span class="summary">'+desc+'</span><b>'+tr(isRoof?'ดูกรณีศึกษา':'ดูผลงาน',isRoof?'Read case study':'View project')+icon('arrow')+'</b></span>';
 }else c.innerHTML='<span class="thumb">'+visual+'</span><span class="caption"><strong>'+w.name+'</strong><small>'+w.type+'</small>'+icon('external')+'</span>';
 if(n==='besser'&&asRow)c.id='besser-redesign';
 c.onclick=()=>show(w);
 return c;
}
const channel='https://www.tiktok.com/@apvcroofthailand1';
const clips=[
 {id:'7592183946763455765',views:'340.3K',date:['ม.ค. 2569','Jan 2026'],bg:'models',tag:['เปิดตัวสินค้า','Product launch'],hook:['มาแล้ว <em>BM760</em><br>ลอนเดียวกับเมทัลชีท','<em>BM760</em> is here:<br>the metal-sheet profile'],title:['เปิดตัวหลังคารุ่น BM760','Launching the BM760 roof']},
 {id:'7644877822011493653',views:'93.5K',date:['พ.ค. 2569','May 2026'],bg:'roof',tag:['รีวิวงานติดตั้ง','Installation story'],hook:['สกายวอล์คใหม่ กทม.<br>เลือก <em>APVC BESSER</em>','Bangkok’s new skywalk<br>chose <em>APVC BESSER</em>'],title:['งานหลังคาสกายวอล์ค กทม.','Bangkok skywalk roof project']},
 {id:'7616342821846453524',views:'91.5K',date:['มี.ค. 2569','Mar 2026'],bg:'layers',tag:['โชว์งานติดตั้ง','Installation showcase'],hook:['หลังคาเสียงดัง<br>เวลาฝนตก? <em>เปลี่ยนเลย</em>','Noisy roof<br>when it rains? <em>Fix it</em>'],title:['หลังคาทึบหรือใส มุมไหนก็สวย','Solid or clear roofing, both look good']},
 {id:'7637078179546549524',views:'46.7K',date:['พ.ค. 2569','May 2026'],bg:'new-compare',tag:['ทดสอบเปรียบเทียบ','Side-by-side test'],hook:['ทดสอบกลางแดดจริง<br><em>เย็นกว่า</em>เมทัลชีท','Real sun test:<br><em>cooler</em> than metal sheet'],title:['ทดสอบความร้อนกลางแดด','Heat test in direct sun']}
];
function clipBlock(){
 const box=document.createElement('div');
 box.className='videos';
 box.innerHTML='<div class="videos-head"><div><h3>'+tr('วิดีโอ TikTok ที่คิดและตัดต่อเอง','TikTok videos I concepted and edited')+'</h3><p>'+tr('คลิปจากช่วงที่ดูแลช่อง TikTok ของ APVC BESSER เอง ตั้งแต่คิดคอนเซ็ปต์ ถ่ายทำ จนถึงตัดต่อ','From the period I ran APVC BESSER’s TikTok channel myself, from concept and shooting to editing.')+'</p></div><p class="videos-sum"><strong>572K</strong>'+tr('ยอดชมรวม 4 คลิป','total views, 4 clips')+'</p></div><div class="clips">'+clips.map(c=>'<a class="clip" href="'+channel+'/video/'+c.id+'" target="_blank" rel="noopener"><span class="clip-cover real"><img src="assets/clips/'+c.id+'.webp" alt="'+tr('ปกคลิป','Video cover')+': '+tr(...c.title)+'" decoding="async"><span class="clip-views"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>'+c.views+' '+tr('วิว','views')+'</span></span><span class="clip-meta"><b>'+tr(...c.title)+'</b><small>'+tr(...c.tag)+' · '+tr(...c.date)+' · '+tr('ดูบน TikTok','Watch on TikTok')+' ↗</small></span></a>').join('')+'</div><p class="videos-note">'+tr('ยอดชม ณ ธันวาคม 2569 · กดที่การ์ดเพื่อดูคลิปบน TikTok','Views as of December 2026. Open a card to watch on TikTok.')+'</p>';
 return box;
}
function renderCards(){
 const home=category===-1, rest=[15,12,19,20,21,17,5,3,4].map(pick).filter(Boolean);
 visible=home?featured.concat(rest):works.filter(w=>category===0||w.categories.includes(category));
 $('#works-title').textContent=home?tr('ผลงานเด่น','Selected work'):tr(groups[category][0],groups[category][1]);
 $('#browse').hidden=true;
 $$('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i-1===category)));
 $('#projects').dataset.mode=home?'featured':'index';
 if(!home){$('#projects').replaceChildren(...visible.map(w=>makeCard(w,false)));return}
 const more=document.createElement('div');
 more.className='more-work';
 more.innerHTML='<h3>'+tr('ผลงานอื่น ๆ','More work')+'</h3>';
 const grid=document.createElement('div');
 grid.className='others';
 grid.append(...rest.map(w=>makeCard(w,false)));
 more.append(grid);
 $('#projects').replaceChildren(...featured.map(w=>makeCard(w,true)),clipBlock(),more);
}
$('#browse').onclick=()=>{category=0;renderCards();$('#work').scrollIntoView();$('#filters button:nth-child(2)').focus({preventScroll:true})};
function language(value){
  lang=value;
  document.documentElement.lang=value;
  names.forEach(([el,th])=>el.textContent=tr(th,el.dataset.en));
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.lang===lang)));
  $('#filters').replaceChildren(...[['งานเด่น','Featured'],...groups].map(([th,en],idx)=>{const i=idx-1;
    const button=document.createElement('button');
    button.textContent=tr(th,en);
    button.onclick=()=>{category=i;renderCards()};
    return button;
  }));
  renderCards();
}
$$('.lang button').forEach(b=>b.onclick=()=>language(b.lang));
language('th');
const adGroupOf={'campaign-117.webp':'bannerNew','banner-11-midyear-sale.webp':'bannerNew','campaign-166.webp':'content','campaign-152.webp':'spec'};
const channelOf=a=>adGroupOf[a.file]||({banner:'banner',fb:'fb',cny:'cny',sp:'spec',pr:'promo',ct:'content',pk:'pack'})[a.file.split('-')[0]]||'product';
const adChannels={poster:['โปสเตอร์เทศกาล','Festival posters'],admission:['กำหนดการและบัตรเข้างาน','Schedule and tickets'],prizes:['กิจกรรมและของรางวัล','Giveaways and sponsor prizes'],artist:['โปสเตอร์ศิลปิน','Live music posters'],food:['เมนูอาหาร','Food menu'],drink:['โปรโมชันเครื่องดื่ม','Drink promotions'],product:['แคมเปญสินค้า','Product campaigns'],spec:['โฆษณาสเปกสินค้า','Spec-led product ads'],promo:['โปรโมชันและการ์ดราคา','Promotions and price cards'],content:['คอนเทนต์ให้ความรู้','Educational content'],banner:['แบนเนอร์เว็บไซต์','Website banners'],bannerNew:['แบนเนอร์เว็บไซต์','Website banners'],pack:['บรรจุภัณฑ์','Packaging'],fb:['โฆษณา Facebook','Facebook ads'],cny:['ตรุษจีน 2021','Chinese New Year 2021']};
const mesaBrands={
 camp:{title:'Camping Club Thailand Festival',ads:campAds,groups:['poster','admission','prizes'],desc:['ออกแบบช่วงกรกฎาคม–ตุลาคม 2567 · จัดงานวันที่ 1–3 พฤศจิกายน 2567','Designed July–October 2024 · Festival dates 1–3 November 2024']},
 justme:{title:'JUST ME BAR',ads:justMeAds,groups:['artist','food','drink'],desc:['ออกแบบช่วงกุมภาพันธ์–มีนาคม 2568 · ใช้ตัวอักษรตัดแปะและสีที่ต่างกันให้แต่ละวง แล้วจับคู่ภาพอาหารและเครื่องดื่มกับสีม่วงและเหลืองของร้าน','Designed February–March 2025 · Cutout lettering and a distinct colour for each act, alongside food and drink photography in the bar’s purple and yellow palette.']}
};
let brand='camp';
const activeAds=()=>current?.pages[0]==='mesa'?mesaBrands[brand].ads:euroxAds;
function mesaGallery(){
 const selected=mesaBrands[brand];
 const tabs=Object.entries(mesaBrands).map(([id,b])=>`<button type="button" data-brand="${id}" aria-pressed="${id===brand}"><img src="assets/${id}/thumb/${b.ads[0].file}" alt=""><span>${b.title}<small>${b.ads.length} ${tr('ภาพ','images')}</small></span></button>`).join('');
 return '<div class="brand-picker">'+tabs+'</div><p>'+tr(...selected.desc)+'</p><section class="ads" aria-label="'+selected.title+'">'+selected.groups.map(key=>{
 const cards=selected.ads.map((a,i)=>a.group===key?`<button type="button" class="ad-card" data-ad="${i}" aria-haspopup="dialog"><img src="assets/${brand}/thumb/${a.file}" width="${a.w}" height="${a.h}" alt="${tr(a.altTh,a.altEn)}" loading="lazy"></button>`:'').filter(Boolean);
 const layout=key==='poster'?'lineup':key==='admission'?'passes':cards.length===4?'four':cards.length===2?'two':'trio';
 return `<div class="ad-set"><h4><span>${tr(...adChannels[key])}</span><i></i><small>${cards.length} ${tr('ภาพ','images')}</small></h4><div class="ad-grid ${layout}">${cards.join('')}</div></div>`;
 }).join('')+'</section>';
}
$('#study').addEventListener('click',e=>{
 const btn=e.target.closest('[data-brand]');
 if(!btn||brand===btn.dataset.brand)return;
 brand=btn.dataset.brand;
 $('#study').innerHTML=mesaGallery();
 history.replaceState(null,'','#project-'+brand);
 $('#study [aria-pressed="true"]').focus({preventScroll:true});
});
function euroxGallery(){
  const eras={free:[tr('2568–2569','2025–2026'),tr('ฟรีแลนซ์','Freelance'),tr('รับงานออกแบบให้ EUROX แบบฟรีแลนซ์','Freelance design work for EUROX')],office:[tr('2563–2564','2020–2021'),tr('งานประจำ','Full-time'),tr('ช่วงทำงานประจำ งานบรรจุภัณฑ์ แบนเนอร์ และโฆษณาออนไลน์','Packaging, banners and online ads from my full-time role')]};
  const sets=[
    {key:'product',layout:'ad-grid',era:'free'},
    {key:'spec',layout:'ad-grid four',era:'free'},
    {key:'promo',layout:'ad-grid',era:'free'},
    {key:'content',layout:'ad-grid',era:'free'},
    {key:'bannerNew',layout:'ad-rows keep',rows:[[0,2]],era:'free'},
    {key:'pack',layout:'ad-grid',era:'office'},
    {key:'banner',layout:'ad-rows keep',rows:[[0,3]],era:'office'},
    {key:'fb',layout:'ad-rows keep',rows:[[0,3],[3,6]],era:'office'},
    {key:'cny',layout:'ad-rows keep',rows:[[0,3],[3,6]],era:'office'}
  ];
  const eraCount=e=>euroxAds.filter(a=>sets.some(s=>s.era===e&&s.key===channelOf(a))).length;
  const timeline='<ol class="ad-timeline">'+['free','office'].map(e=>'<li><b>'+eras[e][0]+'</b><span>'+eras[e][1]+' · '+eraCount(e)+' '+tr('ชิ้น','pieces')+'</span></li>').join('')+'</ol>';
  let lastEra='';
  return '<section class="ads" aria-label="'+tr('ภาพงานโฆษณา EUROX','EUROX advertising work')+'">'+timeline+sets.map(s=>{
    const items=euroxAds.map((a,i)=>({a,i})).filter(o=>channelOf(o.a)===s.key);
    const card=({a,i})=>'<button type="button" class="ad-card" data-ad="'+i+'" aria-haspopup="dialog"'+(s.rows?' style="flex-grow:'+(a.w/a.h).toFixed(3)+'"':'')+'><img src="assets/eurox/thumb/'+a.file+'.webp" width="'+a.w+'" height="'+a.h+'" alt="'+tr(a.altTh,a.altEn)+'" loading="lazy"></button>';
    const cards=s.rows?s.rows.map(([from,to])=>'<div class="ad-row">'+items.slice(from,to).map(card).join('')+'</div>').join(''):items.map(card).join('');
    const layout=(s.layout==='ad-flow'&&items.length<3?'ad-grid two':s.layout)+(items.length===3&&s.layout==='ad-grid'?' trio':'');
    const eraHead=s.era!==lastEra?(lastEra=s.era,'<div class="ad-era"><span>'+eras[s.era][0]+'</span><b>'+eras[s.era][1]+'</b><small>'+eras[s.era][2]+'</small></div>'):'';
    return eraHead+'<div class="ad-set"><h4><span>'+tr(adChannels[s.key][0],adChannels[s.key][1])+'</span><i></i><small>'+items.length+' '+tr('ภาพ','ads')+'</small></h4><div class="'+layout+'">'+cards+'</div></div>';
  }).join('')+'</section>';
}
let adViewer,adAt=0;
function paintAd(){
  const a=activeAds()[adAt];if(!a||!adViewer)return;
  const img=adViewer.querySelector('img');
  img.src=(a.group?'assets/'+brand+'/':'assets/eurox/')+a.file;img.width=a.w;img.height=a.h;img.alt=tr(a.altTh,a.altEn);
  const key=a.group||channelOf(a);
  adViewer.querySelector('.ad-meta span').textContent=tr(adChannels[key][0],adChannels[key][1]);
  adViewer.querySelector('.ad-meta b').textContent=(adAt+1)+' / '+activeAds().length;
}
function stepAd(n){adAt=(adAt+n+activeAds().length)%activeAds().length;paintAd()}
function openAd(i){
  if(!activeAds()[i])return;
  adAt=i;
  if(!adViewer){
    adViewer=document.createElement('dialog');
    adViewer.className='ad-viewer';
    adViewer.innerHTML='<img alt=""><button type="button" class="ad-close" data-act="close" aria-label="ปิด / Close"><svg aria-hidden="true"><use href="#close"/></svg></button><button type="button" class="ad-nav prev" data-act="prev" aria-label="ก่อนหน้า / Previous"><svg aria-hidden="true"><use href="#arrow"/></svg></button><button type="button" class="ad-nav next" data-act="next" aria-label="ถัดไป / Next"><svg aria-hidden="true"><use href="#arrow"/></svg></button><p class="ad-meta" aria-live="polite"><span></span><b></b></p>';
    adViewer.addEventListener('click',e=>{
      const btn=e.target.closest('button');
      if(btn){const act=btn.dataset.act;if(act==='prev')stepAd(-1);else if(act==='next')stepAd(1);else adViewer.close()}
      else if(e.target===adViewer)adViewer.close();
    });
    adViewer.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'){e.preventDefault();stepAd(-1)}
      else if(e.key==='ArrowRight'){e.preventDefault();stepAd(1)}
    });
    document.body.append(adViewer);
  }
  adViewer.setAttribute('aria-label',current.pages[0]==='mesa'?mesaBrands[brand].title:current.name);
  paintAd();
  if(!adViewer.open)adViewer.showModal();
}
document.addEventListener('click',e=>{const card=e.target.closest&&e.target.closest('.ad-card');if(card)openAd(+card.dataset.ad)});
function show(w){
  current=w;
  sequence=visible.includes(w)?visible:works;
  $('#kind').textContent=w.type+(studies[w.pages[0]]?'  /  '+studies[w.pages[0]].year:'');
  $('#project-name').textContent=w.name;
  const study=studies[w.pages[0]];
  const isRoof=w.pages[0]==='besser';
  const isMesa=w.pages[0]==='mesa';
  if(isMesa)brand=location.hash==='#project-justme'?'justme':'camp';
  const custom=!isRoof&&study&&study.custom;
  dialog.classList.toggle('roof-case',isRoof);
  dialog.classList.toggle('custom-case',!!custom);
  if(isRoof)mountRoof();
  else if(custom)$('#study').innerHTML=study.custom();
  else $('#study').innerHTML=study?study.sections.map(([image,a,b])=>'<section><p>'+tr(a,b)+'</p>'+image+'</section>').join(''):'';
  $('#description').hidden=isMesa||isRoof||!!custom||w.pages[0]===6;
  $('#description').textContent=tr('แผ่นผลงานต้นฉบับ','Original project sheets');
  if(!study)$('#study').innerHTML=isMesa?mesaGallery():'<p>'+w[lang]+'</p>'+(w.pages[0]===6?euroxGallery():'');
  $('#gallery').replaceChildren(...(isMesa||custom||isRoof||w.pages[0]===6?[]:w.pages).map((id,i)=>{
    const btn=document.createElement('button');
    btn.className='full';
    btn.setAttribute('aria-pressed','false');
    btn.setAttribute('aria-label',tr('ขยายหรือย่อภาพที่ ','Toggle zoom on image ')+(i+1));
    const img=new Image();
    img.alt=w.name+' — '+w.type+' ('+(i+1)+'/'+w.pages.length+')';
    if(isRoof){img.alt=tr(...shots[id]);img.src="assets/besser/"+id+".jpg"}else img.src=src(id);
    btn.append(img);
    btn.onclick=e=>{
      const rect=btn.getBoundingClientRect();
      const rx=e.detail?(e.clientX-rect.left+btn.scrollLeft)/img.clientWidth:.5;
      const ry=e.detail?(e.clientY-rect.top+btn.scrollTop)/img.clientHeight:.5;
      const zoom=btn.classList.toggle('zoomed');
      btn.setAttribute('aria-pressed',String(zoom));
      btn.scrollTo(rx*img.clientWidth-btn.clientWidth/2,ry*img.clientHeight-btn.clientHeight/2);
    };
    return btn;
  }));
  $('.stepper').hidden=w===cover||sequence.length===1;
  $('#position').textContent=(sequence.indexOf(w)+1)+' / '+sequence.length;
  if(!dialog.open){dialog.showModal();$('#close-project').focus()}
  if(w!==cover)history.replaceState(null,'','#project-'+(isMesa?brand:w.pages[0]));
  $('#details').scrollTop=0;
}
function step(n){show(sequence[(sequence.indexOf(current)+n+sequence.length)%sequence.length])}
$('#prev').onclick=()=>step(-1);
$('#next').onclick=()=>step(1);
$('#cover').onclick=()=>show(cover);
$('#close-project').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
let timer;
$('#copy-email').onclick=async()=>{
  const email=$('.email a');
  let done=false;
  try{await navigator.clipboard.writeText(email.textContent);done=true}
  catch{
    const range=document.createRange();
    range.selectNodeContents(email);
    const selection=getSelection();
    selection.removeAllRanges();selection.addRange(range);
    try{done=document.execCommand('copy')}catch{}
    if(done)selection.removeAllRanges();
  }
  $('#copied').textContent=done?tr('คัดลอกแล้ว','Copied'):tr('เลือกอีเมลแล้ว กดคัดลอกได้เลย','Email selected. Use Copy.');
  clearTimeout(timer);
  timer=setTimeout(()=>$('#copied').textContent='',2400);
};
function updateSection(){
  const mark=window.innerHeight*.32;
  const key=$('#about').getBoundingClientRect().top<mark||innerHeight+scrollY>=document.documentElement.scrollHeight-1?'about':$('#work').getBoundingClientRect().top<mark?'work':'home';
  $$('#menu a').forEach(a=>{
    if(a.hash==='#'+key)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',updateSection,{passive:true});
updateSection();


function loadProject(){
 const w=['#project-camp','#project-justme'].includes(location.hash)?pick('mesa'):works.find(v=>location.hash==='#project-'+v.pages[0]);
 if(w) show(w);
}
dialog.addEventListener('close',()=>{if(location.hash.startsWith('#project-'))history.replaceState(null,'',location.href.split('#')[0])});
window.addEventListener('hashchange',loadProject);
loadProject();

// Local file previews cannot rely on an HTTP download response.
if(location.protocol==='file:'){
 const pdf=document.createElement('script');
 pdf.src='offline-pdf.js';
 document.head.append(pdf);
}
