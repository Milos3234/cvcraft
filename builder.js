
const $=id=>document.getElementById(id);
const uid=()=>crypto.randomUUID?crypto.randomUUID():Math.random().toString(36).slice(2);
const labels={
 en:{contact:"Contact",summary:"Professional Summary",experience:"Experience",education:"Education",skills:"Skills",languages:"Languages",projects:"Projects",certifications:"Certifications",awards:"Awards",interests:"Interests",references:"References",portfolio:"Portfolio"},
 nl:{contact:"Contact",summary:"Profiel",experience:"Werkervaring",education:"Opleiding",skills:"Vaardigheden",languages:"Talen",projects:"Projecten",certifications:"Certificaten",awards:"Prijzen",interests:"Interesses",references:"Referenties",portfolio:"Portfolio"},
 de:{contact:"Kontakt",summary:"Profil",experience:"Berufserfahrung",education:"Ausbildung",skills:"Fähigkeiten",languages:"Sprachen",projects:"Projekte",certifications:"Zertifikate",awards:"Auszeichnungen",interests:"Interessen",references:"Referenzen",portfolio:"Portfolio"},
 fr:{contact:"Contact",summary:"Profil professionnel",experience:"Expérience",education:"Formation",skills:"Compétences",languages:"Langues",projects:"Projets",certifications:"Certifications",awards:"Récompenses",interests:"Centres d’intérêt",references:"Références",portfolio:"Portfolio"},
 es:{contact:"Contacto",summary:"Perfil profesional",experience:"Experiencia",education:"Educación",skills:"Habilidades",languages:"Idiomas",projects:"Proyectos",certifications:"Certificaciones",awards:"Premios",interests:"Intereses",references:"Referencias",portfolio:"Portafolio"},
 it:{contact:"Contatti",summary:"Profilo professionale",experience:"Esperienza",education:"Formazione",skills:"Competenze",languages:"Lingue",projects:"Progetti",certifications:"Certificazioni",awards:"Premi",interests:"Interessi",references:"Referenze",portfolio:"Portfolio"}
};
const templates=[
["modern","Modern"],
["executive","Executive"],
["ats","ATS Simple"],
["tech","Technology"],
["finance","Finance"],
["medical","Medical"],
["graduate","Graduate"],
["creative","Creative"],
["legal","Legal"],
["harvard","Harvard"],
["luxury","Luxury"],
["minimal","Minimal"],
["corporate","Corporate"],
["professional","Professional"],
["elegant","Elegant"],
["designer","Designer"],
["startup","Startup"],
["architect","Architect"],
["academic","Academic"],
["sales","Sales"],
["marketing","Marketing"],
["engineering","Engineering"],
["consulting","Consulting"],
["healthcare","Healthcare"],
["hospitality","Hospitality"],
["retail","Retail"],
["logistics","Logistics"],
["government","Government"],
["monochrome","Monochrome"],
["editorial","Editorial"]
];
const defaultState={title:"My professional CV",language:"en",template:"modern",accent:"#4f46e5",font:"Inter",fontSize:11,lineSpacing:1.6,margins:42,zoom:.9,photo:"",
 personal:{firstName:"Alex",lastName:"Morgan",jobTitle:"Product Designer",email:"alex@email.com",phone:"+31 6 12345678",location:"Amsterdam, Netherlands",linkedin:"linkedin.com/in/alexmorgan",website:"alexmorgan.com"},
 summary:"Product designer with experience creating clear digital experiences, collaborating with cross-functional teams and translating complex requirements into intuitive products.",
 experiences:[{id:uid(),role:"Product Designer",company:"North Studio",location:"Amsterdam",start:"2022",end:"Present",description:"Led product design projects from discovery to delivery, improved onboarding completion by 28%, and collaborated with engineering and product teams."}],
 education:[{id:uid(),degree:"BSc Communication & Multimedia Design",school:"Amsterdam University of Applied Sciences",location:"Amsterdam",start:"2018",end:"2022",description:"Focused on interaction design, user research and digital product development."}],
 skills:["Product Design","Figma","User Research","Prototyping","Design Systems"],
 languages:[{id:uid(),name:"English",level:"Fluent"},{id:uid(),name:"Dutch",level:"Native"}],
 extra:{projects:[],certifications:[],awards:[],interests:[],references:[],portfolio:[]},
 activeExtra:[],
 order:["summary","experience","education","projects","certifications","awards","portfolio","skills","languages","interests","references"]
};
let state=structuredClone(defaultState),history=[],future=[],exportUnlocked=false,saveTimer;
const query=new URLSearchParams(location.search);
const saved=localStorage.getItem("cvcraft-phase2-data");
if(saved&&!query.has("new")){try{state=JSON.parse(saved)}catch{}}
if(query.get("template"))state.template=query.get("template");
function snapshot(){history.push(JSON.stringify(state));if(history.length>50)history.shift();future=[]}
function autosave(){clearTimeout(saveTimer);$("saveStatus").textContent="Saving…";saveTimer=setTimeout(()=>{localStorage.setItem("cvcraft-phase2-data",JSON.stringify(state));$("saveStatus").textContent="Saved locally"},450)}
function change(fn){snapshot();fn();renderAll();autosave()}
function esc(s=""){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function initials(){return `${state.personal.firstName?.[0]||""}${state.personal.lastName?.[0]||""}`.toUpperCase()||"CV"}
function fillInputs(){
 $("documentTitle").value=state.title;$("languageSelect").value=state.language;$("accentColor").value=state.accent;$("fontSelect").value=state.font;$("fontSize").value=state.fontSize;$("lineSpacing").value=state.lineSpacing;$("pageMargins").value=state.margins;
 Object.keys(state.personal).forEach(k=>$(k)&&($(k).value=state.personal[k]));$("summaryText").value=state.summary;
}
function renderSectionButtons(){
  document.querySelectorAll("[data-add-section]").forEach(button=>{
    const active=state.activeExtra.includes(button.dataset.addSection);
    button.classList.toggle("section-active",active);
    button.setAttribute("aria-pressed",String(active));
    let status=button.querySelector(".section-status");
    if(!status){
      status=document.createElement("b");
      status.className="section-status";
      button.appendChild(status);
    }
    status.textContent=active?"Added":"+ Add";
  });
}
function renderAll(){
 renderPreview();renderExperiences();renderEducation();renderSkills();renderLanguages();renderExtra();renderOrder();renderTemplates();renderSectionButtons();applyDesign();updatePhoto();updateSuggestedSkills();
}
function updatePhoto(){for(const id of ["photoPreview","resumePhoto"]){$(id).textContent=state.photo?"":initials();$(id).style.backgroundImage=state.photo?`url(${state.photo})`:""}}
function renderPreview(){
 $("previewName").textContent=`${state.personal.firstName} ${state.personal.lastName}`.trim()||"Your Name";$("previewRole").textContent=state.personal.jobTitle||"Professional title";
 const side=[],main=[];
 side.push(sectionHtml(labels[state.language].contact,`<p>${esc(state.personal.email)}</p><p>${esc(state.personal.phone)}</p><p>${esc(state.personal.location)}</p><p>${esc(state.personal.linkedin)}</p><p>${esc(state.personal.website)}</p>`));
 state.order.forEach(key=>{
   if(key==="summary")main.push(sectionHtml(labels[state.language].summary,`<p>${esc(state.summary)}</p>`));
   if(key==="experience")main.push(sectionHtml(labels[state.language].experience,state.experiences.map(exp=>entry(exp.role,`${exp.company}${exp.location?` · ${exp.location}`:""}`,`${exp.start} – ${exp.end}`,exp.description)).join("")));
   if(key==="education")main.push(sectionHtml(labels[state.language].education,state.education.map(ed=>entry(ed.degree,`${ed.school}${ed.location?` · ${ed.location}`:""}`,`${ed.start} – ${ed.end}`,ed.description)).join("")));
   if(key==="skills")side.push(sectionHtml(labels[state.language].skills,`<div class="resume-skills">${state.skills.map(s=>`<span class="resume-skill">${esc(s)}</span>`).join("")}</div>`));
   if(key==="languages")side.push(sectionHtml(labels[state.language].languages,state.languages.map(l=>`<p><b>${esc(l.name)}</b><br>${esc(l.level)}</p>`).join("")));
   if(state.activeExtra.includes(key)){
     const items=(state.extra[key]||[]).filter(it=>it.title||it.subtitle||it.date||it.description);
     if(items.length){
       const content=items.map(it=>entry(it.title,it.subtitle||"",it.date||"",it.description||"")).join("");
       (["interests","references"].includes(key)?side:main).push(sectionHtml(labels[state.language][key],content));
     }
   }
 });
 $("sidebarSections").innerHTML=side.join("");$("mainSections").innerHTML=main.join("");
}
function sectionHtml(title,body){return `<section class="resume-section"><h3>${title}</h3>${body}</section>`}
function entry(title,meta,date,description){return `<article class="entry"><div class="entry-head"><div><h4>${esc(title)}</h4><div class="meta">${esc(meta)}</div></div><span class="date">${esc(date)}</span></div><p>${esc(description)}</p></article>`}
function renderExperiences(){
 $("experienceList").innerHTML=state.experiences.map((x,i)=>itemCard("exp",x.id,`Experience ${i+1}`,[
 ["role","Job title",x.role],["company","Company",x.company],["location","Location",x.location],["start","Start date",x.start],["end","End date",x.end]
 ],x.description,true)).join("");
}
function renderEducation(){
 $("educationList").innerHTML=state.education.map((x,i)=>itemCard("edu",x.id,`Education ${i+1}`,[
 ["degree","Degree",x.degree],["school","School",x.school],["location","Location",x.location],["start","Start date",x.start],["end","End date",x.end]
 ],x.description,false)).join("");
}
function itemCard(type,id,title,fields,description,smart){return `<article class="item-card" data-${type}-id="${id}"><div class="item-head"><span>☰ ${title}</span><button data-remove-${type}="${id}">Remove</button></div><div class="grid2">${fields.map(f=>`<label>${f[1]}<input data-${type}-field="${f[0]}" value="${esc(f[2])}"></label>`).join("")}</div><label>Description<textarea rows="4" data-${type}-field="description">${esc(description)}</textarea></label>${smart?`<button class="btn soft full" data-improve="${id}">Improve wording</button>`:""}</article>`}
function renderSkills(){$("skillChips").innerHTML=state.skills.map((s,i)=>`<span class="chip">${esc(s)}<button data-remove-skill="${i}">×</button></span>`).join("")}
function renderLanguages(){$("languageList").innerHTML=state.languages.map((l,i)=>`<article class="item-card" data-lang-id="${l.id}"><div class="item-head"><span>Language ${i+1}</span><button data-remove-lang="${l.id}">Remove</button></div><div class="grid2"><label>Language<input data-lang-field="name" value="${esc(l.name)}"></label><label>Level<select data-lang-field="level">${["Native","Fluent","Professional","Intermediate","Basic"].map(v=>`<option ${v===l.level?"selected":""}>${v}</option>`).join("")}</select></label></div></article>`).join("")}
function renderExtra(){
  $("additionalSections").innerHTML=state.activeExtra.map(key=>{
    const items=state.extra[key]||[];
    const singular={
      projects:"project",
      certifications:"certification",
      awards:"award",
      interests:"interest",
      references:"reference",
      portfolio:"portfolio item"
    }[key]||"item";

    return `
      <section class="extra-block" data-section-key="${key}">
        <div class="extra-section-head">
          <div>
            <p class="eyebrow">${labels[state.language][key].toUpperCase()}</p>
            <h3>${labels[state.language][key]}</h3>
          </div>
          <div class="extra-section-actions">
            <button type="button" class="btn soft small" data-add-extra="${key}">+ Add ${singular}</button>
            <button type="button" class="btn danger-outline small" data-remove-section="${key}">Hide section</button>
          </div>
        </div>

        <div class="extra-items">
          ${items.length
            ? items.map((it,index)=>`
              <article class="item-card extra-item-card" data-extra-id="${it.id}" data-extra-key="${key}">
                <div class="item-head">
                  <div>
                    <b>${labels[state.language][key]} ${index+1}</b>
                    <span class="muted">Shown on your CV when content is entered</span>
                  </div>
                  <button type="button" class="remove-item-button" data-remove-extra="${it.id}" data-key="${key}" title="Remove this ${singular}">Remove</button>
                </div>

                <div class="form-grid">
                  <label>
                    <span>Title</span>
                    <input data-extra-field="title" value="${esc(it.title||"")}" placeholder="${singular[0].toUpperCase()+singular.slice(1)} title">
                  </label>
                  <label>
                    <span>Subtitle</span>
                    <input data-extra-field="subtitle" value="${esc(it.subtitle||"")}" placeholder="Company, organisation or role">
                  </label>
                  <label>
                    <span>Date</span>
                    <input data-extra-field="date" value="${esc(it.date||"")}" placeholder="2024 or Jan 2024 – Present">
                  </label>
                  <label class="full">
                    <span>Description</span>
                    <textarea data-extra-field="description" rows="4" placeholder="Describe the work, result, achievement or context">${esc(it.description||"")}</textarea>
                  </label>
                </div>
              </article>`).join("")
            : `<div class="empty-extra-state">
                <b>No ${labels[state.language][key].toLowerCase()} added yet</b>
                <p>Add your first ${singular} to show this section on your CV.</p>
                <button type="button" class="btn primary small" data-add-extra="${key}">+ Add ${singular}</button>
              </div>`
          }
        </div>
      </section>`;
  }).join("");
}
function renderOrder(){
  const visibleOrder=state.order.filter(k=>!Object.keys(state.extra).includes(k)||state.activeExtra.includes(k));
  $("sectionOrder").innerHTML=visibleOrder.map((key,index)=>`
    <div draggable="true" data-order="${key}">
      <span class="order-drag" title="Drag to reorder">☰ ${labels[state.language][key]}</span>
      <span class="order-actions">
        <button type="button" data-order-up="${key}" ${index===0?"disabled":""} aria-label="Move ${labels[state.language][key]} up">↑</button>
        <button type="button" data-order-down="${key}" ${index===visibleOrder.length-1?"disabled":""} aria-label="Move ${labels[state.language][key]} down">↓</button>
        ${Object.keys(state.extra).includes(key)?`<button type="button" class="order-hide" data-order-remove="${key}" aria-label="Hide ${labels[state.language][key]} from CV">Hide</button>`:""}
      </span>
    </div>`).join("");
  bindOrderDrag();
}
function templateMiniature(slug){
  return `
    <span class="template-mini-window">
      <span class="resume template-${slug} template-mini-resume">
        <span class="resume-sidebar">
          <span class="resume-photo">AM</span>
          <span class="resume-section">
            <span class="mini-heading">Contact</span>
            <span class="mini-line side-wide"></span>
            <span class="mini-line side-medium"></span>
            <span class="mini-line side-short"></span>
          </span>
          <span class="resume-section">
            <span class="mini-heading">Skills</span>
            <span class="mini-chip"></span><span class="mini-chip"></span>
            <span class="mini-chip"></span>
          </span>
        </span>
        <span class="resume-main">
          <span class="resume-header">
            <span class="mini-name">Alex Morgan</span>
            <span class="mini-role">Product Designer</span>
          </span>
          <span class="resume-section">
            <span class="mini-heading">Profile</span>
            <span class="mini-line main-wide"></span>
            <span class="mini-line main-wide"></span>
            <span class="mini-line main-medium"></span>
          </span>
          <span class="resume-section">
            <span class="mini-heading">Experience</span>
            <span class="mini-job">Product Designer</span>
            <span class="mini-line main-wide"></span>
            <span class="mini-line main-wide"></span>
            <span class="mini-line main-medium"></span>
          </span>
          <span class="resume-section">
            <span class="mini-heading">Education</span>
            <span class="mini-job">Design Degree</span>
            <span class="mini-line main-wide"></span>
            <span class="mini-line main-medium"></span>
          </span>
        </span>
      </span>
    </span>`;
}
function renderTemplates(){
  $("templateChooser").innerHTML=templates.map(t=>`
    <button class="template-option ${state.template===t[0]?"active":""}" data-template="${t[0]}">
      ${templateMiniature(t[0])}
      <b>${t[1]}</b>
    </button>`).join("");
}
function applyDesign(){const r=$("resumePreview");r.className=`resume template-${state.template}`;r.style.setProperty("--accent",state.accent);r.style.setProperty("--font-size",state.fontSize+"px");r.style.setProperty("--line",state.lineSpacing);r.style.setProperty("--margin",state.margins+"px");r.style.fontFamily=state.font;r.style.transform=`scale(${state.zoom})`;$("zoomLabel").textContent=Math.round(state.zoom*100)+"%";$("fontSizeLabel").textContent=state.fontSize+" pt";$("lineSpacingLabel").textContent=state.lineSpacing;$("marginLabel").textContent=state.margins+" px"}
function updateSuggestedSkills(){const title=state.personal.jobTitle.toLowerCase();let pool=["Communication","Project Management","Problem Solving","Teamwork","Stakeholder Management"];if(title.includes("design"))pool.push("Figma","Prototyping","UX Research","Design Systems");if(title.includes("market"))pool.push("SEO","Google Analytics","Content Strategy","Paid Media");if(title.includes("develop")||title.includes("engineer"))pool.push("JavaScript","Git","APIs","Agile","Testing");if(title.includes("sales"))pool.push("CRM","Lead Generation","Negotiation","Account Management");$("suggestedSkills").innerHTML=[...new Set(pool)].filter(s=>!state.skills.includes(s)).slice(0,8).map(s=>`<button data-suggest="${s}">+ ${s}</button>`).join("")}
function commitVisibleOrder(visibleKeys){
  const visibleSet=new Set(visibleKeys);
  let cursor=0;
  state.order=state.order.map(key=>visibleSet.has(key)?visibleKeys[cursor++]:key);
}

function moveOrderItem(key,direction){
  const visible=state.order.filter(k=>!Object.keys(state.extra).includes(k)||state.activeExtra.includes(k));
  const index=visible.indexOf(key);
  const target=index+direction;
  if(index<0||target<0||target>=visible.length)return;
  [visible[index],visible[target]]=[visible[target],visible[index]];
  change(()=>commitVisibleOrder(visible));
  showToast(`${labels[state.language][key]} moved ${direction<0?"up":"down"}`);
}

function bindOrderDrag(){
  let dragged=null;
  document.querySelectorAll("#sectionOrder [data-order]").forEach(el=>{
    el.addEventListener("dragstart",event=>{
      dragged=el;
      el.classList.add("dragging");
      event.dataTransfer.effectAllowed="move";
      event.dataTransfer.setData("text/plain",el.dataset.order);
    });
    el.addEventListener("dragend",()=>{
      el.classList.remove("dragging");
      document.querySelectorAll("#sectionOrder [data-order]").forEach(x=>x.classList.remove("drag-over"));
      dragged=null;
    });
    el.addEventListener("dragover",event=>{
      event.preventDefault();
      if(dragged&&dragged!==el)el.classList.add("drag-over");
    });
    el.addEventListener("dragleave",()=>el.classList.remove("drag-over"));
    el.addEventListener("drop",event=>{
      event.preventDefault();
      el.classList.remove("drag-over");
      if(!dragged||dragged===el)return;
      const list=$("sectionOrder");
      const items=[...list.querySelectorAll("[data-order]")];
      const from=items.indexOf(dragged);
      const to=items.indexOf(el);
      if(from<to)el.after(dragged);else el.before(dragged);
      const visible=[...list.querySelectorAll("[data-order]")].map(x=>x.dataset.order);
      change(()=>commitVisibleOrder(visible));
      showToast("Resume order updated");
    });
  });
}
function generateSummary(){const role=state.personal.jobTitle||"professional",skills=state.skills.slice(0,3).join(", ");change(()=>state.summary=`Results-driven ${role.toLowerCase()} with experience in ${skills||"collaboration, problem solving and delivering high-quality work"}. Known for translating goals into practical outcomes, working effectively across teams and maintaining a strong focus on measurable impact.`);$("summaryText").value=state.summary;showToast("Professional summary generated")}
function improveExperience(id){const exp=state.experiences.find(x=>x.id===id);if(!exp)return;const raw=exp.description.trim()||"Supported daily responsibilities and worked with colleagues.";const role=exp.role||"team member";const options=[
`Delivered key responsibilities as ${role.toLowerCase()}, collaborating with colleagues to maintain quality, efficiency and a positive customer or stakeholder experience.`,
`Managed day-to-day tasks in a fast-paced environment, prioritising accuracy, communication and reliable execution while contributing to wider team goals.`,
`${raw.replace(/\.$/,"")}. Strengthened the impact by focusing on ownership, collaboration and measurable outcomes.`
];$("writingSuggestions").innerHTML=options.map((o,i)=>`<button class="writing-option" data-writing-index="${i}" data-exp="${id}">${esc(o)}</button>`).join("");openModal($("writingModal"))}
function atsAnalysis(){
 let metrics=[],recs=[],total=0;
 const add=(name,score,good,bad)=>{metrics.push([name,score]);total+=score;if(score>=8)recs.push(["good",good]);else recs.push(["warn",bad])};
 add("Contact",state.personal.email&&state.personal.phone?10:4,"Contact details are complete.","Add both email and phone number.");
 add("Summary",state.summary.length>=90&&state.summary.length<=500?10:5,"Summary length is strong.","Use a focused summary of roughly 90–500 characters.");
 add("Experience",state.experiences.length&&state.experiences.every(x=>x.description.length>55)?15:7,"Experience contains useful detail.","Strengthen each experience description.");
 add("Impact",state.experiences.some(x=>/\d|%|€|\$/.test(x.description))?15:5,"Measurable impact found.","Add numbers, percentages or outcomes.");
 add("Action verbs",state.experiences.some(x=>/^(led|managed|delivered|created|improved|increased|reduced|developed|coordinated)/i.test(x.description.trim()))?10:5,"Strong action verb found.","Start at least one description with a strong action verb.");
 add("Skills",state.skills.length>=5?10:5,"Skills coverage is solid.","Add at least five relevant skills.");
 add("Education",state.education.length?10:2,"Education section included.","Add education or relevant training.");
 add("Structure",state.template==="ats"||state.order.length>=5?10:7,"Section structure is readable.","Use a simpler section order.");
 add("Readability",state.summary.split(/\s+/).length<90?10:6,"Content is concise and readable.","Reduce long blocks of text.");
 const score=Math.min(100,total);$("atsScore").textContent=score;localStorage.setItem("cvcraft-last-ats",score);
 $("atsHeadline").textContent=score>=85?"Excellent foundation":score>=70?"Strong, with room to improve":"Needs more work";
 $("atsMetrics").innerHTML=metrics.map(m=>`<div class="ats-metric"><div class="ats-metric-head"><span>${m[0]}</span><b>${m[1]*10}%</b></div><i style="width:${m[1]*10}%"></i></div>`).join("");
 $("atsRecommendations").innerHTML=recs.map(r=>`<div class="recommendation ${r[0]}">${r[1]}</div>`).join("");openModal($("atsModal"))
}
function openModal(m){$("modalBackdrop").hidden=false;m.classList.add("open")}function closeModals(){$("modalBackdrop").hidden=true;document.querySelectorAll(".modal").forEach(m=>m.classList.remove("open"))}
function showToast(t){$("toast").textContent=t;$("toast").classList.add("show");clearTimeout(showToast.t);showToast.t=setTimeout(()=>$("toast").classList.remove("show"),2200)}
document.querySelectorAll(".toolrail button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".toolrail button").forEach(x=>x.classList.remove("active"));document.querySelectorAll(".tool-view").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.querySelector(`[data-view="${b.dataset.tool}"]`).classList.add("active")});
document.querySelectorAll(".accordion-head").forEach(h=>h.onclick=()=>{const a=h.parentElement;a.classList.toggle("open");h.querySelector("b").textContent=a.classList.contains("open")?"−":"+"});
$("documentTitle").oninput=e=>{state.title=e.target.value;autosave()};$("languageSelect").onchange=e=>change(()=>state.language=e.target.value);
Object.keys(state.personal).forEach(k=>$(k).oninput=e=>updateWithoutRebuild(()=>state.personal[k]=e.target.value));
$("summaryText").oninput=e=>updateWithoutRebuild(()=>state.summary=e.target.value);$("generateSummary").onclick=generateSummary;$("shortenSummary").onclick=()=>change(()=>{state.summary=state.summary.split(".").slice(0,2).join(".").trim()+'.';$("summaryText").value=state.summary});
$("addExperience").onclick=()=>change(()=>state.experiences.push({id:uid(),role:"",company:"",location:"",start:"",end:"",description:""}));$("addEducation").onclick=()=>change(()=>state.education.push({id:uid(),degree:"",school:"",location:"",start:"",end:"",description:""}));$("addLanguage").onclick=()=>change(()=>state.languages.push({id:uid(),name:"",level:"Intermediate"}));
$("skillInput").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();const v=e.target.value.trim();if(v&&!state.skills.includes(v)){change(()=>state.skills.push(v));e.target.value=""}}};
document.addEventListener("click",e=>{
 const remSkill=e.target.closest("[data-remove-skill]");if(remSkill)change(()=>state.skills.splice(+remSkill.dataset.removeSkill,1));
 const suggest=e.target.closest("[data-suggest]");if(suggest)change(()=>state.skills.push(suggest.dataset.suggest));
 const remExp=e.target.closest("[data-remove-exp]");if(remExp)change(()=>state.experiences=state.experiences.filter(x=>x.id!==remExp.dataset.removeExp));
 const remEdu=e.target.closest("[data-remove-edu]");if(remEdu)change(()=>state.education=state.education.filter(x=>x.id!==remEdu.dataset.removeEdu));
 const remLang=e.target.closest("[data-remove-lang]");if(remLang)change(()=>state.languages=state.languages.filter(x=>x.id!==remLang.dataset.removeLang));
 const improve=e.target.closest("[data-improve]");if(improve)improveExperience(improve.dataset.improve);
 const addSec=e.target.closest("[data-add-section]");
 if(addSec){
   const key=addSec.dataset.addSection;
   if(!state.activeExtra.includes(key)){
     change(()=>{
       state.activeExtra.push(key);
       if(!state.order.includes(key)){
         const skillsIndex=state.order.indexOf("skills");
         state.order.splice(skillsIndex >= 0 ? skillsIndex : state.order.length,0,key);
       }
       if(!Array.isArray(state.extra[key])) state.extra[key]=[];
       if(state.extra[key].length===0){
         state.extra[key].push({id:uid(),title:"",subtitle:"",date:"",description:""});
       }
     });
     setTimeout(()=>{
       const block=[...document.querySelectorAll(".extra-block")]
         .find(x=>x.dataset.sectionKey===key);
       block?.scrollIntoView({behavior:"smooth",block:"start"});
       block?.querySelector("input,textarea")?.focus();
     },100);
     showToast(`${labels[state.language][key]} shown on CV`);
   }else{
     const block=[...document.querySelectorAll(".extra-block")]
       .find(x=>x.dataset.sectionKey===key);
     block?.scrollIntoView({behavior:"smooth",block:"start"});
     showToast(`${labels[state.language][key]} is already shown`);
   }
 }
 const removeSec=e.target.closest("[data-remove-section]");
 if(removeSec){
   const key=removeSec.dataset.removeSection;
   change(()=>state.activeExtra=state.activeExtra.filter(x=>x!==key));
   showToast(`${labels[state.language][key]} hidden from CV`);
 }
 const orderRemove=e.target.closest("[data-order-remove]");
 if(orderRemove){
   const key=orderRemove.dataset.orderRemove;
   change(()=>state.activeExtra=state.activeExtra.filter(x=>x!==key));
   showToast(`${labels[state.language][key]} hidden from CV`);
 }
 const orderUp=e.target.closest("[data-order-up]");if(orderUp)moveOrderItem(orderUp.dataset.orderUp,-1);
 const orderDown=e.target.closest("[data-order-down]");if(orderDown)moveOrderItem(orderDown.dataset.orderDown,1);
 const addExtra=e.target.closest("[data-add-extra]");
 if(addExtra){
   const key=addExtra.dataset.addExtra;
   change(()=>state.extra[key].push({id:uid(),title:"",subtitle:"",date:"",description:""}));
   setTimeout(()=>{
     const cards=document.querySelectorAll(`.extra-item-card[data-extra-key="${key}"]`);
     const card=cards[cards.length-1];
     card?.scrollIntoView({behavior:"smooth",block:"center"});
     card?.querySelector("input")?.focus();
   },100);
   showToast(`New ${labels[state.language][key]} item added`);
 }
 const remExtra=e.target.closest("[data-remove-extra]");
 if(remExtra){
   const key=remExtra.dataset.key;
   const item=state.extra[key].find(x=>x.id===remExtra.dataset.removeExtra);
   const hasContent=item&&(item.title||item.subtitle||item.date||item.description);
   if(!hasContent||confirm("Remove this item?")){
     change(()=>state.extra[key]=state.extra[key].filter(x=>x.id!==remExtra.dataset.removeExtra));
     showToast("Item removed");
   }
 }
 const tpl=e.target.closest("[data-template]");if(tpl)change(()=>state.template=tpl.dataset.template);
 const writing=e.target.closest("[data-writing-index]");if(writing){const exp=state.experiences.find(x=>x.id===writing.dataset.exp);const text=writing.textContent;if(exp)change(()=>exp.description=text);closeModals();showToast("Stronger wording applied")}
});
function updateWithoutRebuild(mutator){
  mutator();
  renderPreview();
  renderCompletion();
  autosave();
}

