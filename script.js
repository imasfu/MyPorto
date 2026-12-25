const LANGS={en:'English',id:'Indonesia',zh:'中文',hi:'हिन्दी',es:'Español',ar:'العربية',fr:'Français',pt:'Português',ru:'Русский',bn:'বাংলা'};
const T={
en:{hi:"Hi, I'm",about:"About",projects:"Projects",skills:"Skills",contact:"Contact",cta1:"See my work",cta2:"Say hi",preview:"Preview",open:"Open site",csub:"Got a project in mind or just want to chat? My inbox is open.",email:"Send an email",foot:"Powered by IMFOO OFFICIAL"},
id:{hi:"Hai, saya",about:"Tentang",projects:"Proyek",skills:"Keahlian",contact:"Kontak",cta1:"Lihat karya",cta2:"Sapa saya",preview:"Pratinjau",open:"Buka situs",csub:"Punya proyek atau sekadar ingin ngobrol? Inbox saya selalu terbuka.",email:"Kirim email",foot:"Powered by IMFOO OFFICIAL"},
zh:{hi:"你好，我是",about:"关于",projects:"项目",skills:"技能",contact:"联系",cta1:"看看作品",cta2:"打个招呼",preview:"预览",open:"打开网站",csub:"有项目想法，或者只想聊聊？欢迎随时来信。",email:"发送邮件",foot:"Powered by IMFOO OFFICIAL"},
hi:{hi:"नमस्ते, मैं हूँ",about:"परिचय",projects:"प्रोजेक्ट",skills:"कौशल",contact:"संपर्क",cta1:"मेरा काम देखें",cta2:"हेलो कहें",preview:"पूर्वावलोकन",open:"साइट खोलें",csub:"कोई प्रोजेक्ट है या बस बात करनी है? मेरा इनबॉक्स खुला है।",email:"ईमेल भेजें",foot:"Tangerang में ♥ से बनाया"},
es:{hi:"Hola, soy",about:"Sobre mí",projects:"Proyectos",skills:"Habilidades",contact:"Contacto",cta1:"Ver mi trabajo",cta2:"Saluda",preview:"Vista previa",open:"Abrir sitio",csub:"¿Tienes un proyecto o solo quieres charlar? Mi bandeja está abierta.",email:"Enviar correo",foot:"Powered by IMFOO OFFICIAL"},
ar:{hi:"مرحباً، أنا",about:"نبذة",projects:"المشاريع",skills:"المهارات",contact:"تواصل",cta1:"شاهد أعمالي",cta2:"ألقِ التحية",preview:"معاينة",open:"افتح الموقع",csub:"لديك مشروع أو تريد الدردشة فقط؟ بريدي مفتوح لك.",email:"أرسل بريداً",foot:"Powered by IMFOO OFFICIAL"},
fr:{hi:"Salut, je suis",about:"À propos",projects:"Projets",skills:"Compétences",contact:"Contact",cta1:"Voir mes projets",cta2:"Dis bonjour",preview:"Aperçu",open:"Ouvrir le site",csub:"Un projet en tête ou juste envie de discuter ? Ma boîte mail est ouverte.",email:"Envoyer un e-mail",foot:"Powered by IMFOO OFFICIAL"},
pt:{hi:"Oi, eu sou",about:"Sobre",projects:"Projetos",skills:"Habilidades",contact:"Contato",cta1:"Ver meus trabalhos",cta2:"Diga oi",preview:"Pré-visualizar",open:"Abrir site",csub:"Tem um projeto ou só quer bater papo? Minha caixa de entrada está aberta.",email:"Enviar e-mail",foot:"Powered by IMFOO OFFICIAL"},
ru:{hi:"Привет, я",about:"Обо мне",projects:"Проекты",skills:"Навыки",contact:"Контакты",cta1:"Мои работы",cta2:"Написать",preview:"Превью",open:"Открыть сайт",csub:"Есть проект или просто хочется поболтать? Мой почтовый ящик открыт.",email:"Написать письмо",foot:"Powered by IMFOO OFFICIAL"},
bn:{hi:"হ্যালো, আমি",about:"পরিচিতি",projects:"প্রজেক্ট",skills:"দক্ষতা",contact:"যোগাযোগ",cta1:"আমার কাজ দেখুন",cta2:"হ্যালো বলুন",preview:"প্রিভিউ",open:"সাইট খুলুন",csub:"কোনো প্রজেক্ট আছে বা শুধু গল্প করতে চান? আমার ইনবক্স খোলা।",email:"ইমেইল পাঠান",foot:"Tangerang-এ ♥ দিয়ে তৈরি"}};
const X={
en:{products:"Products",buy:"Buy now",dl:"Download PDF",view:"View product"},
id:{products:"Produk",buy:"Beli sekarang",dl:"Unduh PDF",view:"Lihat produk"},
zh:{products:"产品",buy:"立即购买",dl:"下载 PDF",view:"查看产品"},
hi:{products:"उत्पाद",buy:"अभी खरीदें",dl:"PDF डाउनलोड करें",view:"उत्पाद देखें"},
es:{products:"Productos",buy:"Comprar ahora",dl:"Descargar PDF",view:"Ver producto"},
ar:{products:"المنتجات",buy:"اشترِ الآن",dl:"تنزيل PDF",view:"عرض المنتج"},
fr:{products:"Produits",buy:"Acheter",dl:"Télécharger le PDF",view:"Voir le produit"},
pt:{products:"Produtos",buy:"Comprar agora",dl:"Baixar PDF",view:"Ver produto"},
ru:{products:"Продукты",buy:"Купить",dl:"Скачать PDF",view:"Смотреть"},
bn:{products:"পণ্য",buy:"এখনই কিনুন",dl:"PDF ডাউনলোড",view:"পণ্য দেখুন"}};
for(const k in X)Object.assign(T[k],X[k]);
const Y={en:{pwyw:"Pay what you wish",min:"Minimum",sug:"Suggested"},id:{pwyw:"Bayar sesukamu",min:"Minimal",sug:"Saran"},zh:{pwyw:"自愿付费",min:"最低",sug:"建议"},hi:{pwyw:"अपनी इच्छा से भुगतान करें",min:"न्यूनतम",sug:"सुझाव"},es:{pwyw:"Paga lo que quieras",min:"Mínimo",sug:"Sugerido"},ar:{pwyw:"ادفع ما تشاء",min:"الحد الأدنى",sug:"المقترح"},fr:{pwyw:"Payez ce que vous voulez",min:"Minimum",sug:"Suggéré"},pt:{pwyw:"Pague quanto quiser",min:"Mínimo",sug:"Sugerido"},ru:{pwyw:"Платите сколько хотите",min:"Минимум",sug:"Рекомендуем"},bn:{pwyw:"যত খুশি দিন",min:"সর্বনিম্ন",sug:"প্রস্তাবিত"}};
for(const k in Y)Object.assign(T[k],Y[k]);
Object.assign(T.en,{"abouts": "What I can help with", "s1": "years in e-commerce and customer service", "s2": "th semester Information Systems Pamulang University", "s3": "projects in this portfolio", "a1h": "Websites and web apps", "a1p": "Portfolios, link pages and simple apps that work well on phones.", "a2h": "Marketplace admin", "a2p": "Products, stock and orders on Shopee, Tokopedia and TikTok Shop.", "a3h": "Customer service", "a3p": "Friendly, clear and careful replies to buyers.", "psub": "College, internship and personal projects. Some are live to try.", "prsub": "My digital product and my store.", "o1h": "1. Choose", "o1p": "Read about the product you want.", "o2h": "2. Open the link", "o2p": "The product button takes you to Lynk.id or Shopee.", "o3h": "3. Pay there", "o3p": "Payment is handled by that platform.", "k1h": "Web development", "k1p": "HTML, CSS, JavaScript, PHP, MySQL, WordPress and Elementor.", "k2h": "System analysis", "k2p": "Understanding workflows and user needs before building.", "k3h": "Online store operations", "k3p": "Marketplace admin and customer service for fashion brands.", "c1h": "Build a website", "c1p": "Tell me what you need, examples you like and your timeline.", "c2h": "Collaboration", "c2p": "Got an app or online store idea? Let's talk.", "c3h": "Job opportunities", "c3p": "Happy to talk about web, admin or customer service roles."});
Object.assign(T.id,{"abouts": "Yang bisa saya bantu", "s1": "tahun di e-commerce dan customer service", "s2": "semester Sistem Informasi Universitas Pamulang", "s3": "proyek di portofolio", "a1h": "Website dan web app", "a1p": "Portofolio, link aggregator, dan aplikasi sederhana yang nyaman dipakai di HP.", "a2h": "Admin marketplace", "a2p": "Kelola produk, stok, dan pesanan di Shopee, Tokopedia, dan TikTok Shop.", "a3h": "Customer service", "a3p": "Membalas pembeli dengan ramah, jelas, dan teliti.", "psub": "Proyek kuliah, magang, dan proyek mandiri. Sebagian bisa langsung dicoba.", "prsub": "Produk digital dan toko saya.", "o1h": "1. Pilih", "o1p": "Lihat deskripsi produk yang kamu mau.", "o2h": "2. Buka link", "o2p": "Tombol produk membawamu ke Lynk.id atau Shopee.", "o3h": "3. Bayar di sana", "o3p": "Pembayaran diproses oleh platform tersebut.", "k1h": "Pengembangan web", "k1p": "HTML, CSS, JavaScript, PHP, MySQL, WordPress, dan Elementor.", "k2h": "Analisis sistem", "k2p": "Memahami alur kerja dan kebutuhan pengguna sebelum membangun.", "k3h": "Operasional toko online", "k3p": "Admin marketplace dan layanan pelanggan untuk brand fashion.", "c1h": "Buat website", "c1p": "Ceritakan kebutuhanmu, contoh yang kamu suka, dan targetnya.", "c2h": "Kolaborasi", "c2p": "Punya ide aplikasi atau toko online? Ayo ngobrol.", "c3h": "Peluang kerja", "c3p": "Terbuka untuk ngobrol soal posisi web, admin, atau customer service."});
const DEFAULT={name:"Imas Masfuah",photo:"img/profile.jpg",
role:{en:"Information Systems student turning web developer",id:"Mahasiswa Sistem Informasi yang mau naik level jadi web developer"},
bio:{en:"I spent 7+ years in e-commerce operations and customer service for fashion brands, so I know what real sellers and real buyers need. Now I turn that experience into clean, useful web apps. Detail-obsessed and always learning.",id:"Lebih dari 7 tahun saya berkecimpung di operasional e-commerce (Shopee, Tokopedia, Tiktok) dan customer service brand fashion, jadi saya paham betul kebutuhan penjual dan pembeli. Sekarang pengalaman itu saya ubah jadi aplikasi web yang rapi dan berguna. Detail oriented dan selalu belajar hal baru."},
projects:[
{title:"Repair Analysis System",img:"img/repair-analysis.svg",emoji:"🛠️",url:"",tech:["PHP","MySQL"],desc:{en:"Built during my internship at PT. Tera Data Indonusa: a system to record and analyze device repairs.",id:"Dibuat saat magang di PT. Tera Data Indonusa: sistem untuk mencatat dan menganalisis perbaikan perangkat."}},
{title:"i-Omni",img:"img/i-omni.svg",emoji:"🛍️",url:"",tech:["PWA","JavaScript"],desc:{en:"A PWA that syncs products across Shopee, TikTok Shop, Tokopedia and your own site from one dashboard.",id:"PWA yang menyinkronkan produk di Shopee, TikTok Shop, Tokopedia, dan website sendiri dari satu dasbor."}},
{title:"YourBudget",img:"https://imfoooficial.wordpress.com/wp-content/uploads/2026/12/whatsapp-image-2026-12-23-at-05.51.49.jpeg",emoji:"🍫",url:"https://demoyourbudgetapp.vercel.app/",tech:["PWA","JavaScript"],desc:{"en": "A cozy personal finance app: track income, expenses and budgets, with a look you can change to match your mood.", "id": "Aplikasi keuangan pribadi yang nyaman: catat pemasukan, pengeluaran, dan anggaran dengan tampilan yang bisa diatur sesuai mood."}},
{title:"Implay",img:"img/implay.svg",emoji:"📅",url:"",tech:["HTML","CSS","JavaScript"],desc:{en:"A clean dashboard to plan and schedule social media content.",id:"Dasbor bersih untuk merencanakan dan menjadwalkan konten media sosial."}},
{title:"Linkfoo",img:"https://imfoooficial.wordpress.com/wp-content/uploads/2026/12/image-1.jpg",emoji:"🔗",url:"https://linkfoo.vercel.app/",tech:[],desc:{"en": "A link aggregator website for personal, portfolio or business use.", "id": "Website link aggregator untuk kebutuhan pribadi, portofolio, atau bisnis."}},
{title:"Be My Local Friend",img:"https://imfoooficial.wordpress.com/wp-content/uploads/2026/12/image-3.jpg",emoji:"💌",url:"https://bemylocalfriend.vercel.app/",tech:[],desc:{"en": "A website I built to help friends from abroad explore the Jabodetabek area.", "id": "Website yang saya buat untuk membantu teman mancanegara menjelajahi wilayah Jabodetabek."}},
{title:"IMPACK",img:"img/impack.svg",emoji:"📦",url:"",tech:["HTML","JavaScript","Laravel","MySQL"],desc:{en:"My thesis project: a package management dashboard for tracking shipments, stock, customers and reports. Backend in progress.",id:"Proyek skripsi saya: dasbor manajemen pengiriman paket untuk resi, stok, data customer, dan laporan. Backend masih dikerjakan."}}],
products:[
{title:"YourBudget",img:"https://imfoooficial.wordpress.com/wp-content/uploads/2026/12/whatsapp-image-2026-12-23-at-05.51.49.jpeg",emoji:"🍫",price:"",mode:"fixed",type:"link",url:"https://lynk.id/imfoo/lz4n224wd1vy/checkout",desc:{en:"A cozy personal finance app to track income, expenses and budgets.",id:"Aplikasi keuangan pribadi yang nyaman untuk mencatat pemasukan, pengeluaran, dan anggaran."}},
{title:"Toko Shopee",emoji:"🛒",price:"",mode:"fixed",type:"other",url:"https://s.shopee.co.id/2qUvYqMzIn",desc:{en:"Visit my store on Shopee.",id:"Kunjungi toko saya di Shopee."}}],
skills:["HTML","CSS","JavaScript","PHP","MySQL","WordPress","Elementor","System Analysis","Admin Marketplace","Customer Service","Github","Web Developer","Bahasa Indonesia (Native)","Penulisan & Proofreading"],
contact:{email:"imfoo1298@gmail.com",github:"",linkedin:"",instagram:"https://www.instagram.com/imasfoo/"}};
const $=s=>document.querySelector(s),KEY='imas-portfolio-v1';
let S,edit=false,lang=localStorage.getItem('lang')||(navigator.language||'en').slice(0,2);
if(!LANGS[lang])lang='en';
const L=o=>o&&typeof o==='object'?(o[lang]??o.en??''):(o??'');
const t=k=>(T[lang]&&T[lang][k])||T.en[k];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){alert('Storage is full. Try a smaller photo.')}};
const setL=(o,v)=>{if(typeof o.en==='undefined'&&!o[lang])o.en=v;o[lang]=v};
const fm=(n,c)=>(c||'Rp')+' '+Number(n||0).toLocaleString(lang);
function fill(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 document.querySelectorAll('[data-f]').forEach(e=>{e.textContent=L(S[e.dataset.f]);e.contentEditable=edit});
 const ini=S.name.trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('');
 $('#photo').innerHTML=S.photo?`<img src="${S.photo}" alt="${esc(S.name)}">`:`<b>${esc(ini)}</b>`;
 $('#plist').innerHTML=S.projects.map((p,i)=>`<article class="card glass" data-i="${i}">
  <div class="thumb">${p.img?`<img src="${esc(p.img)}" alt="Screenshot ${esc(p.title)}" loading="lazy">`:esc(p.emoji||'✨')}</div>
  <h3 data-p="title" contenteditable="${edit}">${esc(p.title)}</h3>
  <p data-p="desc" contenteditable="${edit}">${esc(L(p.desc))}</p>
  <div class="chips">${(p.tech||[]).map(x=>`<span>${esc(x)}</span>`).join('')}</div>
  <div class="acts">${p.url?`<button class="btn" data-a="prev">${t('preview')}</button><a class="btn ghost" href="${esc(p.url)}" target="_blank" rel="noopener">${t('open')} ↗</a>`:p.img?`<button class="btn" data-a="prev">${t('preview')}</button>`:''}</div>
  <div class="ed"><button data-a="url">🔗 Link</button><button data-a="tech">🏷 Tech</button><button data-a="emoji">😀 Icon</button><button data-a="del">🗑 Delete</button></div></article>`).join('');
 $('#prlist').innerHTML=S.products.map((p,i)=>{const lb=p.type==='pdf'?t('dl'):p.type==='other'?t('view'):t('buy');
 return `<article class="card glass" data-i="${i}" data-k="products"><div class="thumb">${p.img?`<img src="${esc(p.img)}" alt="Screenshot ${esc(p.title)}" loading="lazy">`:esc(p.emoji||'🛒')}</div>
  <h3 data-p="title" contenteditable="${edit}">${esc(p.title)}</h3>
  <p data-p="desc" contenteditable="${edit}">${esc(L(p.desc))}</p>
  ${p.mode==='pwyw'?`<div class="pwyw"><small>${t('pwyw')} · ${t('min')} ${fm(p.min,p.cur)} · ${t('sug')} ${fm(p.sug,p.cur)}</small><div class="amt"><span>${esc(p.cur||'Rp')}</span><input type="number" inputmode="numeric" min="${+p.min||0}" step="1000" value="${+p.sug||+p.min||0}" data-amt aria-label="Amount"></div><div class="quick"><button data-q="${+p.min||0}">${fm(p.min,p.cur)}</button><button data-q="${+p.sug||0}">${fm(p.sug,p.cur)}</button></div></div>`:`<div class="price" data-p="price" contenteditable="${edit}">${esc(p.price||'')}</div>`}
  <div class="acts">${p.url?(p.mode==='pwyw'?`<button class="btn" data-a="pay">${lb}</button><span class="note"></span>`:`<a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener"${p.type==='pdf'?' download':''}>${lb}</a>`):''}</div>
  <div class="ed"><button data-a="url">🔗 Link / PDF</button><button data-a="pricing">💰 Pricing</button><button data-a="type">📦 Type</button><button data-a="emoji">😀 Icon</button><button data-a="del">🗑 Delete</button></div></article>`}).join('');
 $('#slist').innerHTML=S.skills.map((s,i)=>`<span class="chip">${esc(s)}<button class="x" data-i="${i}" aria-label="Delete">✕</button></span>`).join('')+'<button class="chip ed" id="adds">+ Add</button>';
 const c=S.contact;
 $('#clinks').innerHTML=`<a class="btn" href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(c.email)}" target="_blank" rel="noopener">${t('email')}</a>`+[['GitHub',c.github],['LinkedIn',c.linkedin],['Instagram',c.instagram]].filter(x=>x[1]).map(([n,u])=>`<a class="btn ghost" target="_blank" rel="noopener" href="${esc(u)}">${n}</a>`).join('');
 document.body.classList.toggle('editing',edit);
}
document.addEventListener('input',e=>{
 const f=e.target.dataset.f,p=e.target.dataset.p;
 if(f){const v=e.target.textContent;if(typeof S[f]==='object')setL(S[f],v);else S[f]=v}
 if(p){const cd=e.target.closest('.card'),o=S[cd.dataset.k||'projects'][cd.dataset.i],v=e.target.textContent;if(p==='desc'){o.desc=o.desc||{};setL(o.desc,v)}else o[p]=v}
 if(f||p)save();
});
$('#plist').addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;
 const i=b.closest('.card').dataset.i,p=S.projects[i],a=b.dataset.a;
 if(a==='prev'){$('#mtitle').textContent=p.title;$('#frame').src=p.url||p.img;$('#mopen').href=p.url||p.img;$('#modal').showModal();return}
 if(a==='del'&&confirm('Delete this project?'))S.projects.splice(i,1);
 if(a==='url'){const v=prompt('Project URL (https://...). Leave empty to hide the buttons.',p.url);if(v!==null)p.url=v.trim()}
 if(a==='tech'){const v=prompt('Tech tags, separated by commas',(p.tech||[]).join(', '));if(v!==null)p.tech=v.split(',').map(x=>x.trim()).filter(Boolean)}
 if(a==='emoji'){const v=prompt('Emoji icon',p.emoji);if(v)p.emoji=v}
 save();fill();
});
$('#slist').addEventListener('click',e=>{
 if(e.target.classList.contains('x'))S.skills.splice(e.target.dataset.i,1);
 else if(e.target.id==='adds'){const v=prompt('New skill');if(v)S.skills.push(v.trim())}else return;
 save();fill();
});
$('#prlist').addEventListener('click',e=>{
 const q=e.target.closest('[data-q]');
 if(q){q.closest('.card').querySelector('[data-amt]').value=q.dataset.q;return}
 const b=e.target.closest('[data-a]');if(!b)return;
 const card=b.closest('.card'),i=card.dataset.i,p=S.products[i],a=b.dataset.a;
 if(a==='pay'){
  const v=Math.round(+card.querySelector('[data-amt]').value||0),n=card.querySelector('.note'),m=+p.min||0;
  if(v<m){n.textContent=t('min')+' '+fm(m,p.cur);return}
  n.textContent='✓ '+fm(v,p.cur);
  window.open(p.url.replace(/\{amount\}/g,v).replace(/\{product\}/g,encodeURIComponent(p.title)),'_blank','noopener');return}
 if(a==='pricing'){const md=prompt('Pricing: fixed or pwyw (pay what you wish)',p.mode||'fixed');
  if(md==='pwyw'){p.mode='pwyw';const mn=prompt('Minimum amount (number)',p.min||10000);if(mn!==null)p.min=+mn||0;const sg=prompt('Suggested amount (number)',p.sug||25000);if(sg!==null)p.sug=+sg||0;const cu=prompt('Currency symbol',p.cur||'Rp');if(cu)p.cur=cu}
  else if(md==='fixed')p.mode='fixed'}
 if(a==='del'&&confirm('Delete this product?'))S.products.splice(i,1);
 if(a==='url'){const v=prompt('Buy link (https://...) or PDF path (e.g. files/ebook.pdf)',p.url);if(v!==null)p.url=v.trim()}
 if(a==='type'){const v=prompt('Type: link, pdf or other',p.type);if(['link','pdf','other'].includes(v))p.type=v}
 if(a==='emoji'){const v=prompt('Emoji icon',p.emoji);if(v)p.emoji=v}
 save();fill();
});
$('#addprod').onclick=()=>{S.products.push({title:'New product',emoji:'🛒',price:'',type:'link',url:'',desc:{en:'Describe your product here.'}});save();fill()};
$('#addproj').onclick=()=>{S.projects.push({title:'New project',emoji:'✨',url:'',tech:[],desc:{en:'Tell the story of this project here.'}});save();fill()};
$('#editc').onclick=()=>{const c=S.contact;for(const k of['email','github','linkedin','instagram']){const v=prompt(k+(k==='email'?'':' URL (empty to hide)'),c[k]);if(v!==null)c[k]=v.trim()}save();fill()};
$('#photo').onclick=()=>edit&&$('#file').click();
$('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();
 im.onload=()=>{const s=480,k=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=s;
  c.getContext('2d').drawImage(im,(im.width-k)/2,(im.height-k)/2,k,k,0,0,s,s);S.photo=c.toDataURL('image/jpeg',.85);save();fill()};
 im.src=URL.createObjectURL(f)};
