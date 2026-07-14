
const saved=JSON.parse(localStorage.getItem("cvcraft-phase2-data")||"null");
if(saved){
  document.getElementById("resumeTitle").textContent=((saved.personal?.firstName||"My")+" "+(saved.personal?.lastName||"CV")).trim();
  document.getElementById("lastAts").textContent=localStorage.getItem("cvcraft-last-ats")||"—";
  let done=0,total=6;
  if(saved.personal?.firstName&&saved.personal?.jobTitle)done++;
  if((saved.summary||"").length>60)done++;
  if(saved.experiences?.length)done++;
  if(saved.education?.length)done++;
  if(saved.skills?.length>=4)done++;
  if(saved.languages?.length)done++;
  document.getElementById("completion").textContent=Math.round(done/total*100)+"%";
}else document.getElementById("savedStatus").textContent="0";
document.getElementById("duplicateButton").onclick=()=>{if(saved){localStorage.setItem("cvcraft-phase2-copy",JSON.stringify(saved));showToast("A local copy was created")}else showToast("No saved CV to duplicate")};
document.getElementById("resetButton").onclick=()=>{if(confirm("Remove the locally saved CV?")){localStorage.removeItem("cvcraft-phase2-data");location.reload()}};

function renderDocuments(){
 const cv=localStorage.getItem("cvcraft-phase2-data");
 const letters=JSON.parse(localStorage.getItem("cvcraft-cover-letters")||"[]");
 const matches=JSON.parse(localStorage.getItem("cvcraft-job-matches")||"[]");
 let html="";
 if(cv) html+=`<article class="document-card"><span class="badge basic">CV</span><h3>Professional CV</h3><p>Last saved in this browser.</p><a class="btn primary" href="builder.html">Edit</a></article>`;
 letters.forEach((l,i)=>html+=`<article class="document-card"><span class="badge basic">LETTER</span><h3>${l.title||"Cover Letter"}</h3><p>${l.company||"Target company"} · ${l.role||"Role"}</p><a class="btn primary" href="cover-letter.html?load=${i}">Edit</a></article>`);
 matches.slice(0,3).forEach((m,i)=>html+=`<article class="document-card"><span class="badge basic">MATCH</span><h3>${m.role||"Job Match"}</h3><p>${m.company||"Company"} · ${m.score||0}% match</p><a class="btn primary" href="job-match.html?load=${i}">Open</a></article>`);
 document.getElementById("documentList").innerHTML=html||`<div class="empty-state">No local documents yet.</div>`;
}
renderDocuments();


// Phase 4.3 — dashboard interaction sanity checks.
document.querySelectorAll("a[href]").forEach(link=>{
  link.addEventListener("click",event=>{
    const href=link.getAttribute("href");
    if(!href || href==="#" || href.trim()===""){
      event.preventDefault();
      showToast("This destination is not available yet.");
    }
  });
});

document.querySelectorAll("[data-dashboard-tab]").forEach(tab=>{
  tab.addEventListener("click",()=>{
    document.querySelectorAll("[data-dashboard-tab]").forEach(x=>x.classList.remove("active"));
    tab.classList.add("active");

    const name=tab.dataset.dashboardTab;
    if(name==="documents"){
      document.querySelector(".dashboard-grid")?.scrollIntoView({behavior:"smooth",block:"start"});
    }else if(name==="matches"){
      document.getElementById("documentList")?.scrollIntoView({behavior:"smooth",block:"center"});
      showToast("Saved job matches are shown under Local Documents.");
    }else{
      showToast("Activity tracking will be enabled after launch.");
    }
  });
});