$("experienceList").oninput=e=>{
  const card=e.target.closest("[data-exp-id]");
  const exp=card&&state.experiences.find(x=>x.id===card.dataset.expId);
  if(exp&&e.target.dataset.expField)updateWithoutRebuild(()=>exp[e.target.dataset.expField]=e.target.value);
};
$("educationList").oninput=e=>{
  const card=e.target.closest("[data-edu-id]");
  const ed=card&&state.education.find(x=>x.id===card.dataset.eduId);
  if(ed&&e.target.dataset.eduField)updateWithoutRebuild(()=>ed[e.target.dataset.eduField]=e.target.value);
};
$("languageList").oninput=e=>{
  const card=e.target.closest("[data-lang-id]");
  const language=card&&state.languages.find(x=>x.id===card.dataset.langId);
  if(language&&e.target.dataset.langField)updateWithoutRebuild(()=>language[e.target.dataset.langField]=e.target.value);
};
$("additionalSections").oninput=e=>{
  const card=e.target.closest("[data-extra-id]");
  if(!card)return;
  const item=state.extra[card.dataset.extraKey].find(x=>x.id===card.dataset.extraId);
  if(item&&e.target.dataset.extraField)updateWithoutRebuild(()=>item[e.target.dataset.extraField]=e.target.value);
};
$("photoInput").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>change(()=>state.photo=r.result);r.readAsDataURL(f)};$("removePhoto").onclick=()=>change(()=>state.photo="");
$("accentColor").oninput=e=>change(()=>state.accent=e.target.value);$("fontSelect").onchange=e=>change(()=>state.font=e.target.value);$("fontSize").oninput=e=>{state.fontSize=+e.target.value;applyDesign();autosave()};$("lineSpacing").oninput=e=>{state.lineSpacing=+e.target.value;applyDesign();autosave()};$("pageMargins").oninput=e=>{state.margins=+e.target.value;applyDesign();autosave()};
$("zoomIn").onclick=()=>{state.zoom=Math.min(1.2,state.zoom+.05);applyDesign()};$("zoomOut").onclick=()=>{state.zoom=Math.max(.55,state.zoom-.05);applyDesign()};
$("atsButton").onclick=atsAnalysis;$("undoButton").onclick=()=>{if(history.length){future.push(JSON.stringify(state));state=JSON.parse(history.pop());fillInputs();renderAll();autosave()}};$("redoButton").onclick=()=>{if(future.length){history.push(JSON.stringify(state));state=JSON.parse(future.pop());fillInputs();renderAll();autosave()}};
$("saveButton").onclick=()=>{localStorage.setItem("cvcraft-phase2-data",JSON.stringify(state));showToast("CV saved")};$("loadButton").onclick=()=>{const s=localStorage.getItem("cvcraft-phase2-data");if(s){state=JSON.parse(s);fillInputs();renderAll();showToast("Saved CV loaded")}};
$("exportData").onclick=()=>{const b=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="cvcraft-data.json";a.click()};
$("importData").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{state=JSON.parse(r.result);fillInputs();renderAll();autosave();showToast("CV data imported")}catch{showToast("Invalid file")}};r.readAsText(f)};
$("clearButton").onclick=()=>{if(confirm("Clear all CV data?")){state=structuredClone(defaultState);fillInputs();renderAll();autosave()}};

