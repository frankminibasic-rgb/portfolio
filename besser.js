const besser='https://frankminibasic-rgb.github.io/apvcroof-preview/';
const roofCopy=[
 ['บทบาทในโปรเจกต์','My role',
 'รับผิดชอบเว็บไซต์ BESSER Roof ครบทุกขั้นตอน ตั้งแต่วางโครงสร้างเนื้อหา ออกแบบ UX/UI สำหรับคอมพิวเตอร์และมือถือ ไปจนถึงพัฒนาเว็บไซต์ โดยเริ่มจากคำถามหลักของผู้ใช้สองข้อ คือ รุ่นไหนเหมาะกับงาน และต้องใช้กี่แผ่น แล้ววางลำดับหน้าตามนั้น',
 'Responsible for the BESSER Roof website end to end: content structure, UX/UI for desktop and mobile, and development. The page flow starts from the two questions users ask: which profile suits the project, and how many sheets are needed.'],
 ['ย่อยข้อมูลเทคนิคให้เป็นภาพ','Turning technical data into a diagram',
 'โจทย์คือโครงสร้างหลังคา 5 ชั้นที่อธิบายด้วยข้อความได้ยาก จึงออกแบบส่วนนี้เป็นภาพแยกชั้นพร้อมหมายเลขกำกับ คู่กับคำอธิบายสั้น ๆ ของแต่ละชั้น เป็นตัวอย่างของการย่อยข้อมูลเชิงเทคนิคให้เข้าใจได้ในภาพเดียว',
 'The challenge was a five-layer structure that is hard to explain in words. The section pairs a numbered exploded view with a short note for each layer, condensing technical information into a single readable diagram.'],
 ['จัดลำดับข้อมูลให้เปรียบเทียบได้','Designing for comparison',
 'ออกแบบการ์ดสินค้า BMH, BML และ BM760 ให้ใช้ลำดับข้อมูลเดียวกัน คือ ภาพลอน ตัวอย่างสี และสเปก แล้วใช้แถบสีแยกค่าหน้ากว้างหลังซ้อนทับออกจากความกว้างแผ่นเต็ม ให้ข้อมูลที่สำคัญที่สุดเด่นขึ้นด้วยการออกแบบ โดยไม่ต้องเพิ่มข้อความ',
 'The BMH, BML and BM760 cards share one sequence of profile, color samples and specifications. A color band separates effective coverage from total sheet width, letting layout rather than extra copy signal what matters most.'],
 ['จากไอเดียสู่เครื่องมือที่ใช้งานได้จริง','From idea to working tool',
 'เสนอไอเดียเครื่องคำนวณจำนวนแผ่นหลังคาเอง แล้วออกแบบขั้นตอนการใช้งาน หน้าจอ และพัฒนาเองทั้งหมด ผู้ใช้เลือกหน้างานและทรงหลังคา กรอกขนาดคู่กับภาพแนววัด แล้วเห็นผลพร้อมวิธีคำนวณทันที งานนี้รวมทั้ง UX/UI และการพัฒนาเว็บไว้ในชิ้นเดียว',
 'Proposed the estimator, then designed the flow and interface and built it independently. Users pick an application and roof shape, enter dimensions beside a measurement diagram, and see the result and its calculation update instantly. It combines UX/UI and development in one piece.'],
 ['ออกแบบสำหรับจอมือถือ','Designing for mobile',
 'บนมือถือ วางปุ่มโทรและ LINE ให้ติดอยู่ด้านล่างจอตลอด และปรับเครื่องคำนวณให้ใช้งานบนจอเล็กได้สะดวก ผู้ใช้จึงไม่ต้องเลื่อนกลับไปหาช่องทางติดต่อระหว่างดูข้อมูล',
 'On mobile, call and LINE actions stay fixed at the bottom of the screen, and the estimator is adapted for small screens, so users never have to scroll back to find a way to get in touch.']
];
const shots={
 roof:['หน้าแรก BESSER Roof บนคอมพิวเตอร์','BESSER Roof desktop homepage'],
 mobile:['หน้าแรกบนมือถือพร้อมปุ่มโทรและ LINE','Mobile homepage with call and LINE actions'],
 layers:['ภาพแยกชั้นวัสดุ APVC ทั้งห้าชั้น','Exploded view of five APVC layers'],
 models:['ตารางเทียบหลังคา BMH, BML และ BM760','BMH, BML and BM760 product comparison'],
 calc:['แบบฟอร์มประเมินจำนวนแผ่นหลังคา','Roof sheet estimator'],
 'mobile-calc':['การเลือกหน้างานบนมือถือ','Mobile application picker'],
 measure6:['ความกว้าง 6 เมตร ระบบแสดง 12 แผ่น','Six meters wide, 12 sheets shown'],
 measure9:['ความกว้าง 9 เมตร ระบบแสดง 18 แผ่น','Nine meters wide, 18 sheets shown']
};
const shot=k=>'<img src="assets/besser/'+k+'.jpg" alt="'+tr(...shots[k])+'">';
const previewLink=(hash='',label=tr('ดูเว็บไซต์จริง','View live site'))=>'<a class="live" href="'+besser+hash+'" target="_blank" rel="noopener">'+label+icon('external')+'</a>';
const pairDevices=()=>'<span class="devices"><span class="screen">'+shot('roof')+'</span><span class="phone">'+shot('mobile')+'</span></span>';
function roofLead(){return tr('ผมสร้างเว็บใหม่ทั้งระบบให้ลูกค้าเทียบหลังคา 3 รุ่น คำนวณจำนวนแผ่นจากขนาดหน้างาน และส่งสเปกให้ทีมขายขอราคาได้ในขั้นตอนเดียวกัน','I rebuilt the website so customers could compare three profiles, estimate sheet quantities and share specifications with sales for a quote.')}
function spotlight(){
 return '<span class="spotlight"><span class="spot-text"><small>'+tr('เว็บไซต์ · APVC BESSER','Website · APVC BESSER')+'</small><strong>BESSER Roof</strong><span>'+tr('ออกแบบและพัฒนาเว็บไซต์ใหม่ทั้งหมดหลังพบปัญหา SEO ของเว็บเดิม พร้อมเครื่องคำนวณจำนวนแผ่นหลังคาที่ช่วยให้ลูกค้าเลือกสินค้าและประเมินงานได้เอง','A complete website redesign after an SEO audit, with a three-model comparison and a roof sheet estimator that lets customers size their own projects.')+'</span><b>'+tr('ดูกรณีศึกษา','Read case study')+icon('arrow')+'</b></span>'+pairDevices()+'</span>';
}
function roofSection(index,visual){
 const [a,b,c,d]=roofCopy[index];
 return '<section class="roof-part"><h3>'+tr(a,b)+'</h3><p>'+tr(c,d)+'</p>'+visual+'</section>';
}
function mountRoof(){
 const intro='<div class="case-links">'+previewLink()+'<a class="paper-link" href="BESSER-Roof.pdf" target="_blank" rel="noopener">'+tr('เปิดกรณีศึกษา PDF','Case study PDF (Thai)')+icon('external')+'</a></div>';
 const toggle='<div class="measure"><h4>'+tr('ลองเปลี่ยนความกว้างของหลังคา','Try a different roof width')+'</h4><div class="choices" role="group" aria-label="ความกว้าง / Width">'+[6,9].map(n=>'<button data-width="'+n+'" aria-pressed="'+(n===6)+'">'+tr('กว้าง '+n+' ม.',n+' m wide')+'</button>').join('')+'<strong id="amount" aria-live="polite"></strong></div><div id="proof"></div><small>'+tr('ตัวอย่างจากเว็บจริง · รุ่น BML ทรงจั่ว ความยาวตามลาด 3 ม.','Screen examples from the live estimator for BML, gable roof, 3 m slope length. Figures are illustrative estimates.')+'</small>'+previewLink('#estimator',tr('ลองเครื่องคำนวณบนเว็บไซต์','Try the live estimator'))+'</div>';
 const redesignText=[
'เริ่มจากตรวจ SEO ของเว็บไซต์เดิมบน Google Sites และพบว่าถูกปิดการจัดทำดัชนี หน้าเว็บจึงไม่ขึ้นบน Google หลังแก้ปัญหานี้แล้ว จึงเสนอและลงมือออกแบบพัฒนาเว็บไซต์ใหม่ทั้งหมด',
'โปรเจกต์นี้รวมหลายทักษะไว้ในงานเดียว ทั้งการวางโครงสร้างข้อมูล การออกแบบ UX/UI การออกแบบสำหรับมือถือ และการพัฒนาเว็บไซต์'
];
const compareVisual='<div class="compare-grid"><figure><figcaption>ก่อนปรับ · Google Sites</figcaption><img src="assets/besser/old-compare.jpg" alt="หน้าเว็บไซต์เดิมบน Google Sites"><a href="https://sites.google.com/view/apvcroof/" target="_blank" rel="noopener">เปิดเว็บเดิม ↗</a></figure><figure><figcaption>หลังปรับ · เว็บไซต์ใหม่</figcaption><img src="assets/besser/new-compare.jpg" alt="หน้าแรกเว็บไซต์ BESSER Roof ที่ออกแบบใหม่"><a href="'+besser+'" target="_blank" rel="noopener">เปิดเว็บใหม่ ↗</a></figure></div>';
window.redesignText=redesignText;window.compareVisual=compareVisual;
const part=(n,title,copy,visual)=>'<section class="roof-part chapter"><div class="chapter-copy"><span class="index-no">'+n+'</span><div><h3>'+title+'</h3><p>'+copy+'</p></div></div>'+visual+'</section>';
 const opening='<section class="re-open"><h3>'+tr('จากเว็บแนะนำสินค้า สู่เครื่องมือเลือกหลังคา','From product catalog to roof selection tool')+'</h3>'+intro+'</section>';
 const notes={
 compare:[tr('รวมเบอร์โทร QR Code และจุดขายไว้ในแบนเนอร์ ลูกค้าต้องอ่านภาพเพื่อหาช่องทางติดต่อ','The banner combines benefits, a phone number and a QR code.'),tr('ลูกค้ากดขอราคา ขอตัวอย่าง คำนวณแผ่น หรือนัดดูหน้างานได้จากหน้าแรก','Visitors can request a quote, ask for samples, estimate sheets or book a site visit from the homepage.')],
 models:[tr('ภาพสเปกแสดงทีละรุ่น ลูกค้าต้องจำตัวเลขไว้เทียบกับรุ่นอื่น','Specifications are shown one model at a time, so readers need to remember values.'),tr('ลูกค้าเทียบหน้ากว้างใช้งานได้ในแถวเดียว แล้วกดคำนวณต่อจากรุ่นที่เลือก','Buyers can compare effective widths in one row and open the estimator for their chosen profile.')]
 };
 const pair=(key,th,en)=>'<div class="compare-grid">'+['old','new'].map((side,i)=>'<figure><figcaption>'+[tr('เว็บเดิม · Google Sites','Original · Google Sites'),tr('เว็บใหม่ · BESSER Roof','Redesign · BESSER Roof')][i]+'</figcaption><img src="assets/besser/'+side+'-'+key+'.jpg" alt="'+tr(th[i],en[i])+'"><span class="difference">'+notes[key][i]+'</span></figure>').join('')+'</div>';
 const modelsPair=pair('models',['สเปกรุ่น BML','ตารางเทียบสามรุ่น'],['BML details','Three models']);
 $('#study').innerHTML=fullComparison()+opening+
 '<section class="chapter re-first">'+modelsPair+'</section>'+
 part('01',tr('เครื่องคำนวณที่ผมริเริ่มเอง','The estimator I proposed and built'),tr('ผมเสนอและพัฒนาเครื่องมือนี้ขึ้นใหม่ พร้อมออกแบบภาพบอกแนววัดให้ลูกค้ากรอกขนาดเอง ตัวอย่างหลังคาทรงจั่วกว้าง 6 เมตร ใช้รุ่น BML ฝั่งละ 6 แผ่น รวม 12 แผ่น เมื่อเพิ่มความกว้างเป็น 9 เมตร ผลจะเปลี่ยนเป็น 18 แผ่น','I proposed, designed and built this tool. Switch from 6 to 9 meters below to compare the estimated sheet counts.'),toggle)+
 part('02',tr('อธิบายวัสดุ 5 ชั้นด้วยภาพ','Explaining five layers in one illustration'),tr('ผมใช้ภาพแยกชั้นวัสดุและใส่หมายเลขคู่กับคำอธิบาย เพื่อให้เห็นว่าฉนวนอยู่ตรงไหนและแต่ละชั้นทำหน้าที่อะไร','I paired a numbered diagram with short explanations to show the insulation and the role of each layer.'),'<div class="layer-diagram">'+shot('layers')+'</div>')+
 part('03',tr('ติดต่อทีมขายได้ระหว่างดูสเปก','Contacting sales on mobile'),tr('หลังคำนวณ ลูกค้าคัดลอกสเปกไปส่งทาง LINE เพื่อขอราคาได้ ผมวางปุ่มโทรและ LINE ไว้ด้านล่างจอ จึงติดต่อทีมขายได้โดยไม่ต้องเลื่อนกลับไปหาเบอร์โทร','I kept call and LINE actions at the bottom of the mobile screen so customers could ask questions while reviewing specifications.'),'<div class="mobiles">'+shot('mobile')+shot('mobile-calc')+'</div>')+
 part('04',tr('แก้ปัญหาที่ทำให้ค้นหาเว็บเดิมไม่เจอ','Removing an indexing restriction'),tr('ตอนตรวจ SEO ผมพบว่าเว็บเดิมปิดการจัดทำดัชนีไว้ ผมจึงแก้การตั้งค่าให้ Google สามารถนำหน้าเว็บไปจัดทำดัชนีได้','My SEO review identified an indexing restriction. I changed the setting to allow indexing.'),'');
 wireComparison($('#study .whole'));
 function enableZoom(img){
  const btn=document.createElement('button');
  btn.className='full inline-shot';
  btn.setAttribute('aria-pressed','false');
  btn.setAttribute('aria-label',tr('ขยายหรือย่อภาพ ','Toggle zoom ')+img.alt);
  img.replaceWith(btn);
  btn.append(img);
  btn.onclick=()=>{const active=btn.classList.toggle('zoomed');btn.setAttribute('aria-pressed',String(active));btn.scrollTo(0,0)};
 }
 $$('#study .chapter img').forEach(enableZoom);
 function measure(width){
  $$('.choices button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.width===width)));
  $('#proof').innerHTML=shot('measure'+width);enableZoom($('#proof img'));
  $('#amount').textContent=width==='6'?tr('12 แผ่น','12 sheets'):tr('18 แผ่น','18 sheets');
 }
 $$('.choices button').forEach(b=>b.onclick=()=>measure(b.dataset.width));
 measure('6');
}

function fullComparison(){
 return '<div class="whole"><div class="whole-tools"><strong>'+tr('เปรียบเทียบเว็บเต็มหน้า','Full website comparison')+'</strong><label><input type="checkbox" checked> '+tr('เลื่อนพร้อมกัน','Sync scrolling')+'</label><button type="button" class="reset-full">'+tr('กลับด้านบน','Top')+' ↑</button></div><div class="whole-grid">'+['original-site.html','full-new.jpg'].map((file,i)=>{const label=i?tr('เว็บใหม่','Redesign'):tr('เว็บเดิม','Original');return '<div><div class="whole-label">'+label+'<a href="assets/besser/'+file+'" target="_blank" rel="noopener">'+tr('ขยาย','Open')+' ↗</a></div><div class="whole-scroll" tabindex="0" aria-label="'+label+'">'+(i?'<img width="1440" height="13969" src="assets/besser/full-new.jpg" alt="'+label+'">':Array.from({length:8},(_,n)=>'<img width="1440" height="'+(n===7?5390:8000)+'" src="assets/besser/old-page-'+(n*8000)+'.jpg" alt="'+label+' '+(n+1)+'/8">').join(''))+'</div></div>'}).join('')+'</div></div>'
}
function wireComparison(root){
 const panes=[...root.querySelectorAll('.whole-scroll')],sync=root.querySelector('input');
 const track=document.createElement('div');
 track.className='dual-track';
 const grid=root.querySelector('.whole-grid');
 grid.before(track);track.append(grid);
 track.classList.add('linked');
 root.querySelector('.reset-full').onclick=()=>{track.scrollTop=0;panes.forEach(p=>p.scrollTop=0)};
 sync.onchange=()=>{
 const pos=sync.checked?Math.max(...panes.map(p=>p.scrollTop)):track.scrollTop;
 track.classList.toggle('linked',sync.checked);
 if(sync.checked)track.scrollTop=pos;else panes.forEach(p=>p.scrollTop=pos);
 };
}