$('#mclose').onclick=()=>$('#modal').close();
$('#modal').addEventListener('close',()=>$('#frame').src='about:blank');
const sel=$('#lang');sel.innerHTML=Object.entries(LANGS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
sel.value=lang;sel.onchange=()=>{lang=sel.value;localStorage.setItem('lang',lang);fill()};
function bar(){
 const d=document.createElement('div');d.id='bar';d.className='glass';
 d.innerHTML='<button id="tg">✏️ Edit mode</button><button id="ex">⬇ Export data.json</button><button id="rs">↺ Reset</button>';
 document.body.append(d);
 $('#tg').onclick=()=>{edit=!edit;$('#tg').textContent=edit?'✅ Done':'✏️ Edit mode';fill()};
 $('#ex').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.download='data.json';a.click()};
 $('#rs').onclick=()=>{if(confirm('Discard local changes?')){localStorage.removeItem(KEY);location.reload()}};
}
(async()=>{
 S=structuredClone(DEFAULT);
 try{const r=await fetch('data.json',{cache:'no-store'});if(r.ok)S=await r.json()}catch(e){}
 try{const l=localStorage.getItem(KEY);if(l)S=JSON.parse(l)}catch(e){}
 S.products=S.products||DEFAULT.products;
 if((S.pv||0)<2){S.products=structuredClone(DEFAULT.products);S.pv=2}
 if(!S.ph){S.photo=DEFAULT.photo;S.ph=1}
 if(!S.nar){for(const d of DEFAULT.projects){if(['YourBudget','Linkfoo','Be My Local Friend'].includes(d.title)){const p=S.projects.find(x=>x.title===d.title);if(p)p.desc=structuredClone(d.desc)}}S.nar=1}
 if(!S.ct){Object.assign(S.contact,{email:DEFAULT.contact.email,instagram:DEFAULT.contact.instagram});delete S.contact.shopee;S.ct=1}
 if(S.v!==4){const old=S.projects.find(x=>x.title==='Be My');if(old)old.title='Be My Local Friend';
  for(const d of DEFAULT.projects){const p=S.projects.find(x=>x.title===d.title);if(!p){S.projects.push(structuredClone(d));continue}
   if(d.url&&!p.url)p.url=d.url;if(d.img&&(!p.img||d.img.startsWith('img/')))p.img=d.img}S.v=4}
 if(location.search.includes('edit'))bar();
 fill();
})();

// Tiap menu tampil sebagai halaman sendiri
const pages=[...document.querySelectorAll('main > section')];
function route(){
 const now=pages.find(s=>s.id===location.hash.slice(1))||pages[0];
 pages.forEach(s=>s.hidden=s!==now);
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+now.id));
 scrollTo(0,0);
}
addEventListener('hashchange',route);
route();
