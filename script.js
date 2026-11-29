const WA_NUMBER = "6282319527214";
const tee = n => `assets/tees/${String(n).padStart(2,"0")}.webp`;
const range = (a,b) => Array.from({length:b-a+1},(_,i)=>a+i);
const products = [
 {id:1,key:"angngarru",tags:["heroic","ceremonial","berani"],short:"Tradisi ikrar kesetiaan: berani memegang janji.",name:"Angngarru'",label:"Heroic · Royal",price:159000,tag:"SUMPAH",cover:1,imgs:range(0,1).concat([150, 151]),
  desc:"Tradisi ikrar kesetiaan dalam adat dan kepemimpinan Bugis: keberanian memegang janji dan keteguhan berdiri pada komitmen.",pesan:"Sekali berjanji, kehormatan menjadi taruhan."},
 {id:2,key:"arung-palakka",tags:["majestic","historical","statement","heroic"],short:"Sang bangsawan Bone abad ke-17 dalam busana kebesaran.",name:"Arung Palakka",label:"Historical · Majestic",price:159000,tag:"BEST SELLER",cover:2,imgs:range(2,24).concat([99, 100, 110, 111, 118, 119, 120, 140, 141, 142, 143, 144, 145, 146, 157, 163, 164, 165, 166, 167, 171, 172, 173, 174, 175, 178, 179, 180]),
  desc:"Nama besar dalam sejarah Kerajaan Bone abad ke-17, hadir sebagai bangsawan Bugis dengan busana kebesaran dan ornamen kerajaan.",pesan:"Sebuah nama menjadi bagian dari sejarah, sebuah warisan menjadi bagian dari identitas."},
 {id:3,key:"badik",tags:["bold","tradisional","berani"],short:"Simbol harga diri dan kehormatan lelaki Bugis.",name:"Badik",label:"Bold · Traditional",price:149000,tag:"",cover:26,imgs:range(25,29).concat([102, 135, 136, 168]),
  desc:"Badik bukan sekadar senjata: ia simbol harga diri, kehormatan, dan identitas lelaki Bugis, lengkap dengan bilah, pamor, dan warangka.",pesan:"Bukan tentang ketajaman senjata, tetapi tentang keteguhan menjaga kehormatan."},
 {id:4,key:"budaya-bugis",tags:["ethnic","heritage","netral"],short:"Baju Bodo, Lipa Sabbe, rumah adat, dan Siri' na Pacce.",name:"Budaya Bugis",label:"Ethnic · Heritage",price:149000,tag:"",cover:37,imgs:range(30,43).concat([90, 91, 92, 93, 94, 96, 97, 98, 101, 116, 117, 121, 122, 137, 147, 152, 177, 181]),
  desc:"Kekayaan tradisi dalam satu identitas: Baju Bodo, Lipa Sabbe, motif geometris, rumah adat, dan nilai Siri' na Pacce.",pesan:"Budaya bukan sekadar peninggalan masa lalu, melainkan identitas yang terus hidup."},
 {id:5,key:"typografi",tags:["modern","streetwear","berani","minimal"],short:"Aksara Lontara berjumpa semangat streetwear.",name:"Bugis Typografi",label:"Modern · Experimental",price:139000,tag:"NEW DROP",cover:47,imgs:range(45,54).concat([95, 103, 104, 105, 106, 107, 108, 109, 138, 139, 153, 154, 158, 159, 160, 161, 162, 170]),
  desc:"Ketika aksara menjadi identitas: lettering Bugis dan Lontara diolah dengan semangat streetwear modern.",pesan:"Bahasa adalah identitas, tulisan adalah warisan, dan desain adalah cara baru untuk menghidupkannya."},
 {id:6,key:"full-print",tags:["premium","full-print","statement","streetwear"],short:"Jersey full print: ilustrasi menyelimuti seluruh kaos.",name:"AP Full Print",label:"Premium · All-over",price:219000,tag:"PREMIUM",cover:57,imgs:range(55,71),
  desc:"Seri jersey full print dengan ilustrasi Arung Palakka yang menyelimuti seluruh bidang kaos, dari ornamen monokrom hingga nyala api.",pesan:"Wear the heritage. Own the identity."},
 {id:7,key:"massaung-manu",tags:["vintage","berani"],short:"Sabung ayam tempo dulu, dicatat sebagai sejarah budaya.",name:"Massaung Manu",label:"Vintage · Dynamic",price:149000,tag:"",cover:74,imgs:range(72,74).concat([125, 169, 176]),
  desc:"Tradisi sabung ayam masa lampau sebagai simbol keberanian dan gengsi leluhur. Disajikan sebagai dokumentasi sejarah dan budaya, bukan ajakan untuk melakukannya.",pesan:"Keberanian memiliki banyak bentuk, tetapi kehormatan tidak ditentukan oleh pertarungan."},
 {id:8,key:"mattompang",tags:["royal","formal"],short:"Ritual penyucian pusaka kerajaan Bone.",name:"Mattompang Kawali",label:"Royal · Ceremonial",price:159000,tag:"",cover:75,imgs:range(75,76).concat([126, 127]),
  desc:"Ritual penyucian pusaka kerajaan Bone: penghormatan pada leluhur, sejarah, dan warisan yang terus dirawat.",pesan:"Pusaka boleh berusia ratusan tahun, tetapi kehormatan dan sejarahnya tetap hidup."},
 {id:9,key:"pengantin",tags:["romantic","dark","dramatic"],short:"Legenda cinta yang tak direstui, tragis dan melankolis.",name:"Pengantin Tak Direstui",label:"Romantic · Dark",price:159000,tag:"LIMITED",cover:77,imgs:range(77,79).concat([128, 148, 149]),
  desc:"Interpretasi legenda lokal tentang cinta yang tak mendapat restu, tragis dan melankolis. Ini kisah rakyat, bukan peristiwa sejarah yang terverifikasi.",pesan:"Ada cinta yang tidak selesai di dunia, tetapi tetap hidup dalam sebuah cerita."},
 {id:10,key:"phinisi",tags:["nautical","netral","heritage","vintage"],short:"Kapal warisan maritim dan semangat merantau.",name:"Phinisi",label:"Nautical · Vintage",price:139000,tag:"",cover:80,imgs:range(80,82).concat([129, 130, 131]),
  desc:"Kapal warisan maritim Sulawesi Selatan: simbol keberanian, kerja sama, dan semangat merantau para pelaut Bugis-Makassar.",pesan:"Berakar dari tanah sendiri, tetapi tidak pernah takut mengarungi dunia."},
 {id:11,key:"rumah-panggung",tags:["heritage","netral","minimal"],short:"Rumah panggung Bugis: keluarga dan akar budaya.",name:"Rumah Bugis",label:"Heritage · Architectural",price:139000,tag:"",cover:83,imgs:range(83,85).concat([132, 133, 134]),
  desc:"Siluet arsitektur rumah panggung Bugis, simbol keluarga, kebersamaan, dan kearifan leluhur dengan pembagian ruang rakkeang, ale bola, dan awa bola.",pesan:"Sejauh apa pun melangkah, selalu ada rumah dan akar budaya yang menjadi tempat kembali."},
 {id:12,key:"sigajang",tags:["dramatic","berani","streetwear"],short:"Duel sarung, gambaran ekstrem tentang Siri'.",name:"Sigajang Rilaleng Lipa",label:"Dramatic · Historical",price:159000,tag:"",cover:87,imgs:range(86,87).concat([123, 124]),
  desc:"Duel dua orang dalam satu sarung, gambaran ekstrem tentang Siri' dalam sejarah Bugis, sekaligus pengingat bahwa kehormatan sejati tak harus dibuktikan dengan kekerasan.",pesan:"Siri' adalah kehormatan yang harus dijaga, bukan alasan untuk kehilangan kemanusiaan."},
 {id:13,key:"wali-pitue",tags:["islamic","formal"],short:"Tujuh tokoh penyebar Islam yang menuntun tanah Bugis.",name:"Wali Pitue",label:"Islamic · Traditional",price:149000,tag:"",cover:89,imgs:range(88,89).concat([155, 156]),
  desc:"Penghormatan bagi tujuh tokoh penyebar Islam: perjalanan spiritual yang berpadu dengan adat dan identitas masyarakat Bugis.",pesan:"Warisan bukan hanya tentang siapa yang memimpin, tetapi juga tentang siapa yang menuntun kehidupan menuju kebaikan."},
 {id:14,key:"infografis",tags:["modern","informative","minimal"],short:"Bone, Bugis, dan Arung Palakka dalam satu kaos.",name:"Bone Infografis",label:"Informative · Modern",price:149000,tag:"NEW",cover:112,imgs:[112, 113, 114, 115],
  desc:"Kaos infografis yang merangkum Bone, Bugis, dan Arung Palakka dalam tipografi padat: sejarah dan identitas dibaca sekilas, dikenakan sehari-hari.",pesan:"Kenali asalmu, kenakan ceritanya."}
];
/* ===== Lapisan Agentic Liquid Glass (lihat "ubah situs.md") ===== */
/* Alasan rekomendasi per koleksi (Explainable) */
const REASONS = {
 1:  ["Tegas untuk statement harian", "Motif ikrar kesetiaan"],
 2:  ["Paling ikonik dari 181 desain", "Cocok untuk penggemar sejarah"],
 3:  ["Simbol harga diri Bugis", "Desain bold, mudah dipadukan"],
 4:  ["Kaya motif, cocok untuk kolektor", "Cerita budaya dalam satu kaos"],
 5:  ["Aksara Lontara jadi identitas", "Modern, cocok untuk anak muda"],
 6:  ["Full print, paling mencolok", "Kualitas premium, tahan lama"],
 7:  ["Nuansa vintage, jarang dipakai orang", "Cerita keberanian masa lalu"],
 8:  ["Nuansa kerajaan, elegan", "Untuk acara adat atau formal"],
 9:  ["Tragis dan melankolis", "Untuk yang suka cerita rakyat"],
 10: ["Simbol maritim Bugis", "Cocok untuk pecinta laut"],
 11: ["Hangat dan bersahaja", "Mengingatkan pada rumah"],
 12: ["Dramatis, penuh makna", "Untuk yang berani tampil beda"],
 13: ["Bernuansa spiritual", "Cocok untuk acara keagamaan"],
 14: ["Informatif, seperti membaca buku", "Untuk yang suka detail"]
};
function renderReasons(id){
 const box=document.getElementById("modalReasons"),chips=document.getElementById("reasonsChips");
 if(!box||!chips)return;
 const list=REASONS[id]||["Pilihan kurator"];
 chips.innerHTML=list.map(r=>`<button class="reason-chip" type="button" aria-pressed="false">${r}</button>`).join("");
 chips.querySelectorAll(".reason-chip").forEach(b=>b.addEventListener("click",()=>b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")==="true"?"false":"true")));
 box.hidden=false;
}
/* Jebakan fokus keyboard untuk sheet/dialog; Esc menutup (lewat onClose, atau tombol .close bila ada) */
function trapFocus(container,onClose){
 container.addEventListener("keydown",e=>{
  if(e.key==="Tab"){
   const f=[...container.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el=>!el.disabled&&el.offsetParent!==null);
   if(!f.length)return;
   const first=f[0],last=f[f.length-1];
   if(e.shiftKey&&(document.activeElement===first||!container.contains(document.activeElement))){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
  if(e.key==="Escape"){e.stopPropagation();onClose?onClose():container.querySelector(".close")?.click()}
 });
}
/* Hero intro: lorong 3D berperspektif, kartu mengalir terus ke arah penonton (digerakkan rAF) */
(function initIntroGallery(){
 const track=document.getElementById("introTrack"),intro=document.getElementById("intro"),gallery=track&&track.parentElement;
 if(!track)return;
 const ids=[1,2,3,4,5,12,13,14,16,21,24,31,33,43,55,57,58,60,61,65,66,67,68,106,112,113,95,150,123,141];
 const src=n=>`assets/tees/t/${String(n).padStart(2,"0")}.webp`;
 const HALF=6,SET=20,speeds=[.9,1.15,.8,1.25,1,.85,1.2,.95,1.1,.8,1.3,.9,1.05];
 const cols=[];
 for(let n=-HALF;n<=HALF;n++){
  const col=document.createElement("div");col.className="intro-col";col.style.setProperty("--c",n);
  const inner=document.createElement("div");inner.className="intro-col-inner";
  const k=n+HALF;
  for(let copy=0;copy<2;copy++)for(let i=0;i<SET;i++){
   const card=document.createElement("div");card.className="intro-card";
   const img=document.createElement("img");img.src=src(ids[(i*3+k*5)%ids.length]);img.alt="";img.decoding="async";
   card.appendChild(img);inner.appendChild(card);
  }
  col.appendChild(inner);track.appendChild(col);
  cols.push({inner,speed:speeds[k%speeds.length],phase:((k*0.37)%1)});
 }
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const SPEED=reduce?0.35:1.1;           // kartu per detik (dilambatkan, bukan dimatikan, bila reduced-motion)
 let cell=0,setH=0,camX=0,camY=0,tgtX=0,tgtY=0,t=0,last=0,raf=0,running=true;
 function measure(){
  const c=track.querySelectorAll(".intro-card");
  if(c.length<2)return;
  cell=c[1].offsetTop-c[0].offsetTop; setH=cell*SET;
  gallery.style.perspective=Math.max(innerHeight*.9,innerWidth*1.15,600)+"px";
 }
 measure();addEventListener("resize",measure);
 intro.addEventListener("pointermove",e=>{tgtX=(e.clientX/innerWidth-.5)*2;tgtY=(e.clientY/innerHeight-.5)*2});
 const ease=p=>1-Math.pow(1-p,3);
 function frame(now){
  if(!running)return;
  raf=requestAnimationFrame(frame);
  if(!last)last=now;
  const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
  if(!cell)measure();
  for(const c of cols){
   const o=(c.phase*setH+t*SPEED*c.speed*cell)%setH;
   c.inner.style.transform=`translate3d(0,${(-cell*34+(o-0)).toFixed(1)}px,0)`;
  }
  camX+=(tgtX-camX)*.04;camY+=(tgtY-camY)*.04;
  const p=ease(Math.min(1,t/2.6));
  const pitch=80-13*p+camY*1.5;                      // kamera turun perlahan ke sudut akhir
  const sway=Math.sin(t*.22)*1+camX*1.5;            // goyang halus
  const yaw=Math.sin(t*.17+1)*1.2+camX*2;
  track.style.opacity=Math.min(1,t/1.2);
  track.style.transform=`translate3d(0,${(1-p)*-80}px,${(1-p)*-260}px) rotateX(${pitch.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg) rotateZ(${sway.toFixed(2)}deg)`;
 }
 raf=requestAnimationFrame(frame);
 /* hentikan render saat intro sudah ditutup */
 new MutationObserver(()=>{if(intro.classList.contains("exit")){setTimeout(()=>{running=false;cancelAnimationFrame(raf)},1000)}}).observe(intro,{attributes:true,attributeFilter:["class"]});
})();
const money = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
/* Harga coret (harga normal) — diskon Launching Month. Ubah angka di sini jika perlu. */
const WAS_PRICE={139000:225000,149000:235000,159000:250000,219000:350000};
const was=p=>WAS_PRICE[p.price]||Math.round(p.price*1.6/5000)*5000;
const off=p=>Math.round((1-p.price/was(p))*100);
const priceHTML=p=>`<s class="price-old">${money(was(p))}</s><b class="price-now">${money(p.price)}</b>`;
let quantity=1, currentProduct=null;
const pad2=n=>String(n).padStart(2,"0");
function buildCategories(){
 document.getElementById("sellCollection").innerHTML=products.map(p=>`<option>${p.name}</option>`).join("");
 const g=document.getElementById("catGrid");
 g.innerHTML=products.map(p=>`<div class="flip" data-id="${p.id}"><div class="flip-tilt"><div class="flip-inner">
  <div class="face face-front">
   <button class="face-hit" type="button" aria-label="Balik kartu ${p.name} untuk melihat salah satu kaosnya"></button>
   <span class="face-num">${pad2(p.id)}</span>
   <h3>${p.name}</h3>
   <span class="face-label">${p.label}</span>
   <p>${p.short}</p>
   <span class="face-cta">Ketuk untuk membalik <i>↻</i></span>
   <span class="face-glare"></span>
  </div>
  <div class="face face-back" inert>
   <a class="shirt-link" href="#k-${p.key}" aria-label="Buka koleksi ${p.name}">
    <span class="shirt-photo"><img alt="" decoding="async"></span>
    <span class="shirt-cap"><b>${p.name}</b><em>Lihat semua kaos ↗</em></span>
   </a>
   <button class="flip-back" type="button" aria-label="Balik kartu kembali">↺</button>
   <span class="face-glare"></span>
  </div>
 </div></div></div>`).join("");
 const lastShown={};
 g.querySelectorAll(".flip").forEach(card=>{
  const p=products.find(x=>x.id===+card.dataset.id);
  const tilt=card.querySelector(".flip-tilt"),front=card.querySelector(".face-front"),back=card.querySelector(".face-back"),img=back.querySelector("img");
  const flip=to=>{
   if(to){ // pilih kaos acak, usahakan berbeda dari yang tampil sebelumnya
    const pool=p.imgs.filter(n=>n!==lastShown[p.id]);
    const n=(pool.length?pool:p.imgs)[Math.floor(Math.random()*(pool.length||p.imgs.length))];
    lastShown[p.id]=n;img.src=tee(n);img.alt="Kaos "+p.name;
   }
   card.classList.toggle("flipped",to);
   front.toggleAttribute("inert",to);back.toggleAttribute("inert",!to);
   tilt.style.transform="";
  };
  front.querySelector(".face-hit").addEventListener("click",()=>flip(true));
  back.querySelector(".flip-back").addEventListener("click",()=>flip(false));
  card.addEventListener("pointermove",e=>{
   if(e.pointerType!=="mouse")return;
   const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   card.style.setProperty("--gx",(x*100).toFixed(1)+"%");card.style.setProperty("--gy",(y*100).toFixed(1)+"%");
   if(!card.classList.contains("flipped"))tilt.style.transform=`rotateX(${((.5-y)*10).toFixed(2)}deg) rotateY(${((x-.5)*10).toFixed(2)}deg)`;
  });
  card.addEventListener("pointerleave",()=>{tilt.style.transform=""});
 });
}
/* Halaman utama satu kategori: daftar kaos + harga. Alamatnya #k-<key>, jadi tombol kembali browser ikut bekerja. */
const catView=document.getElementById("catView"),catPage=document.getElementById("catPage");
function renderCategory(p){
 catPage.innerHTML=`<button class="cat-back" type="button">← Semua koleksi</button>
 <header class="cat-head"><div><p class="eyebrow">KOLEKSI ${pad2(p.id)} · ${p.label.toUpperCase()}</p><h2>${p.name}</h2></div>
 <div class="cat-intro"><p>${p.desc}</p><blockquote class="cat-pesan">“${p.pesan}”</blockquote></div></header>
 <p class="cat-count">${p.imgs.length} desain · ${priceHTML(p)}</p>
 <div class="product-grid">${p.imgs.map((n,i)=>`<article class="product-card" data-n="${n}" tabindex="0" role="button" aria-label="Lihat ${p.name} desain ${i+1}"><div class="product-photo"><img loading="lazy" src="assets/tees/t/${pad2(n)}.webp" alt="Kaos ${p.name} desain ${i+1}"></div><div class="product-meta"><div><h3>${p.name}</h3><p>Desain ${pad2(i+1)}</p></div><span class="product-price">${priceHTML(p)}</span></div></article>`).join("")}</div>`;
 catPage.querySelector(".cat-back").addEventListener("click",()=>{location.hash="#shop"});
 catPage.querySelectorAll(".product-card").forEach(card=>{
  const open=()=>openProduct(p.id,+card.dataset.n);
  card.addEventListener("click",open);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
 });
}
function route(){
 const m=/^#k-(.+)$/.exec(location.hash),p=m&&products.find(x=>x.key===decodeURIComponent(m[1]));
 if(p){renderCategory(p);catView.hidden=true;catPage.hidden=false;document.getElementById("shop").scrollIntoView({behavior:"auto",block:"start"})}
 else{catPage.hidden=true;catView.hidden=false}
}
addEventListener("hashchange",route);
let currentImg=0;
function showImg(n){currentImg=n;const m=document.getElementById("modalImage");m.src=tee(n);m.alt=currentProduct.name+" varian "+(currentProduct.imgs.indexOf(n)+1);document.querySelectorAll("#modalThumbs button").forEach(b=>b.classList.toggle("on",+b.dataset.n===n))}
function openProduct(id,startImg){currentProduct=products.find(p=>p.id===id);quantity=1;
 document.getElementById("modalThumbs").innerHTML=currentProduct.imgs.map(n=>`<button type="button" data-n="${n}" aria-label="Varian ${currentProduct.imgs.indexOf(n)+1}"><img loading="lazy" decoding="async" src="assets/tees/t/${String(n).padStart(2,"0")}.webp" alt=""></button>`).join("");
 document.querySelectorAll("#modalThumbs button").forEach(b=>b.addEventListener("click",()=>showImg(+b.dataset.n)));
 showImg(startImg!==undefined?startImg:currentProduct.cover);
 document.getElementById("modalCategory").textContent="KOLEKSI "+String(id).padStart(2,"0")+" · "+currentProduct.label.toUpperCase();document.getElementById("modalName").textContent=currentProduct.name;document.getElementById("modalDescription").textContent=currentProduct.desc;document.getElementById("modalPesan").textContent="“"+currentProduct.pesan+"”";document.getElementById("modalPrice").innerHTML=priceHTML(currentProduct)+`<span class="price-off">-${off(currentProduct)}%</span><small class="price-note">Diskon Launching Month</small>`;document.getElementById("qtyValue").textContent=quantity;document.getElementById("productModal").classList.add("open");document.getElementById("productModal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";renderReasons(id)}
function closeProduct(){document.getElementById("productModal").classList.remove("open");document.getElementById("productModal").setAttribute("aria-hidden","true");document.body.style.overflow=""}
/* Masuk ke toko. Dipanggil tombol kaca (glass-button.js) setelah tombol melebar; bila glass-button.js tidak jalan, tombol langsung masuk. */
function enterStore(){const intro=document.getElementById("intro");if(intro.classList.contains("exit"))return;intro.classList.add("exit");document.getElementById("store").classList.add("visible");setTimeout(()=>intro.style.display="none",950);setTimeout(()=>{if(window.curatorArm)window.curatorArm()},1200)}
window.enterStore=enterStore;
document.getElementById("enterStore").addEventListener("click",e=>{if(e.currentTarget.dataset.glass==="on")return;enterStore()});
document.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closeProduct));
document.getElementById("qtyMinus").addEventListener("click",()=>{quantity=Math.max(1,quantity-1);document.getElementById("qtyValue").textContent=quantity});
document.getElementById("qtyPlus").addEventListener("click",()=>{quantity=Math.min(20,quantity+1);document.getElementById("qtyValue").textContent=quantity});
/* Approval Gate: ringkasan + persetujuan sebelum keluar ke WhatsApp. Dipakai modal produk dan Kurator. */
function orderMessage(p,n,size,qty){const v=p.imgs.indexOf(n)+1;return `Halo ArungPalakka Apparel, saya ingin pre-order:%0A%0AKoleksi: ${encodeURIComponent(p.name)}%0AVarian: #${v}%0AHarga: ${encodeURIComponent(money(p.price)+" (diskon launching month, normal "+money(was(p))+")")}%0AUkuran: ${size}%0AJumlah: ${qty}%0A%0AMohon info ketersediaan dan ongkir. Terima kasih.`}
function openApprovalGate({p,n,size,qty,editable,onBack}){
 const opener=document.activeElement,v=p.imgs.indexOf(n)+1;
 const gate=document.createElement("div");gate.className="approval-gate";
 gate.innerHTML=`<div class="approval-card glass-card" role="dialog" aria-modal="true" aria-labelledby="gateTitle">
  <h3 id="gateTitle">Konfirmasi sebelum lanjut</h3>
  <ul>
   <li>Koleksi: <b>${p.name}</b></li>
   <li>Varian: <b>#${v}</b></li>
   ${editable?`<li><label>Ukuran: <select id="gateSize">${["S","M","L","XL","XXL"].map(z=>`<option${z===size?" selected":""}>${z}</option>`).join("")}</select></label></li>
   <li>Jumlah: <span class="gate-qty"><button type="button" id="gateMinus" aria-label="Kurangi jumlah">−</button><b id="gateQty">${qty}</b><button type="button" id="gatePlus" aria-label="Tambah jumlah">+</button></span></li>`
   :`<li>Ukuran: <b>${size}</b> · Jumlah: <b>${qty}</b></li>`}
   <li>Harga: <b>${money(p.price)}</b> <small>(diskon Launching Month)</small></li>
  </ul>
  <div class="approval-actions">
   <button class="button button-light" id="approvalEdit" type="button">Ubah</button>
   <button class="button button-lime" id="approvalGo" type="button">Buka WhatsApp ↗</button>
  </div></div>`;
 document.body.appendChild(gate);
 let q=qty;
 const close=()=>{gate.remove();if(opener&&opener.focus&&document.contains(opener))opener.focus()};
 if(editable){
  const qv=gate.querySelector("#gateQty");
  gate.querySelector("#gateMinus").onclick=()=>{q=Math.max(1,q-1);qv.textContent=q};
  gate.querySelector("#gatePlus").onclick=()=>{q=Math.min(20,q+1);qv.textContent=q};
 }
 gate.querySelector("#approvalEdit").onclick=()=>{close();if(onBack)onBack()};
 gate.querySelector("#approvalGo").onclick=()=>{
  const sz=editable?gate.querySelector("#gateSize").value:size;
  window.open(`https://wa.me/${WA_NUMBER}?text=${orderMessage(p,n,sz,q)}`,"_blank","noopener");
  close();
 };
 gate.addEventListener("click",e=>{if(e.target===gate)close()});
 trapFocus(gate,close);
 gate.querySelector("#approvalGo").focus();
 return gate;
}
document.getElementById("modalOrder").addEventListener("click",()=>{openApprovalGate({p:currentProduct,n:currentImg,size:document.getElementById("modalSize").value,qty:quantity,editable:false})});
document.getElementById("sellForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg=`Halo ArungPalakka Apparel! Saya ingin masuk daftar early access / pre-order.%0A%0ANama: ${encodeURIComponent(d.get("name"))}%0ANo. WhatsApp: ${encodeURIComponent(d.get("phone"))}%0AKoleksi favorit: ${encodeURIComponent(d.get("category"))}%0AUkuran: ${encodeURIComponent(d.get("size"))}%0ACatatan: ${encodeURIComponent(d.get("description")||"-")}`;window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`,"_blank","noopener")});
document.getElementById("menuToggle").addEventListener("click",()=>{document.querySelector(".desktop-nav").classList.toggle("menu-open")});
/* Bento showcase: klik / Enter / Spasi -> modal produk yang sudah ada */
document.querySelectorAll(".bento-item[data-id]").forEach(el=>{
 const open=()=>openProduct(+el.dataset.id);
 el.addEventListener("click",open);
 el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
});
buildCategories();route();

/* Parallax 3D kepala Arung Palakka — scroll progress -> transform (useTransform) + spring (useSpring) */
(()=>{const st=document.getElementById("headStage");if(!st)return;
 const hero=st.closest(".hero");
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 /* seperti useTransform: petakan progress 0..1 ke rentang nilai */
 const map=(p,out)=>out[0]+(out[1]-out[0])*p;
 /* seperti useSpring: pegas dengan stiffness & damping */
 const spring=(init,k=90,c=18)=>({x:init,v:0,t:init,k,c});
 const S={p:spring(0),mx:spring(0,120,20),my:spring(0,120,20)};
 let last=performance.now();
 const step=(s,dt)=>{const a=-s.k*(s.x-s.t)-s.c*s.v;s.v+=a*dt;s.x+=s.v*dt};
 const readScroll=()=>{S.p.t=clamp((window.pageYOffset||document.documentElement.scrollTop||0)/(hero.offsetHeight||800),0,1.2)};
 addEventListener("scroll",readScroll,{passive:true});
 hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();S.mx.t=(e.clientX-r.left)/r.width-.5;S.my.t=(e.clientY-r.top)/r.height-.5});
 hero.addEventListener("pointerleave",()=>{S.mx.t=S.my.t=0});
 const frame=now=>{const dt=Math.min(.032,(now-last)/1000);last=now;
  for(const k in S)step(S[k],dt);
  const p=S.p.x;
  const ry=map(p,[-10,38])+S.mx.x*14, rx=map(p,[0,-16])-S.my.x*10,
        y=map(p,[0,-60]), sc=map(p,[1,1.08]);
  st.style.transform=`translate3d(0,${y.toFixed(2)}px,0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
  requestAnimationFrame(frame)};
 readScroll();requestAnimationFrame(frame)})();
