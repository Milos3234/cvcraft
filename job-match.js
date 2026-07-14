
const $=id=>document.getElementById(id);
const stop=new Set("the and for with from this that your you are our will have has into role team work working be to of in on a an as is we it or at by".split(" "));
const important=["javascript","python","figma","design","research","analytics","seo","sales","crm","agile","scrum","leadership","communication","project","management","strategy","customer","marketing","finance","healthcare","sql","react","aws","excel","presentation","stakeholder","testing","prototype","content","campaign","data"];
function cvText(){const s=JSON.parse(localStorage.getItem("cvcraft-phase2-data")||"null");if(!s)return"";return JSON.stringify(s).toLowerCase()}
function extract(text){const words=(text.toLowerCase().match(/[a-zà-ÿ][a-zà-ÿ0-9+#.-]{2,}/g)||[]).filter(w=>!stop.has(w));const counts={};words.forEach(w=>counts[w]=(counts[w]||0)+1);return Object.entries(counts).filter(([w,c])=>c>=2||important.includes(w)).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,30)}
function analyse(){
 const text=$("vacancyText").value.trim();if(text.length<80)return showToast("Paste a longer vacancy description");
 const cv=cvText(),keys=extract(text),matched=keys.filter(k=>cv.includes(k)),missing=keys.filter(k=>!cv.includes(k)),score=Math.min(100,Math.round((matched.length/Math.max(1,keys.length))*85)+(cv?10:0));
 $("matchScore").textContent=score;$("matchHeadline").textContent=score>=80?"Strong match":score>=60?"Promising match":"More tailoring recommended";
 $("matchedKeywords").innerHTML=matched.map(k=>`<span>${k}</span>`).join("")||"<p class='muted'>No strong keyword matches yet.</p>";
 $("missingKeywords").innerHTML=missing.slice(0,15).map(k=>`<span>${k}</span>`).join("")||"<p class='muted'>No major missing keywords found.</p>";
 const advice=[];if(!cv)advice.push("Create or save a CV first so CVCraft can compare your content.");if(missing.length)advice.push(`Consider naturally adding relevant terms such as ${missing.slice(0,4).join(", ")}.`);if(!/\d|%/.test(cv))advice.push("Add measurable achievements to your experience.");if(score<70)advice.push("Adjust your professional summary to reflect the target role.");else advice.push("Your CV already reflects much of the vacancy language.");
 $("matchAdvice").innerHTML=advice.map(a=>`<div class="advice">${a}</div>`).join("");
 window.currentMatch={role:$("matchRole").value,company:$("matchCompany").value,score,matched,missing,date:new Date().toISOString()};
}
$("analyseButton").onclick=analyse;$("saveMatch").onclick=()=>{if(!window.currentMatch)return showToast("Run an analysis first");const list=JSON.parse(localStorage.getItem("cvcraft-job-matches")||"[]");list.unshift(window.currentMatch);localStorage.setItem("cvcraft-job-matches",JSON.stringify(list));showToast("Job match saved locally")};

const load=new URLSearchParams(location.search).get("load");if(load!==null){const item=JSON.parse(localStorage.getItem("cvcraft-job-matches")||"[]")[+load];if(item){$("matchRole").value=item.role||"";$("matchCompany").value=item.company||"";$("matchScore").textContent=item.score||0;$("matchHeadline").textContent=(item.score||0)>=80?"Strong match":(item.score||0)>=60?"Promising match":"More tailoring recommended";$("matchedKeywords").innerHTML=(item.matched||[]).map(k=>`<span>${k}</span>`).join("");$("missingKeywords").innerHTML=(item.missing||[]).map(k=>`<span>${k}</span>`).join("")}}

document.getElementById("vacancyText").addEventListener("input",e=>{
  const words=e.target.value.trim().split(/\s+/).filter(Boolean).length;
  e.target.title=`${words} words`;
});