$("exportButton").onclick=()=>exportUnlocked?window.print():openModal($("paymentModal"));$("demoExport").onclick=()=>{exportUnlocked=true;closeModals();setTimeout(()=>window.print(),250)};
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=closeModals);$("modalBackdrop").onclick=closeModals;
fillInputs();renderAll();autosave();


// -------- Phase 4 validation, completion, onboarding and export polish --------
const validationRules = {
  firstName: v => v.trim().length >= 2 || "Enter at least 2 characters.",
  lastName: v => v.trim().length >= 2 || "Enter at least 2 characters.",
  jobTitle: v => v.trim().length >= 2 || "Add a clear professional title.",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email address.",
  phone: v => /^[+\d][\d\s().-]{6,}$/.test(v) || "Enter a valid phone number.",
  linkedin: v => !v || /^(https?:\/\/)?(www\.)?linkedin\.com\//i.test(v) || "Use a valid LinkedIn URL.",
  website: v => !v || /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}/i.test(v) || "Use a valid website URL."
};

function setValidation(id, result){
  const input=$(id);
  if(!input) return;
  const old=input.parentElement.querySelector(".validation-message");
  if(old) old.remove();
  input.classList.remove("field-invalid","field-valid");
  if(result===true){
    if(input.value.trim()) input.classList.add("field-valid");
    return;
  }
  input.classList.add("field-invalid");
  const msg=document.createElement("span");
  msg.className="validation-message";
  msg.textContent=result;
  input.parentElement.appendChild(msg);
}

