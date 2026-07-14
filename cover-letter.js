
const $=id=>document.getElementById(id);let zoom=.9,unlocked=false;
$("letterDate").value=new Date().toISOString().slice(0,10);
function generate(){
 const name=$("fullName").value.trim(),role=$("targetRole").value.trim(),company=$("company").value.trim(),manager=$("manager").value.trim()||"Hiring Manager";
 const motivation=$("motivation").value.trim(),experience=$("experienceText").value.trim(),closing=$("closingText").value.trim();
 $("letterBody").value=`I am writing to apply for the ${role} position at ${company}. ${motivation}\n\n${experience}\n\n${closing}`;
 render();
}
function render(){
 $("pName").textContent=$("fullName").value;$("pSignature").textContent=$("fullName").value;$("pEmail").textContent=$("senderEmail").value;$("pCompany").textContent=$("company").value;$("pManager").textContent=$("manager").value||"Hiring Manager";$("pGreeting").textContent=`Dear ${$("manager").value.trim()||"Hiring Manager"},`;const d=$("letterDate").value;$("pDate").textContent=d?new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):"";$("pBody").innerHTML=$("letterBody").value.split(/\n\s*\n/).map(p=>`<p>${p.replace(/[&<>]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[m]))}</p>`).join("");
}
document.querySelectorAll("input,textarea").forEach(el=>el.addEventListener("input",render));
$("generateLetter").onclick=generate;
$("makeFormal").onclick=()=>{$("letterBody").value=$("letterBody").value.replace(/I am excited/gi,"I am particularly interested").replace(/I would welcome/gi,"I would appreciate");render();showToast("Formal tone applied")};
$("makeConcise").onclick=()=>{$("letterBody").value=$("letterBody").value.split(/\n\s*\n/).map(p=>p.split(".").slice(0,2).join(".").trim()+".").join("\n\n");render();showToast("Letter shortened")};
$("saveLetter").onclick=()=>{const list=JSON.parse(localStorage.getItem("cvcraft-cover-letters")||"[]");const obj={title:`${$("targetRole").value} Cover Letter`,role:$("targetRole").value,company:$("company").value,data:Object.fromEntries([...document.querySelectorAll("input,textarea")].map(x=>[x.id,x.value]))};list.push(obj);localStorage.setItem("cvcraft-cover-letters",JSON.stringify(list));showToast("Cover letter saved locally")};
$("zoomIn").onclick=()=>{zoom=Math.min(1.2,zoom+.05);$("letterPreview").style.transform=`scale(${zoom})`;$("zoomLabel").textContent=Math.round(zoom*100)+"%"};
$("zoomOut").onclick=()=>{zoom=Math.max(.55,zoom-.05);$("letterPreview").style.transform=`scale(${zoom})`;$("zoomLabel").textContent=Math.round(zoom*100)+"%"};

$("exportLetter").onclick=()=>unlocked?window.print():(document.getElementById("modalBackdrop").hidden=false,document.getElementById("paymentModal").classList.add("open"));
$("demoExport").onclick=()=>{unlocked=true;document.getElementById("modalBackdrop").hidden=true;document.getElementById("paymentModal").classList.remove("open");document.getElementById("letterExportLoading").hidden=false;setTimeout(()=>{document.getElementById("letterExportLoading").hidden=true;window.print()},700)};
document.querySelectorAll("[data-close]").forEach(x=>x.onclick=()=>{document.getElementById("modalBackdrop").hidden=true;document.getElementById("paymentModal").classList.remove("open")});
const load=new URLSearchParams(location.search).get("load");if(load!==null){const item=JSON.parse(localStorage.getItem("cvcraft-cover-letters")||"[]")[+load];if(item?.data)Object.entries(item.data).forEach(([k,v])=>$(k)&&($(k).value=v))}
generate();


// Phase 4.1 safety cleanup for cover-letter export.
function closeLetterExportOverlay(){
  const loading=document.getElementById("letterExportLoading");
  if(loading) loading.hidden=true;
}
window.addEventListener("afterprint",closeLetterExportOverlay);
window.addEventListener("focus",()=>setTimeout(closeLetterExportOverlay,200));
document.addEventListener("DOMContentLoaded",closeLetterExportOverlay);
closeLetterExportOverlay();
