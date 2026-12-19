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
function roofLead(){return tr('ผมออกแบบและพัฒนาเว็บใหม่ให้ลูกค้าเทียบหลังคา 3 รุ่น พร้อมริเริ่มเครื่องคำนวณจำนวนแผ่นจากขนาดหน้างาน','I rebuilt the website so customers could compare three profiles, estimate sheet quantities and share specifications with sales for a quote.')}
function spotlight(){
 return '<span class="spotlight"><span class="spot-text"><small>'+tr('เว็บไซต์ · APVC BESSER','Website · APVC BESSER')+'</small><strong>BESSER Roof</strong><span>'+tr('ออกแบบและพัฒนาเว็บไซต์ BESSER Roof พร้อมเครื่องคำนวณจำนวนแผ่นหลังคาที่ช่วยให้ลูกค้าเลือกสินค้าและประเมินงานได้เอง','A complete website redesign after an SEO audit, with a three-model comparison and a roof sheet estimator that lets customers size their own projects.')+'</span><b>'+tr('ดูกรณีศึกษา','Read case study')+icon('arrow')+'</b></span>'+pairDevices()+'</span>';
}
function roofSection(index,visual){
 const [a,b,c,d]=roofCopy[index];
 return '<section class="roof-part"><h3>'+tr(a,b)+'</h3><p>'+tr(c,d)+'</p>'+visual+'</section>';
}
function mountRoof(){
 const intro='<div class="case-links">'+previewLink()+'<a class="paper-link" href="BESSER-Roof.pdf" target="_blank" rel="noopener">'+tr('เปิดกรณีศึกษา PDF','Case study PDF (Thai)')+icon('external')+'</a></div>';
 const toggle='<div class="measure"><h4>'+tr('ลองเปลี่ยนความกว้างของหลังคา','Try a different roof width')+'</h4><div class="choices" role="group" aria-label="ความกว้าง / Width">'+[6,9].map(n=>'<button data-width="'+n+'" aria-pressed="'+(n===6)+'">'+tr('กว้าง '+n+' ม.',n+' m wide')+'</button>').join('')+'<strong id="amount" aria-live="polite"></strong></div><div id="proof"></div><small>'+tr('ตัวอย่างจากเว็บจริง · รุ่น BML ทรงจั่ว ความยาวตามลาด 3 ม.','Screen examples from the live estimator for BML, gable roof, 3 m slope length. Figures are illustrative estimates.')+'</small>'+previewLink('#estimator',tr('ลองเครื่องคำนวณบนเว็บไซต์','Try the live estimator'))+'</div>';
const part=(n,title,copy,visual)=>'<section class="roof-part chapter"><div class="chapter-copy"><span class="index-no">'+n+'</span><div><h3>'+title+'</h3><p>'+copy+'</p></div></div>'+visual+'</section>';
 const opening='<section class="re-open"><h3>'+tr('ออกแบบเว็บไซต์ให้เลือกหลังคาได้ง่ายขึ้น','Making roof selection easier')+'</h3>'+intro+'</section>';
 $('#study').innerHTML=opening+
 '<section class="roof-part origin"><h3>'+tr('จุดเริ่มต้น: เว็บเดิมไม่ขึ้นบน Google','Where it started: the old site was invisible on Google')+'</h3><p>'+tr('เว็บไซต์เดิมไม่ขึ้นในหน้าค้นหา Google และไม่ติด SEO โดยที่ไม่มีใครรู้ ผมจึงออกแบบและพัฒนาเว็บไซต์ใหม่ทั้งหมดเป็น BESSER Roof','The old website was not appearing in Google search and had no SEO, and nobody had noticed, so I redesigned and rebuilt it from scratch as BESSER Roof.')+'</p></section>'+
 '<div class="design-stage"><div><strong>'+tr('แนวคิดการออกแบบ','Design approach')+'</strong><p>'+tr('ผมเริ่มจากสองคำถามของลูกค้า “เลือกรุ่นไหนดี” และ “ต้องใช้กี่แผ่น” จึงจัดสเปกทั้ง 3 รุ่นให้เทียบกันได้ แล้ววางปุ่มคำนวณไว้ใต้รุ่นที่เลือก','I designed around two questions. Which profile fits the job? How many sheets will it take? Each profile links directly to its own estimate.')+'</p></div><img src="assets/besser-studio.jpg" alt="BESSER Roof"></div>'+
 part('01',tr('เลือกหลังคาให้เหมาะกับหน้างาน','Choosing a roof profile'),tr('ผมจัดสเปกของ BMH, BML และ BM760 ให้เรียงตรงกัน แล้วเน้นหน้ากว้างหลังซ้อนทับด้วยแถบสี เพราะเป็นค่าที่ใช้คำนวณจำนวนแผ่น','I aligned the specifications for BMH, BML and BM760 and highlighted the effective width used to calculate sheet quantities.'),shot('models'))+
 part('02',tr('เครื่องคำนวณที่ผมริเริ่มเอง','The estimator I proposed and built'),tr('ผมเสนอและพัฒนาเครื่องมือนี้ขึ้นใหม่ พร้อมออกแบบภาพบอกแนววัดให้ลูกค้ากรอกขนาดเอง ตัวอย่างหลังคาทรงจั่วกว้าง 6 เมตร ใช้รุ่น BML ฝั่งละ 6 แผ่น รวม 12 แผ่น เมื่อเพิ่มความกว้างเป็น 9 เมตร ผลจะเปลี่ยนเป็น 18 แผ่น','I proposed, designed and built this tool. Switch from 6 to 9 meters below to compare the estimated sheet counts.'),toggle)+
 part('03',tr('อธิบายวัสดุ 5 ชั้นด้วยภาพ','Explaining five layers in one illustration'),tr('ผมใช้ภาพแยกชั้นวัสดุและใส่หมายเลขคู่กับคำอธิบาย เพื่อให้เห็นว่าฉนวนอยู่ตรงไหนและแต่ละชั้นทำหน้าที่อะไร','I paired a numbered diagram with short explanations to show the insulation and the role of each layer.'),'<div class="layer-diagram">'+'<img src="assets/besser/layers-full.jpg" alt="'+tr('โครงสร้างแผ่น APVC พร้อมคำอธิบายชั้นที่ 1 ถึง 5','APVC diagram and descriptions for layers 1 to 5')+'">'+'</div>')+
 part('04',tr('ติดต่อทีมขายได้ระหว่างดูสเปก','Contacting sales on mobile'),tr('หลังคำนวณ ลูกค้าคัดลอกสเปกไปส่งทาง LINE เพื่อขอราคาได้ ผมวางปุ่มโทรและ LINE ไว้ด้านล่างจอ จึงติดต่อทีมขายได้โดยไม่ต้องเลื่อนกลับไปหาเบอร์โทร','I kept call and LINE actions at the bottom of the mobile screen so customers could ask questions while reviewing specifications.'),'<div class="mobiles">'+shot('mobile')+shot('mobile-calc')+'</div>');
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