function validateField(id){
  const rule=validationRules[id];
  if(!rule) return true;
  const result=rule($(id).value);
  setValidation(id,result);
  return result===true;
}

function validateAll(showMessages=false){
  let ok=true;
  Object.keys(validationRules).forEach(id=>{
    const valid=validationRules[id]($(id).value);
    if(valid!==true) ok=false;
    if(showMessages) setValidation(id,valid);
  });
  if(state.experiences.length===0 || !state.experiences.some(x=>x.role&&x.description)) ok=false;
  if(state.skills.length<3) ok=false;
  return ok;
}

Object.keys(validationRules).forEach(id=>{
  const el=$(id);
  if(el){
    el.addEventListener("blur",()=>validateField(id));
    el.addEventListener("input",()=>{ if(el.classList.contains("field-invalid")) validateField(id); });
  }
});

function calculateCompletion(){
  const checks=[
    !!(state.personal.firstName&&state.personal.lastName),
    !!state.personal.jobTitle,
    validationRules.email(state.personal.email)===true,
    validationRules.phone(state.personal.phone)===true,
    state.summary.trim().length>=80,
    state.experiences.some(x=>x.role&&x.company&&x.description.length>=40),
    state.education.some(x=>x.degree&&x.school),
    state.skills.length>=5,
    state.languages.length>=1,
    validateAll(false)
  ];
  return Math.round(checks.filter(Boolean).length/checks.length*100);
}

