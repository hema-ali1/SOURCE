const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const pages=["home","system","exploit","payloads","goldhen","tools","settings","about"];
const titles={home:"الرئيسية / لوحة التحكم",system:"معلومات الجهاز",exploit:"Exploit",payloads:"Payloads",goldhen:"GoldHEN",tools:"الأدوات",settings:"الإعدادات",about:"حول المشروع"};
function go(page){if(!pages.includes(page))return;$$(".page").forEach(p=>p.classList.toggle("show",p.id==="page-"+page));$$(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#crumb").textContent=titles[page]||page;location.hash=page;}
$$(".nav").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
if(pages.includes(location.hash.slice(1)))go(location.hash.slice(1));
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let lang=read("jb_lang","ar");
function setLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";$$("[data-ar]").forEach(el=>el.textContent=el.dataset[lang]);$("#langBtn").textContent=lang==="ar"?"English":"العربية";}
$("#langBtn").addEventListener("click",()=>{lang=lang==="ar"?"en":"ar";write("jb_lang",lang);setLang()});setLang();
const saved=read("jb_settings",{});if(saved.name)document.title=saved.name;if(saved.accent){document.documentElement.style.setProperty("--accent",saved.accent);$("#accent").value=saved.accent}if(saved.opacity){document.documentElement.style.setProperty("--glass",`rgba(5,12,22,${saved.opacity/100})`);$("#opacity").value=saved.opacity}if(saved.name)$("#hostName").value=saved.name;
$("#applySettings").addEventListener("click",()=>{const s={name:$("#hostName").value.trim()||"PS4 JB HOST 13.52",accent:$("#accent").value,opacity:Number($("#opacity").value)};write("jb_settings",s);document.title=s.name;document.documentElement.style.setProperty("--accent",s.accent);document.documentElement.style.setProperty("--glass",`rgba(5,12,22,${s.opacity/100})`);alert("تم تطبيق الإعدادات وحفظها محليًا.")});
$("#resetSettings").addEventListener("click",()=>{localStorage.removeItem("jb_settings");location.reload()});
$("#resetConfig").addEventListener("click",()=>{if(confirm("استعادة إعدادات الواجهة؟")){localStorage.clear();location.reload()}});
$("#saveExploit").addEventListener("click",()=>{write("jb_exploit_note",$("#exploitNote").value);$("#exploitSaved").textContent="تم حفظ الملاحظات محليًا."});
$("#exploitNote").value=read("jb_exploit_note","");
$("#saveGoldhen").addEventListener("click",()=>{write("jb_goldhen_note",$("#goldhenNote").value);$("#goldhenSaved").textContent="تم الحفظ محليًا."});
$("#goldhenNote").value=read("jb_goldhen_note","");
let payloads=read("jb_payload_list",[]);function drawFiles(){const ul=$("#payloadList");ul.innerHTML="";payloads.forEach(item=>{const li=document.createElement("li");li.textContent=item.name+(item.desc?" — "+item.desc:"");ul.appendChild(li)})}drawFiles();
$("#payloadFile").addEventListener("change",()=>{$("#fileName").textContent=$("#payloadFile").files[0]?.name||"لم يتم اختيار ملف."});
$("#savePayload").addEventListener("click",()=>{const f=$("#payloadFile").files[0];if(!f){alert("اختر ملفًا أولاً.");return}payloads.push({name:f.name,desc:$("#payloadDesc").value});write("jb_payload_list",payloads);drawFiles();$("#payloadFile").value="";$("#payloadDesc").value="";$("#fileName").textContent="تمت إضافة الاسم إلى القائمة فقط؛ لم يتم تشغيل الملف."});
$("#exportConfig").addEventListener("click",()=>{const data={settings:read("jb_settings",{}),exploitNote:read("jb_exploit_note",""),goldhenNote:read("jb_goldhen_note",""),payloadList:read("jb_payload_list",[])};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="ps4-jb-host-settings.json";a.click();URL.revokeObjectURL(a.href)});
