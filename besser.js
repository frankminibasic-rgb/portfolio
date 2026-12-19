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
function roofLead(){return tr('รับผิดชอบเว็บไซต์ทั้งโปรเจกต์ ตั้งแต่ตรวจพบปัญหา SEO ของเว็บเดิม วางโครงสร้างเนื้อหา ออกแบบ UX/UI ไปจนถึงพัฒนาเว็บไซต์ และเครื่องคำนวณที่เสนอไอเดียเอง','Owned the website end to end: found the SEO problem on the old site, then planned the content, designed the UX/UI and built the site, including an estimator I proposed myself.')}
function spotlight(){
 return '<span class="spotlight"><span class="spot-text"><small>'+tr('เว็บไซต์ · APVC BESSER','Website · APVC BESSER')+'</small><strong>BESSER Roof</strong><span>'+tr('ออกแบบและพัฒนาเว็บไซต์ใหม่ทั้งหมดหลังพบปัญหา SEO ของเว็บเดิม พร้อมเครื่องคำนวณจำนวนแผ่นหลังคาที่ช่วยให้ลูกค้าเลือกสินค้าและประเมินงานได้เอง','A complete website redesign after an SEO audit, with a three-model comparison and a roof sheet estimator that lets customers size their own projects.')+'</span><b>'+tr('ดูกรณีศึกษา','Read case study')+icon('arrow')+'</b></span>'+pairDevices()+'</span>';
}
function roofSection(index,visual){
 const [a,b,c,d]=roofCopy[index];
 return '<section class="roof-part"><h3>'+tr(a,b)+'</h3><p>'+tr(c,d)+'</p>'+visual+'</section>';
}
function mountRoof(){
 const intro='<div class="case-links">'+previewLink()+'<a class="paper-link" href="BESSER-Roof.pdf" target="_blank" rel="noopener">'+tr('เปิดกรณีศึกษา PDF','Case study PDF (Thai)')+icon('external')+'</a></div>';
 const toggle='<div class="measure"><div class="choices" role="group" aria-label="ความกว้าง / Width">'+[6,9].map(n=>'<button data-width="'+n+'" aria-pressed="'+(n===6)+'">'+tr('กว้าง '+n+' ม.',n+' m wide')+'</button>').join('')+'<strong id="amount" aria-live="polite"></strong></div><div id="proof"></div><small>'+tr('ภาพจากเว็บจริง เมื่อเลือก BML ทรงจั่ว ความยาวตามลาด 3 ม. ตัวเลขเป็นค่าประเมินในตัวอย่างนี้','Screen examples from the live estimator for BML, gable roof, 3 m slope length. Figures are illustrative estimates.')+'</small>'+previewLink('#estimator',tr('ลองเครื่องคำนวณบนเว็บไซต์','Try the live estimator'))+'</div>';
 const redesignText=[
'เริ่มจากตรวจ SEO ของเว็บไซต์เดิมบน Google Sites และพบว่าถูกปิดการจัดทำดัชนี หน้าเว็บจึงไม่ขึ้นบน Google หลังแก้ปัญหานี้แล้ว จึงเสนอและลงมือออกแบบพัฒนาเว็บไซต์ใหม่ทั้งหมด',
'โปรเจกต์นี้รวมหลายทักษะไว้ในงานเดียว ทั้งการวางโครงสร้างข้อมูล การออกแบบ UX/UI การออกแบบสำหรับมือถือ และการพัฒนาเว็บไซต์'
];
const compareVisual='<div class="compare-grid"><figure><figcaption>ก่อนปรับ · Google Sites</figcaption><img src="assets/besser/old-compare.jpg" alt="หน้าเว็บไซต์เดิมบน Google Sites"><a href="https://sites.google.com/view/apvcroof/" target="_blank" rel="noopener">เปิดเว็บเดิม ↗</a></figure><figure><figcaption>หลังปรับ · เว็บไซต์ใหม่</figcaption><img src="assets/besser/new-compare.jpg" alt="หน้าแรกเว็บไซต์ BESSER Roof ที่ออกแบบใหม่"><a href="'+besser+'" target="_blank" rel="noopener">เปิดเว็บใหม่ ↗</a></figure></div>';
window.redesignText=redesignText;window.compareVisual=compareVisual;
const comparison='<section class="roof-part"><h3>'+tr('จากปัญหา SEO สู่เว็บไซต์ใหม่','From an SEO issue to a complete redesign')+'</h3><p>'+tr(redesignText[0],'I started with an SEO check of the old Google Sites website and found it was blocked from indexing, so it never appeared on Google. After fixing that, I proposed and built a completely new site.')+'</p><p>'+tr(redesignText[1],'The project brings several skills together: information architecture, UX/UI design, mobile layout and front-end development.')+'</p>'+compareVisual+'<p class="scan-note">'+tr('ผลการตรวจและการแก้ไข SEO อ้างอิงจากการดำเนินงานในโปรเจกต์นี้ ยังไม่ได้แนบรายงานการจัดทำดัชนีหรืออันดับการค้นหาหลังปรับปรุง','SEO findings and fixes are as carried out in this project. Post-launch indexing and ranking reports are not attached.')+'</p></section>';

 $('#study').innerHTML=intro+comparison+roofSection(0,'<p>'+tr('หน้าแรกบนคอมพิวเตอร์และมือถือ','Desktop and mobile homepage.')+'</p>'+pairDevices())+roofSection(1,'<div class="layer-diagram">'+shot('layers')+'</div>')+roofSection(2,shot('models'))+roofSection(3,toggle)+roofSection(4,'<div class="mobiles">'+shot('mobile')+shot('mobile-calc')+'</div>');
 function measure(width){
  $$('.choices button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.width===width)));
  $('#proof').innerHTML=shot('measure'+width);
  $('#amount').textContent=width==='6'?tr('12 แผ่น','12 sheets'):tr('18 แผ่น','18 sheets');
 }
 $$('.choices button').forEach(b=>b.onclick=()=>measure(b.dataset.width));
 measure('6');
}