function renderCompletion(){
  const pct=calculateCompletion();
  const percent=$("completionPercent"),bar=$("completionBar"),hint=$("completionHint");
  if(percent) percent.textContent=pct+"%";
  if(bar) bar.style.width=pct+"%";
  if(hint){
    hint.textContent=pct===100
      ?"Your CV is ready for a final ATS check."
      : pct>=80
      ?"Almost ready. Review warnings and measurable results."
      :"Complete the key sections to strengthen your CV.";
  }
}

const originalRenderAll=renderAll;
renderAll=function(){
  originalRenderAll();
  renderCompletion();
};

function enhancedAtsAnalysis(){
  let score=0,metrics=[],recommendations=[];
  const metric=(name,points,max,good,bad)=>{
    score+=points;
    metrics.push({name,percent:Math.round(points/max*100)});
    recommendations.push({good:points/max>=.8,text:points/max>=.8?good:bad});
  };
  metric("Contact details",
    (state.personal.email?3:0)+(state.personal.phone?3:0)+(state.personal.location?2:0)+(state.personal.linkedin||state.personal.website?2:0),
    10,
    "Contact details are complete and recruiter-friendly.",
    "Complete email, phone, location and at least one professional link."
  );
  const summaryWords=state.summary.trim().split(/\s+/).filter(Boolean).length;
  metric("Professional summary",
    summaryWords>=25&&summaryWords<=85?10:summaryWords>=15?6:2,
    10,
    "Summary length and focus are strong.",
    "Aim for a focused summary of roughly 25–85 words."
  );
  const detailedExp=state.experiences.filter(x=>x.description.length>=55).length;
  metric("Experience detail",
    Math.min(15,detailedExp*8),
    15,
    "Experience entries contain useful detail.",
    "Add responsibilities and outcomes to every experience entry."
  );
  const measurable=state.experiences.filter(x=>/\d|%|€|\$|£/.test(x.description)).length;
  metric("Measurable impact",
    Math.min(15,measurable*8),
    15,
    "Measurable achievements make your impact clear.",
    "Add numbers, percentages, time saved or other measurable outcomes."
  );
  const verbs=/\b(led|managed|created|developed|improved|increased|reduced|delivered|coordinated|implemented|designed|launched|optimised|optimized)\b/i;
  const verbCount=state.experiences.filter(x=>verbs.test(x.description)).length;
  metric("Action verbs",
    Math.min(10,verbCount*6),
    10,
    "Strong action verbs are present.",
    "Use verbs such as Led, Improved, Created, Managed or Delivered."
  );
  metric("Skills",
    Math.min(10,state.skills.length*2),
    10,
    "Skills coverage is strong.",
    "Add at least five role-relevant skills."
  );
  metric("Education",
    state.education.some(x=>x.degree&&x.school)?10:2,
    10,
    "Education or training is included.",
    "Add education, training or relevant certifications."
  );
  const totalWords=(state.summary+" "+state.experiences.map(x=>x.description).join(" ")).split(/\s+/).filter(Boolean).length;
  metric("Readability",
    totalWords<900?10:totalWords<1200?7:4,
    10,
    "Content length is readable.",
    "Reduce long paragraphs and remove repeated information."
  );
  metric("Formatting",
    ["ats","modern","minimal","executive","tech","finance","medical","graduate","legal","harvard","luxury","creative"].includes(state.template)?10:6,
    10,
    "Template structure is consistent.",
    "Use a simpler template and section order."
  );
  const final=Math.min(100,score);
  $("atsScore").textContent=final;
  localStorage.setItem("cvcraft-last-ats",final);
  $("atsHeadline").textContent=final>=90?"Excellent and application-ready":final>=75?"Strong CV with a few improvements":final>=60?"Good foundation, but needs tailoring":"Important sections need improvement";
  $("atsMetrics").innerHTML=metrics.map(m=>`<div class="ats-metric"><div class="ats-metric-head"><span>${m.name}</span><b>${m.percent}%</b></div><i style="width:${m.percent}%"></i></div>`).join("");
  $("atsRecommendations").innerHTML=recommendations.map(r=>`<div class="recommendation ${r.good?"good":""}">${r.text}</div>`).join("");
  openModal($("atsModal"));
}
$("atsButton").onclick=enhancedAtsAnalysis;

