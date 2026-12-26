(function(){
"use strict";
const $=id=>document.getElementById(id), STORE="iz-surucu-v1";
let notes=[],frames=[],frameUrls=[],currentFile=null,fileUrl=null,installEvent=null,toastTimer=null,scanBusy=false;
let cases=readCases();
const lessons=[
{id:"micro",n:"01 / DAVRANIŞ",title:"Mikro ifadeler nedir?",summary:"Kısa süreli yüz hareketleri ve bilimsel sınırlar.",keys:["mikro","microexpression","yüz ifadesi"],body:"Mikro ifade, çok kısa sürebilen bir yüz hareketini anlatmak için kullanılan terimdir. Böyle bir hareket kişinin o anda yaşadığı duygu, şaşkınlık veya başka bir tepkiyle ilişkili olabilir; fakat yalan söylediğini göstermez. Aynı hareket farklı nedenlerle ortaya çıkabilir. Tek bir kareden duygu, niyet veya doğruluk hükmü çıkarmak doğru değildir.",take:"Gözlem: “Kaşlar kısa süre yukarı kalktı.” Yorum: “Kesin yalan söylüyor.” İlk cümle betimlemedir; ikincisi kanıtsız sonuçtur.",ask:"Bu hareketi başka ne açıklayabilir? Işık ve açı uygun mu? Aynı davranış kişinin olağan hâlinde de var mı?"},
{id:"facs",n:"02 / YÜZ KODLAMA",title:"FACS: yüz hareketlerini kodlama",summary:"Action Unit yaklaşımı yüz hareketlerini tarif eder, yalanı ölçmez.",keys:["facs","action unit","eylem birimi","yüz kodlama"],body:"Facial Action Coding System (FACS), görülebilen yüz hareketlerini anatomik hareket birimleri (Action Units / AU) üzerinden betimleyen bir sistemdir. Bir yüz hareketinin nasıl göründüğünü kaydetmeye yarar. Tek başına kişinin hangi duyguyu yaşadığını veya doğru söyleyip söylemediğini kanıtlamaz. Güvenilir kodlama eğitim ve dikkatli inceleme gerektirir.",take:"AU kodu davranış tanımıdır; “yalan kodu” değildir.",ask:"Önce görünen hareketi tarif et; olası açıklamaları ayrı tut."},
{id:"body",n:"03 / SÖZSÜZ İLETİŞİM",title:"Beden dili ve yalan miti",summary:"Göz kaçırma, kıpırdanma veya kolları kavuşturma neden hüküm değildir?",keys:["beden dili","göz teması","göz kaçır","kıpırdan","jest","mimik","ses tonu"],body:"Göz temasından kaçınmak, kıpırdanmak, kolları kavuşturmak, terlemek veya sesin değişmesi tek başına yalan göstergesi değildir. Bunlar stres, utangaçlık, yorgunluk, kültürel normlar, ortam, sağlık, kamera farkındalığı veya kişisel alışkanlıklarla ilişkili olabilir. Sözsüz ipuçları genellikle zayıf ve tutarsızdır.",take:"Bir davranışın dikkat çekmesi, onun yalanı gösterdiği anlamına gelmez.",ask:"Davranışı doğruluk hakkında yorumlamadan önce bağlamı düşün."},
{id:"verbal",n:"04 / SÖZLÜ İÇERİK",title:"Anlatım ve iddia analizi",summary:"Kelimeleri değil, doğrulanabilir iddiaları ve bağımsız kanıtları incele.",keys:["sözlü","verbal","anlatım","çelişki","tutarlılık","iddia","metin"],body:"Tek bir kelime, tereddüt, uzun cevap veya kısa cevap güvenilir yalan işareti değildir. Daha sağlam yaklaşım; anlatıdaki somut iddiaları ayırmak, tarih-saat ve yer gibi ayrıntıları belirlemek, bunları bağımsız kayıtlarla kontrol etmek ve anlatım değişikliklerine masum açıklamalar da aramaktır. İki anlatım arasındaki fark hafıza hatasından da kaynaklanabilir.",take:"“Tutarsızlık bulundu” demek, “kişi yalan söyledi” demek değildir.",ask:"Her iddia için: Ne söylendi? Hangi kayıt doğrulayabilir? Başka hangi açıklama mümkün?"},
{id:"interview",n:"05 / GÖRÜŞME",title:"Açık uçlu ve tarafsız sorular",summary:"Yönlendirmeyen sorularla anlatımı anlamak ve peşin hükümden kaçınmak.",keys:["soru","görüşme","mülakat","interview","açık uçlu"],body:"Tarafsız görüşmede önce kişiden olayı kendi kelimeleriyle anlatması istenir. “Ne oldu?” veya “Sonra ne yaptın?” gibi açık uçlu sorular, yönlendirici ve suçlayıcı sorulardan daha uygundur. Sorular bir iddiayı doğru kabul ederek kurulmamalı; açıklama fırsatı verilmeli ve cevaplar mümkün olduğunda bağımsız kayıtlarla karşılaştırılmalıdır.",take:"Önce serbest anlatım; sonra açık, tarafsız ve tek konulu takip soruları.",ask:"Sorduğun soru cevabı peşinen içine yerleştiriyor mu?"},
{id:"bias",n:"06 / BİLİŞSEL HATALAR",title:"Doğrulama yanlılığı",summary:"İlk şüpheyi destekleyen işaretleri seçip ters kanıtı görmezden gelme riski.",keys:["yanlılık","bias","doğrulama","confirmation","önyargı"],body:"Doğrulama yanlılığı, kişinin mevcut inancını destekleyen bilgileri daha kolay fark etmesi ve ters düşen bilgileri küçümsemesi eğilimidir. Bir kişiden şüphelenmeye başladıktan sonra her hareketini şüphe kanıtı saymak bu riski artırır. Alternatif açıklamalar yazmak, karşıt kanıt aramak ve gözlem ile yorumu ayırmak bu hatayı azaltmaya yardımcı olur.",take:"Kendi şüpheni doğrulamaya değil, yanlışlamaya da çalış.",ask:"Bu iddianın yanlış olabileceğini gösterecek hangi kanıtı arardın?"},
{id:"video",n:"07 / DİJİTAL KANIT",title:"Video kaydını inceleme",summary:"Orijinal dosya, metadata, kopya, hash ve teknik sınırlamalar.",keys:["video","kanıt","hash","metadata","orijinal","dosya","adli"],body:"Video incelemesinde orijinal dosya korunmalı, inceleme mümkünse kopya üzerinde yapılmalı ve işlemler kaydedilmelidir. Dosya boyutu, çözünürlük, süre ve kodlama teknik bağlam sağlar; metadata tek başına gerçeklik kanıtı değildir ve değiştirilebilir. SHA-256 özeti bir dosyanın daha sonra aynı baytlarla kalıp kalmadığını karşılaştırmaya yarar; videonun gerçek sahneyi gösterdiğini kanıtlamaz.",take:"Hash eşleşmesi dosya bütünlüğü kontrolüdür; içeriğin doğru olduğunu ispatlamaz.",ask:"Dosyanın kaynağı belli mi? Orijinal kopya korunuyor mu? Kesinti veya yeniden kodlama var mı?"},
{id:"emotion",n:"08 / DUYGU",title:"Duygu ve doğruluk aynı şey değil",summary:"Gergin olmak, söylenenin yanlış olduğunu göstermez.",keys:["duygu","stres","korku","heyecan","sinir","emotion"],body:"İnsanlar doğru bir olayı anlatırken de korku, öfke, utanç veya stres yaşayabilir. Bir kişi sakin görünürken yanlış bilgi verebilir; gergin görünürken doğruyu söyleyebilir. Duygu gözlemi kişinin doğruluğu hakkında hüküm vermek yerine görüşmenin bağlamını anlamaya yardımcı olabilir.",take:"Duygusal tepki, doğruluk testi değildir.",ask:"Gerginlik için kamera, ortam, konu veya sosyal baskı gibi başka açıklamalar var mı?"},
{id:"limits",n:"09 / BİLİMSEL SINIR",title:"Yalan tespitinin sınırları",summary:"İnsanların yalanı ayırt etme performansı neden sınırlı?",keys:["başarı","doğruluk","oran","yüzde","bilim","araştırma","güvenilir"],body:"Bond ve DePaulo'nun 2006 meta-analizi 206 çalışma ve 24.483 değerlendiriciyi birleştirdi; özel yardım veya eğitim olmadan ortalama doğru sınıflandırma %54 bulundu. Vrij, Hartwig ve Granhag'ın 2019 derlemesi sözsüz aldatma ipuçlarının zayıf ve güvenilmez olduğunu vurguladı. 2023 tarihli bir derleme sistematik yöntemlerin bazı durumlarda daha faydalı olabileceğini, ancak sonuçların yine de kesin hüküm standardına ulaşmadığını belirtiyor.",take:"Bu yüzden uygulama yüzdeyle “yalan ihtimali” uydurmaz ve kesin etiket üretmez.",ask:"Karar için davranıştan ziyade doğrulanabilir, bağımsız kanıt var mı?"}
];
function readCases(){try{const a=JSON.parse(localStorage.getItem(STORE)||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}}
function saveCases(){try{localStorage.setItem(STORE,JSON.stringify(cases))}catch(e){toast("Depolama alanı dolu olabilir.")}}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2500)}
function time(s){if(!Number.isFinite(s)||s<0)return"00:00";const n=Math.floor(s),h=Math.floor(n/3600),m=Math.floor(n%3600/60),sec=n%60;return h?String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+":"+String(sec).padStart(2,"0"):String(m).padStart(2,"0")+":"+String(sec).padStart(2,"0")}
function bytes(n){if(!n)return"—";let v=n,i=0,u=["B","KB","MB","GB"];while(v>=1024&&i<3){v/=1024;i++}return v.toFixed(i?1:0)+" "+u[i]}
function switchView(v){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.view===v));document.querySelectorAll(".view").forEach(s=>s.classList.toggle("active",s.id==="view-"+v));scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.view)));
$("helpBtn").addEventListener("click",()=>$("helpDialog").showModal());$("closeHelp").addEventListener("click",()=>$("helpDialog").close());
function revokeUrl(){if(fileUrl){URL.revokeObjectURL(fileUrl);fileUrl=null}}
function setFile(file,message){
 if(!file||!file.type.startsWith("video/")){toast("Lütfen video dosyası seç.");return}
 clearScannedFrames();revokeUrl();currentFile=file;fileUrl=URL.createObjectURL(file);const v=$("videoPlayer");v.src=fileUrl;v.load();$("dropZone").hidden=true;$("videoStage").hidden=false;
 $("metaName").textContent=file.name||"Video dosyası";$("metaDuration").textContent="Yükleniyor…";$("metaResolution").textContent="—";$("metaSize").textContent=bytes(file.size);$("metaHash").textContent="Hesaplanıyor…";$("reviewStatus").textContent="VİDEO YÜKLENDİ";$("scanStatus").textContent=message||"Video hazır; dosya cihazdan gönderilmedi.";hashFile(file)
}
async function hashFile(file){
 if(!window.crypto||!window.crypto.subtle){$("metaHash").textContent="SHA-256 desteklenmiyor.";return}
 if(file.size>100*1024*1024){$("metaHash").textContent="100 MB üzeri dosyada hesaplanmadı.";return}
 try{const buf=await file.arrayBuffer(),dig=await window.crypto.subtle.digest("SHA-256",buf);$("metaHash").textContent=Array.from(new Uint8Array(dig)).map(b=>b.toString(16).padStart(2,"0")).join("")}
 catch(e){$("metaHash").textContent="Özet hesaplanamadı."}
}
$("chooseVideo").addEventListener("click",()=>$("videoFile").click());
$("videoFile").addEventListener("change",e=>{if(e.target.files[0])setFile(e.target.files[0],"Cihazdan seçilen video.");e.target.value=""});
["dragenter","dragover"].forEach(n=>$("dropZone").addEventListener(n,e=>{e.preventDefault();$("dropZone").classList.add("drag")}));
["dragleave","drop"].forEach(n=>$("dropZone").addEventListener(n,e=>{e.preventDefault();$("dropZone").classList.remove("drag")}));
$("dropZone").addEventListener("drop",e=>{const f=e.dataTransfer.files[0];if(f)setFile(f,"Sürükle-bırak ile açıldı.")});
$("videoPlayer").addEventListener("loadedmetadata",()=>{const v=$("videoPlayer");$("metaDuration").textContent=time(v.duration);$("metaResolution").textContent=v.videoWidth+" × "+v.videoHeight+" px";$("videoClock").textContent="00:00 / "+time(v.duration)});
$("videoPlayer").addEventListener("timeupdate",()=>{$("videoClock").textContent=time($("videoPlayer").currentTime)+" / "+time($("videoPlayer").duration)});
$("videoPlayer").addEventListener("error",()=>{$("scanStatus").textContent="Video açılamadı. Biçim tarayıcı tarafından desteklenmiyor olabilir."});
function clearScannedFrames(){
 frameUrls.forEach(url=>URL.revokeObjectURL(url));
 frameUrls=[];frames=[];
 const grid=$("framesStrip");if(grid)grid.innerHTML="";
 if(grid)grid.hidden=true;
}
function seekToSecond(video,second){
 return new Promise((resolve,reject)=>{
  if(Math.abs(video.currentTime-second)<0.02){
   requestAnimationFrame(()=>requestAnimationFrame(resolve));return;
  }
  let done=false;
  const finish=(error)=>{
   if(done)return;done=true;clearTimeout(timer);
   video.removeEventListener("seeked",onSeeked);
   video.removeEventListener("error",onError);
   error?reject(error):resolve();
  };
  const onSeeked=()=>finish();
  const onError=()=>finish(new Error("Video karesine erişilemedi."));
  const timer=setTimeout(()=>finish(new Error("Video arama işlemi zaman aşımına uğradı.")),8000);
  video.addEventListener("seeked",onSeeked,{once:true});
  video.addEventListener("error",onError,{once:true});
  try{video.currentTime=second;}catch(error){finish(error);}
 });
}
function makeThumbnail(video,canvas,context){
 const maxWidth=320;
 const scale=Math.min(1,maxWidth/video.videoWidth);
 canvas.width=Math.max(1,Math.round(video.videoWidth*scale));
 canvas.height=Math.max(1,Math.round(video.videoHeight*scale));
 context.drawImage(video,0,0,canvas.width,canvas.height);
 return new Promise(resolve=>canvas.toBlob(blob=>resolve(blob),"image/jpeg",0.58));
}
function addFrameCard(frame){
 const grid=$("framesStrip"),button=document.createElement("button");
 button.type="button";button.className="frame-card";
 button.title=time(frame.second)+" zamanına git";
 const image=document.createElement("img");image.src=frame.url;image.alt=time(frame.second)+" video karesi";image.loading="lazy";image.decoding="async";
 const label=document.createElement("span");label.textContent=time(frame.second);
 button.append(image,label);
 button.addEventListener("click",()=>{
  const video=$("videoPlayer");video.currentTime=Math.min(frame.second,Math.max(0,video.duration-0.02));
  $("scanStatus").textContent=time(frame.second)+" karesi seçildi. Bu karedeki olayları ayrıca gözlem notu olarak yazabilirsin.";
 });
 grid.appendChild(button);grid.hidden=false;
}
async function scanEverySecond(){
 if(scanBusy)return;
 const video=$("videoPlayer"),duration=video.duration;
 if(!currentFile||!Number.isFinite(duration)||duration<=0){toast("Önce bir video yükle ve açılmasını bekle.");return;}
 const total=Math.ceil(duration);
 if(total>1800){toast("Bu video 30 dakikadan uzun. Telefon belleğini korumak için 30 dakikalık parçalar hâlinde incele.");return;}
 if(!confirm("Video boyunca her tam saniye için bir kare çıkarılacak. "+total+" kare hazırlanacak. Video cihazından yüklenmeyecek. Devam edilsin mi?"))return;
 scanBusy=true;
 const button=$("scanVideo"),progress=$("scanProgress"),originalTime=video.currentTime||0,wasPlaying=!video.paused;
 button.disabled=true;button.textContent="Kareler çıkarılıyor…";video.pause();clearScannedFrames();
 progress.hidden=false;progress.max=total;progress.value=0;
 const canvas=document.createElement("canvas"),context=canvas.getContext("2d",{willReadFrequently:false});
 let skipped=0;
 try{
  for(let second=0;second<total;second++){
   const target=Math.min(second,Math.max(0,duration-0.03));
   try{
    await seekToSecond(video,target);
    if(!video.videoWidth||!video.videoHeight)throw new Error("Video boyutu okunamadı.");
    const blob=await makeThumbnail(video,canvas,context);
    if(!blob)throw new Error("Kare görseli oluşturulamadı.");
    const url=URL.createObjectURL(blob);frameUrls.push(url);
    const frame={second,url,width:canvas.width,height:canvas.height};frames.push(frame);addFrameCard(frame);
   }catch(error){skipped++;}
   progress.value=second+1;
   if((second+1)%5===0||second+1===total){
    $("scanStatus").textContent=(second+1)+"/"+total+" saniye tarandı · "+frames.length+" kare hazır"+(skipped?" · "+skipped+" kare atlandı":"");
   }
   if((second+1)%4===0)await new Promise(resolve=>setTimeout(resolve,0));
  }
  $("reviewStatus").textContent="KARE ÇIKARIMI TAMAMLANDI";
  $("scanStatus").textContent="Tamamlandı: "+frames.length+" kare / "+total+" saniye"+(skipped?" · "+skipped+" kare atlandı":"")+". Görsel doğruluk/duygu sınıflandırması yapılmadı.";
  toast("Saniye saniye kare çıkarımı tamamlandı.");
 }catch(error){
  $("scanStatus").textContent="Tarama tamamlanamadı: "+(error.message||"bilinmeyen hata");
  toast("Kare çıkarımı sırasında hata oluştu.");
 }finally{
  try{video.currentTime=Math.min(originalTime,Math.max(0,duration-0.03));}catch(e){}
  if(wasPlaying)video.play().catch(()=>{});
  scanBusy=false;button.disabled=false;button.textContent="Her saniyeyi kare kare tara";
  if(frames.length)progress.value=frames.length;
 }
}
$("scanVideo").addEventListener("click",scanEverySecond);
$("addNote").addEventListener("click",()=>{
 const txt=$("noteText").value.trim();if(!txt){toast("Önce gözlem yaz.");return}
 notes.push({id:Date.now()+Math.random(),time:$("videoPlayer").currentTime||0,type:$("noteType").value,text:txt});notes.sort((a,b)=>a.time-b.time);$("noteText").value="";renderNotes();draftSave()
});
function renderNotes(){
 const el=$("notesList");$("noteCount").textContent=notes.length+" kayıt";el.innerHTML="";
 if(!notes.length){el.className="notes empty";el.textContent="Henüz gözlem yok. Videoyu durdurup o an için not ekleyebilirsin.";return}
 el.className="notes";notes.forEach(n=>{
 const row=document.createElement("div");row.className="note";const t=document.createElement("button");t.className="note-time";t.textContent=time(n.time);t.addEventListener("click",()=>{$("videoPlayer").currentTime=n.time});
 const content=document.createElement("div");content.className="note-content";const b=document.createElement("b");b.textContent=n.type;const p=document.createElement("p");p.textContent=n.text;content.append(b,p);
 const del=document.createElement("button");del.className="note-del";del.textContent="×";del.setAttribute("aria-label","Notu sil");del.addEventListener("click",()=>{notes=notes.filter(x=>x.id!==n.id);renderNotes();draftSave()});row.append(t,content,del);el.appendChild(row)
 })
}
function checklist(txt,ns){
 const out=[];if(!txt.trim())out.push("Konuşma metni eklenmemiş; sözlü içerik hakkında çıkarım yapılamaz.");
 else{
 out.push("Somut iddiaları ayır ve her biri için bağımsız doğrulama kaynağı ara.");
 if(/\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b|\b\d{1,2}[:.]\d{2}\b/.test(txt))out.push("Tarih veya saat var: orijinal kayıt ve güvenilir zaman bilgisiyle karşılaştır.");
 if(/\b(sanırım|galiba|hatırladığım kadarıyla|emin değilim|tam hatırlamıyorum)\b/i.test(txt))out.push("Belirsizlik/hatırlama ifadesi var. Bu, hafıza sınırını gösterebilir; yalan kanıtı değildir.");
 if(/\b(asla|kesinlikle|her zaman|hiçbir zaman|imkânsız|mutlaka)\b/i.test(txt))out.push("Kesinlik bildiren sözcükler var. İddiayı ifade tarzından bağımsız olarak kontrol et.");
 if(/\b(yanlış hatırladım|düzelteyim|şöyle demek istedim|pardon)\b/i.test(txt))out.push("Düzeltme ifadesi var. Kendini düzeltmek tek başına aldatma göstergesi değildir.")
 }
 if(ns?.length)out.push("Zaman çizelgesinde "+ns.length+" gözlem var. Notları yorumlardan ayrı tut.");
 out.push("Alternatif açıklamaları ara: hafıza, stres, zaman geçmesi, soru biçimi, kamera açısı veya eksik bağlam.","Sonucu kişinin karakterine değil, doğrulanmış iddialara bağla.");return out
}
function section(parent,title,text){
 const s=document.createElement("div");s.className="report-section";const h=document.createElement("h4");h.textContent=title;const p=document.createElement("p");p.textContent=text;p.style.whiteSpace="pre-line";s.append(h,p);parent.appendChild(s)
}
function reportStart(title,subtitle){
 const card=document.createElement("div");card.className="report-card";const h=document.createElement("div");h.className="report-title";h.textContent=title;const small=document.createElement("small");small.textContent=subtitle;h.appendChild(small);card.appendChild(h);
 const d=document.createElement("div");d.className="disclaimer";d.textContent="DOĞRULUK HÜKMÜ VERİLEMEZ. Video, yüz hareketi, mikro ifade, ses tonu ve metin kalıpları tek başına bir kişinin yalan söylediğini veya doğru söylediğini kanıtlamaz.";card.appendChild(d);return card
}
function parseTimedStatements(text){
 return text.split(/\r?\n/).map(line=>{
  const match=line.match(/^\s*\[?(\d{1,2}:\d{2}(?::\d{2})?)\]?\s*(?:[-–—:|]\s*)?(.+)$/);
  if(!match)return null;
  const parts=match[1].split(":").map(Number);
  const seconds=parts.length===3?parts[0]*3600+parts[1]*60+parts[2]:parts[0]*60+parts[1];
  if(!Number.isFinite(seconds)||!match[2].trim())return null;
  return {seconds,text:match[2].trim()};
 }).filter(Boolean);
}
$("analyzeVideo").addEventListener("click",()=>{
 const txt=$("videoTranscript").value.trim();if(!currentFile&&!txt&&!notes.length){toast("Video, metin veya gözlem ekle.");return}
 const card=reportStart("Video inceleme raporu","Kaydedilen verilerin düzenli özeti; otomatik yalan algılaması değildir.");
 section(card,"KAYNAK",currentFile?currentFile.name+" · "+bytes(currentFile.size):"Video dosyası eklenmedi.");
 section(card,"SANİYE SANİYE KARE ÇIKARIMI",frames.length?frames.length+" adet kare çıkarıldı. Her kare videodaki ilgili saniyeyi temsil eden küçük görseldir; yüz, duygu veya yalan analizi yapılmış değildir.":"Henüz saniye saniye kare çıkarımı yapılmadı.");
 section(card,"GÖZLEMLER",notes.length?notes.map(n=>time(n.time)+" — "+n.type+": "+n.text).join("\n"):"Zaman damgalı gözlem eklenmedi.");
 section(card,"KONUŞMA METNİ",txt||"Konuşma metni eklenmedi.");
 const timed=parseTimedStatements(txt);
 section(card,"ZAMAN DAMGALI İFADELER",timed.length?timed.map(item=>time(item.seconds)+" — "+item.text).join("\n")+"\nBu zamanlar metinden okunmuştur; ifadelerin doğru veya yanlış olduğu otomatik belirlenmemiştir.":"Zaman damgalı ifade bulunamadı. Her satırı [00:15] İfade biçiminde yazabilirsin.");
 const s=document.createElement("div");s.className="report-section";const h=document.createElement("h4");h.textContent="SONRAKİ KONTROLLER";const ul=document.createElement("ul");checklist(txt,notes).forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.appendChild(li)});s.append(h,ul);card.appendChild(s);
 $("videoReport").innerHTML="";$("videoReport").appendChild(card);$("reviewStatus").textContent="RAPOR OLUŞTU";draftSave();toast("İnceleme raporu hazır.")
});
function anchors(txt){
 const pats=[["Tarih",/\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b/g],["Saat",/\b(?:[01]?\d|2[0-3])[:.][0-5]\d\b/g],["Sayı",/\b\d+(?:[.,]\d+)?\b/g]];
 return pats.map(([name,re])=>({name,values:[...new Set(txt.match(re)||[])]})).filter(x=>x.values.length)
}
$("analyzeText").addEventListener("click",()=>{
 const a=$("textA").value.trim(),b=$("textB").value.trim();if(!a){toast("İlk anlatımı yaz.");return}
 const aa=anchors(a),bb=anchors(b),flags=[];
 if(/\b(sanırım|galiba|hatırladığım kadarıyla|emin değilim|tam hatırlamıyorum)\b/i.test(a+" "+b))flags.push("Belirsizlik veya hatırlama ifadesi bulundu. Bu, tek başına yalan işareti değildir.");
 if(/\b(asla|kesinlikle|her zaman|hiçbir zaman|imkânsız|mutlaka)\b/i.test(a+" "+b))flags.push("Kesinlik bildiren sözcükler bulundu. İddiayı bağımsız kaynakla doğrula.");
 if(b){
 const va=aa.flatMap(x=>x.values.map(v=>x.name+":"+v)),vb=bb.flatMap(x=>x.values.map(v=>x.name+":"+v));
 const diff=[...va.filter(v=>vb.length&&!vb.includes(v)),...vb.filter(v=>va.length&&!va.includes(v))];
 flags.push(diff.length?"İki metinde farklı tarih/saat/sayı ifadeleri var; bağlamı kontrol et: "+[...new Set(diff)].join(", "):"Basit tarih/saat/sayı taramasında açık fark bulunmadı. Bu, iki anlatımın doğru olduğunu kanıtlamaz.")
 }else flags.push("İkinci anlatım eklenmediği için karşılaştırma yapılmadı.");
 if(!flags.length)flags.push("Otomatik taramada sınırlı dil işaretleri bulunmadı. Bu, anlatımın doğru olduğunu göstermez.");
 const card=reportStart("Metin inceleme raporu","Yerel ve kural tabanlı tarama; olasılık puanı üretilmez.");
 section(card,"TARAMA BULGULARI",flags.join("\n"));section(card,"İLK METİNDEKİ TARİH / SAAT / SAYILAR",aa.length?aa.map(x=>x.name+": "+x.values.join(", ")).join("\n"):"Açık tarih/saat/sayı bulunmadı.");
 section(card,"İKİNCİ METİNDEKİ TARİH / SAAT / SAYILAR",bb.length?bb.map(x=>x.name+": "+x.values.join(", ")).join("\n"):(b?"Açık tarih/saat/sayı bulunmadı.":"İkinci metin girilmedi."));
 const s=document.createElement("div");s.className="report-section";const h=document.createElement("h4");h.textContent="DOĞRULAMA PLANI";const ul=document.createElement("ul");checklist(a+" "+b,[]).forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.appendChild(li)});s.append(h,ul);card.appendChild(s);
 $("textReport").innerHTML="";$("textReport").appendChild(card);toast("Metin incelemesi tamamlandı.")
});
function answer(q){
 const x=q.toLocaleLowerCase("tr-TR");
 if(/merhaba|selam/.test(x))return"Merhaba. Mikro ifadeler, sözlü anlatım, video kanıtı veya bilişsel yanlılık konularını sorabilirsin.";
 if(/yalan mı|doğru mu|yalan söylüyor|yalancı/.test(x))return"Yalnızca metin, video, yüz hareketi veya ses kaydına bakarak güvenilir biçimde “yalan” ya da “doğru” hükmü veremem. Somut iddiayı ve bağımsız kanıtı yaz; doğrulanabilir noktaları ve belirsizlikleri ayırmana yardımcı olabilirim.";
 const l=lessons.find(z=>z.keys.some(k=>x.includes(k)));
 if(l)return l.title+"\n\n"+l.body+"\n\nÖnemli nokta: "+l.take+"\n\nKendine sor: "+l.ask;
 if(/nasıl çalış|ne yapabili|uygulama/.test(x))return"Bu sürüm yalnızca seçtiğin video dosyasını cihazında oynatır, her saniyeden bir kare çıkarır, zaman damgalı gözlem tutar, metindeki tarih/saat/sayı noktalarını gösterir ve ders kütüphanesini kullanır. Otomatik yüz, ses veya yalan sınıflandırması bağlı değildir.";
 return"Bu başlık için kütüphanemde yeterli doğrulanmış bilgi yok. Yanlış bilgi uydurmayacağım. Soruyu daha somut yazabilir veya kaynaklı ders kartlarına bakabilirsin."
}
function chat(text,role){const d=document.createElement("div");d.className="bubble "+role;const b=document.createElement("b");b.textContent=role==="user"?"SEN":"İZ ASİSTANI";const p=document.createElement("p");p.textContent=text;d.append(b,p);$("chatMessages").appendChild(d);$("chatMessages").scrollTop=$("chatMessages").scrollHeight}
$("askForm").addEventListener("submit",e=>{e.preventDefault();const q=$("askInput").value.trim();if(!q)return;chat(q,"user");chat(answer(q),"assistant");$("askInput").value=""});
document.querySelectorAll("[data-question]").forEach(b=>b.addEventListener("click",()=>{$("askInput").value=b.dataset.question;$("askForm").requestSubmit()}));
function renderLessons(filter=""){
 const grid=$("lessonGrid");grid.innerHTML="";const q=filter.toLocaleLowerCase("tr-TR");
 const found=lessons.filter(l=>(l.title+" "+l.summary+" "+l.keys.join(" ")).toLocaleLowerCase("tr-TR").includes(q));
 if(!found.length){grid.className="lessons empty";grid.textContent="Bu aramayla eşleşen ders yok.";return}grid.className="lessons";
 found.forEach(l=>{const card=document.createElement("article");card.className="lesson";const n=document.createElement("small");n.textContent=l.n;const h=document.createElement("h3");h.textContent=l.title;const p=document.createElement("p");p.textContent=l.summary;const btn=document.createElement("button");btn.textContent="Dersi aç →";btn.addEventListener("click",()=>chat(l.title+"\n\n"+l.body+"\n\nÖnemli nokta: "+l.take+"\n\nKendine sor: "+l.ask,"assistant"));card.append(n,h,p,btn);grid.appendChild(card)})
}
$("lessonSearch").addEventListener("input",()=>renderLessons($("lessonSearch").value));
function draft(){return{title:$("caseTitle").value,transcript:$("videoTranscript").value,notes:notes.map(n=>({time:n.time,type:n.type,text:n.text})),textA:$("textA").value,textB:$("textB").value}}
function draftSave(){try{localStorage.setItem(STORE+"-draft",JSON.stringify(draft()))}catch(e){}}
function draftRestore(){try{const d=JSON.parse(localStorage.getItem(STORE+"-draft")||"null");if(!d)return;$("caseTitle").value=d.title||"";$("videoTranscript").value=d.transcript||"";$("textA").value=d.textA||"";$("textB").value=d.textB||"";notes=(d.notes||[]).map(n=>({...n,id:Date.now()+Math.random()}));renderNotes()}catch(e){}}
["caseTitle","videoTranscript","textA","textB"].forEach(id=>$(id).addEventListener("input",draftSave));
function renderCases(){
 const box=$("casesList");box.innerHTML="";if(!cases.length){box.className="cases empty";box.textContent="Henüz kaydedilmiş dosya yok.";return}box.className="cases";
 cases.slice().sort((a,b)=>b.created-a.created).forEach(c=>{
 const row=document.createElement("div");row.className="case";const left=document.createElement("div");const b=document.createElement("b");b.textContent=c.title;const sm=document.createElement("small");sm.textContent=new Date(c.created).toLocaleString("tr-TR")+" · "+c.notes.length+" gözlem";left.append(b,sm);
 const actions=document.createElement("div");actions.className="case-actions";const open=document.createElement("button");open.className="btn soft";open.textContent="Aç";open.addEventListener("click",()=>{restoreCase(c);switchView("review");toast("Dosya açıldı. Video dosyasını yeniden seçmelisin.")});
 const del=document.createElement("button");del.className="btn quiet";del.textContent="Sil";del.addEventListener("click",()=>{cases=cases.filter(x=>x.id!==c.id);saveCases();renderCases()});actions.append(open,del);row.append(left,actions);box.appendChild(row)
 })
}
function restoreCase(c){$("caseTitle").value=c.title||"";$("videoTranscript").value=c.transcript||"";$("textA").value=c.textA||"";$("textB").value=c.textB||"";notes=(c.notes||[]).map(n=>({...n,id:Date.now()+Math.random()}));renderNotes();draftSave();$("reviewStatus").textContent="KAYIT AÇILDI"}
$("saveCase").addEventListener("click",()=>{const d=draft();if(!d.title.trim())d.title="İnceleme dosyası "+new Date().toLocaleDateString("tr-TR");if(!d.transcript.trim()&&!d.notes.length&&!d.textA.trim()&&!d.textB.trim()){toast("Önce not veya metin ekle.");return}cases.push({id:Date.now()+"-"+Math.random().toString(36).slice(2),created:Date.now(),...d,videoName:currentFile?.name||null});saveCases();renderCases();toast("Dosya bu cihazda kaydedildi.")});
$("clearCases").addEventListener("click",()=>{if(!cases.length){toast("Silinecek kayıt yok.");return}if(confirm("Bu cihazdaki tüm kayıtlı inceleme dosyaları silinsin mi?")){cases=[];saveCases();renderCases();toast("Dosyalar silindi.")}});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;$("installBtn").hidden=false});
$("installBtn").addEventListener("click",async()=>{if(!installEvent)return;installEvent.prompt();await installEvent.userChoice;installEvent=null;$("installBtn").hidden=true});
window.addEventListener("appinstalled",()=>toast("Uygulama ana ekrana eklendi."));
if("serviceWorker" in navigator&&location.protocol!=="file:")addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
addEventListener("pagehide",()=>{revokeUrl();clearScannedFrames();});
draftRestore();renderNotes();renderLessons();renderCases();
})();