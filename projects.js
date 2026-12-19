// Each entry links to the original Behance pages in assets/.
// Preview coordinates are [reference width, x, y, crop width]. Full artwork stays intact.
const groups = [
  ['ทั้งหมด','All'], ['UI/UX','UI/UX'], ['กราฟิก','Graphic design'],
  ['ภาพประกอบ','Illustration'], ['สิ่งพิมพ์','Print'], ['รีทัช','Retouching']
];
const works = [
  { name:'BESSER Roof',type:'Web Design & Development',categories:[1,2],pages:['besser'],crop:[] },
  {
    name:'ZmyHome', type:'Website UI/UX & Social Media', categories:[1,2], pages:[7,10],
    crop:[1400,100,181,1200], frame:'laptop',
    th:'ออกแบบ UX/UI หน้าแรกเว็บไซต์อสังหาฯ โดยวางระบบค้นหาให้ใช้ได้ทั้งคนที่รู้ชื่อโครงการและคนที่รู้แค่งบประมาณ พร้อมออกแบบโฆษณา Facebook ให้ใช้ภาษาภาพเดียวกับเว็บไซต์',
    en:'Designed the UX/UI of a property website’s homepage, structuring search for visitors who know a project name and those who only know their budget, plus Facebook ads in the same visual language.'
  },
  {
    name:'Seven Sins', type:'Board Game & Character Design', categories:[3,4], pages:[3], crop:[1400,522,491,873],
    th:'โปรเจกต์จบการศึกษาที่ทำเองทุกขั้นตอน ตั้งแต่ตีความบาปทั้งเจ็ดเป็นตัวละครคณะละครสัตว์ ออกแบบตัวละคร การ์ด กระดาน จนถึงกล่องเกม ให้ทุกชิ้นเป็นระบบภาพชุดเดียวกัน',
    en:'A graduation project handled end to end: interpreting the seven deadly sins as circus characters, then designing the characters, cards, board and box as one visual system.'
  },
  {
    name:'EUROX', type:'Packaging Design', categories:[4], pages:[16], crop:[1400,500,270,430],
    th:'ออกแบบระบบบรรจุภัณฑ์ให้เครื่องมือช่างทั้งไลน์ โจทย์คือทำให้สินค้าหลายประเภทดูเป็นแบรนด์เดียวกัน แต่ลูกค้ายังแยกรุ่นได้ทันทีจากหน้ากล่อง',
    en:'Designed a packaging system for a full power-tool range. The brief: make different products read as one brand while each model stays easy to tell apart on the shelf.'
  },
  {
    name:'Oh Baby', type:'LINE Stickers', categories:[3], pages:[5], crop:[1400,470,76,869],
    th:'สร้างคาแรกเตอร์และวาดสติกเกอร์ LINE สองชุดเองทั้งหมด ตั้งแต่ออกแบบตัวละคร สีหน้า ท่าทาง จนถึงจัดชุดพร้อมขายบน LINE Store',
    en:'Created the characters and drew two LINE sticker sets from scratch, from character design, expressions and poses to store-ready sets.'
  },
  {
    name:'Gallery Art', type:'Digital Painting', categories:[3], pages:[4], crop:[1400,89,376,354],
    th:'งานส่วนตัวที่ใช้ฝึกการใช้สีและฝีแปรงดิจิทัล ผ่านการศึกษาภาพบุคคลจากผลงานศิลปะต้นฉบับสามภาพ',
    en:'A personal project to sharpen digital colour and brushwork through three portrait studies of original artworks.'
  },
  {
    name:'EUROX Campaigns', type:'Web Banners & Social Media', categories:[2], pages:[6,8,9], crop:[1400,80,235,1272,820],
    th:'ออกแบบแบนเนอร์เว็บไซต์และโฆษณา Facebook ต่อเนื่องหลายแคมเปญ โดยแยกงานสาธิตการใช้งานกับงานโปรโมชันราคาให้ชัด เพื่อให้แต่ละชิ้นตอบเป้าหมายการตลาดของตัวเอง',
    en:'Designed website banners and Facebook ads across many campaigns, keeping product-demo creative separate from price promotions so each piece serves its own marketing goal.'
  },
  {
    name:'DoHome', type:'Retail Campaigns', categories:[2,4], pages:[15,14], crop:[1400,567,425,410],
    th:'ออกแบบภาพหลักของแคมเปญส่งเสริมการขาย แล้วต่อยอดเป็นแบนเนอร์ ป้ายแนวตั้ง และกล่องรับคูปอง โดยรักษาภาพจำของแคมเปญให้เหมือนกันทุกสื่อ',
    en:'Designed the key visual for retail promotions and adapted it into banners, vertical posters and coupon boxes, keeping each campaign recognisable across every format.'
  },
  {
    name:'PITA & EUROX', type:'Brochure Design', categories:[4], pages:[12,11], crop:[1200,300,140,880,680],
    th:'จัดหน้าโบรชัวร์และแคตตาล็อกเครื่องมือช่าง วางภาพสินค้าคู่ตารางสเปกและรหัสรุ่นให้อ่านเทียบได้ง่าย ทั้งแบบหน้าคู่และแผ่นแนะนำสินค้าใหม่',
    en:'Laid out tool brochures and catalogues, pairing product photography with spec tables and model numbers so readers can compare easily, from spreads to new-product sheets.'
  },
  {
    name:'Portrait Retouching', type:'Photo Retouching', categories:[5], pages:[17,18], crop:[1400,832,362,451],
    th:'รีทัชภาพโฆษณาชุดชั้นใน Wacoal และภาพบุคคลในสตูดิโอ โดยเน้นให้ผิว ดวงตา และมือดูเป็นธรรมชาติ',
    en:'Retouched a Wacoal lingerie advertisement and a studio portrait, keeping skin, eyes and hands natural.'
  },
  {
    name:'Chewa Home', type:'Social Media Design', categories:[2], pages:[19], crop:[1200,32,238,403],
    th:'ออกแบบชุดโฆษณา Facebook ให้โครงการบ้าน วางภาพบ้านคู่ข้อเสนอสินเชื่อและโปรโมชัน และใช้สีกับขนาดตัวอักษรแยกจุดขายของแต่ละโครงการ',
    en:'Designed Facebook ads for housing developments, pairing house photography with financing offers and using colour and type size to separate each project’s key points.'
  },
  {
    name:'Happy Farm', type:'Infographic Design', categories:[2], pages:[13], crop:[1200,74,236,492],
    th:'ออกแบบอินโฟกราฟิกที่ย่อยข้อมูลชนิดหญ้า ใบมีด และสเปกปั๊มน้ำ ให้ลูกค้าเทียบและเลือกได้ในภาพเดียว',
    en:'Designed infographics that condense grass types, blades and pump specifications into a single comparison customers can choose from.'
  },
  {
    name:'VRPRO', type:'Social Media Design', categories:[2], pages:[20], crop:[1200,403,186,777,390],
    th:'งานฟรีแลนซ์ออกแบบโฆษณาให้แบรนด์มุ้งลวดและฟิล์มกรองแสง เล่าการใช้งานจริงผ่านภาพบ้าน ครอบครัว และสัตว์เลี้ยง',
    en:'Freelance ad design for a window-screen and film brand, showing real-life use through homes, families and pets.'
  },
  {
    name:'Skincare', type:'Beauty Advertising', categories:[2], pages:[21], crop:[1200,62,205,1040,512],
    th:'ออกแบบโฆษณาผลิตภัณฑ์ดูแลผิว จัดภาพนางแบบคู่ผลิตภัณฑ์ และย่อข้อมูลส่วนผสมให้อ่านได้เร็วบนหน้าฟีด',
    en:'Designed skincare ads that pair model and product photography with ingredient highlights short enough to read in the feed.'
  }
];
const cover = { name:'Portfolio', type:'Cover Illustration', pages:[1],
  th:'ภาพคลื่นจากปกพอร์ตโฟลิโอต้นฉบับบน Behance', en:'The wave illustration from my original Behance portfolio cover.' };