function prepareExport(){
  const valid=validateAll(true);
  if(!valid){
    showToast("Complete the highlighted fields before export.");
    document.querySelector(".field-invalid")?.scrollIntoView({behavior:"smooth",block:"center"});
    return;
  }
  if(!exportUnlocked){
    openModal($("paymentModal"));
    return;
  }

  const loading=$("exportLoading");
  if(loading) loading.hidden=false;

  setTimeout(()=>{
    if(loading) loading.hidden=true;

    try{
      window.print();
    }catch(error){
      console.error("PDF export failed:",error);
      showToast("The print window could not be opened. Try Ctrl+P.");
    }
  },700);
}
$("exportButton").onclick=prepareExport;
$("demoExport").onclick=()=>{
  exportUnlocked=true;
  closeModals();
  showToast("Development export unlocked");
  setTimeout(prepareExport,300);
};

if(!localStorage.getItem("cvcraft-onboarding-seen")){
  $("onboarding").hidden=false;
}
$("startOnboarding").onclick=()=>{
  localStorage.setItem("cvcraft-onboarding-seen","1");
  $("onboarding").hidden=true;
};

document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="s"){e.preventDefault();localStorage.setItem("cvcraft-phase2-data",JSON.stringify(state));showToast("CV saved");}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&!e.shiftKey){e.preventDefault();$("undoButton").click();}
  if((e.ctrlKey||e.metaKey)&&(e.key.toLowerCase()==="y"||((e.shiftKey)&&e.key.toLowerCase()==="z"))){e.preventDefault();$("redoButton").click();}
});
renderCompletion();


// Phase 4.1 safety cleanup
function closeExportOverlay(){
  const loading=document.getElementById("exportLoading");
  if(loading) loading.hidden=true;
}
window.addEventListener("afterprint",closeExportOverlay);
window.addEventListener("focus",()=>{
  setTimeout(closeExportOverlay,200);
});
document.addEventListener("DOMContentLoaded",closeExportOverlay);
closeExportOverlay();
