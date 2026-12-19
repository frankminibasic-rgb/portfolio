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
// Six single ads cropped from the EUROX Campaigns sheet (assets/9.webp).
const euroxAds = [
  { file:'01-cny-2021.png', w:378, h:377,
    titleTh:'โพสต์อวยพรตรุษจีน 2021', titleEn:'Chinese New Year 2021 greeting',
    descTh:'โพสต์อวยพรปีใหม่จีนของ EUROX พื้นหลังแดง–ทอง ข้อความ “ซินเจียยู่อี่ ซินนี้ฮวดไช้” จัดวางสินค้าหลักของแบรนด์ทั้งสว่านกระแทก เลื่อยโซ่ เครื่องเจียร ปั๊มลม และเลเซอร์วัดระดับไว้ในภาพเดียว ให้บรรยากาศเทศกาลโดยยังเห็นสินค้าครบ',
    descEn:'EUROX’s 2021 Chinese New Year post in red and gold, with the Teochew New Year wish and the brand’s core tools — impact drill, chainsaw, grinder, air compressor and laser level — arranged in one festive composition.',
    altTh:'โพสต์อวยพรตรุษจีน EUROX ปี 2021 พื้นหลังแดงทองพร้อมสินค้าเครื่องมือช่าง',
    altEn:'EUROX Chinese New Year 2021 post with red and gold background and power tools' },
  { file:'02-dealer-thankyou.png', w:376, h:210, wide:true,
    titleTh:'โพสต์ขอบคุณตัวแทนจำหน่าย', titleEn:'Dealer thank-you post',
    descTh:'โพสต์ร่วมกับร้าน CHUMPHOL ขอบคุณลูกค้าที่เลือกซื้อสินค้า EUROX จากทางร้าน ใช้ภาพสินค้าวางบนพื้นคอนกรีตสื่อหน้างานจริง พร้อมเบอร์โทรและช่องทางติดต่อของร้าน',
    descEn:'A co-branded post with dealer CHUMPHOL thanking customers who bought EUROX tools from the store. Tools sit on a concrete floor to suggest a real job site, with the store’s phone and social contacts.',
    altTh:'โพสต์ขอบคุณลูกค้าของร้าน CHUMPHOL พร้อมสินค้า EUROX และช่องทางติดต่อ',
    altEn:'CHUMPHOL dealer thank-you post with EUROX tools and contact details' },
  { file:'03-drill-bit-set.png', w:371, h:371,
    titleTh:'โปรซื้อ 2 แถม 1 ชุดดอกเจาะ', titleEn:'Buy 2 get 1 — drill bit sets',
    descTh:'โปรตรุษจีน “ซื้อ 2 แถม 1” ชุดดอกเจาะ 18 ดอก แกน 1/4 นิ้ว ราคาปกติ 4,380 บาท พิเศษ 1,190 บาท วางกล่องเหล็กสามใบเหลื่อมกันเพื่อให้เห็นชุดที่แถม',
    descEn:'CNY “buy 2, get 1 free” on 18-piece 1/4-inch drill bit sets, from ฿4,380 to ฿1,190. Three metal cases are staggered so the free set is visible.',
    altTh:'ชุดดอกเจาะ 18 ดอก สามกล่อง พร้อมป้ายซื้อ 2 แถม 1 ราคา 1,190 บาท',
    altEn:'Three 18-piece drill bit sets with a buy 2 get 1 free offer at ฿1,190' },
  { file:'04-fiber-cutter.png', w:371, h:371,
    titleTh:'แท่นตัดไฟเบอร์ 14 นิ้ว + ใบตัดแถม', titleEn:'14-inch fiber cutter + free discs',
    descTh:'แท่นตัดไฟเบอร์ 14 นิ้ว EUROX II ราคาปกติ 3,990 บาท พิเศษ 2,990 บาท แถมใบตัดไฟเบอร์ EUROX PRO 14 นิ้ว 3 ใบ วางใบตัดเป็นแถวใต้ป้าย “แถมฟรี”',
    descEn:'14-inch EUROX II fiber cutter from ฿3,990 to ฿2,990 with three 14-inch EUROX PRO cutting discs free, shown in a row under the “free” label.',
    altTh:'แท่นตัดไฟเบอร์ 14 นิ้ว EUROX II พร้อมใบตัดแถม 3 ใบ ราคา 2,990 บาท',
    altEn:'14-inch EUROX II fiber cutter with three free cutting discs at ฿2,990' },
  { file:'05-air-compressor.png', w:371, h:371,
    titleTh:'ปั๊มลมสายพาน 3 HP + ชุดบล็อกลม', titleEn:'3 HP air compressor + air tool kit',
    descTh:'ปั๊มลมสายพาน 3 HP พร้อมชุดบล็อกลม 1/2 นิ้ว ราคาปกติ 16,620 บาท พิเศษ 7,990 บาท วางปั๊มลมคู่กับกล่องชุดเครื่องมือและเครื่องหมายบวกเพื่อสื่อว่าเป็นชุดรวม',
    descEn:'3 HP belt-drive air compressor with a 1/2-inch air tool kit, from ฿16,620 to ฿7,990. The plus sign and open case make the bundle obvious.',
    altTh:'ปั๊มลมสายพาน 3 HP พร้อมชุดบล็อกลม 1/2 นิ้ว ราคา 7,990 บาท',
    altEn:'3 HP belt-drive air compressor with a 1/2-inch air tool kit at ฿7,990' },
  { file:'06-laser-level.png', w:371, h:371,
    titleTh:'เลเซอร์วัดระดับ EL-510 II ซื้อ 1 แถม 2', titleEn:'EL-510 II laser level — buy 1 get 2',
    descTh:'เลเซอร์วัดระดับ EL-510 II ราคาปกติ 4,490 บาท พิเศษ 3,590 บาท ซื้อ 1 แถม 2 คือขาตั้งกล้องและตัวรับสัญญาณเลเซอร์ ใช้เส้นเชื่อมพร้อมหมายเลขบอกของแถมแต่ละชิ้น',
    descEn:'EL-510 II laser level from ฿4,490 to ฿3,590, buy one get two free: a tripod and a laser receiver, linked with numbered callouts.',
    altTh:'เลเซอร์วัดระดับ EL-510 II พร้อมขาตั้งกล้องและตัวรับสัญญาณแถม ราคา 3,590 บาท',
    altEn:'EL-510 II laser level with a free tripod and receiver at ฿3,590' }
];
