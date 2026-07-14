
const templates=[
["Modern","modern","modern","Balanced modern two-column layout"],
["Executive","executive","classic","Strong leadership-focused design"],
["ATS Simple","ats","ats","Clean single-column ATS layout"],
["Technology","tech","modern","Dark sidebar for technical profiles"],
["Finance","finance","classic","Conservative finance presentation"],
["Medical","medical","ats","Calm healthcare-focused layout"],
["Graduate","graduate","modern","Fresh early-career template"],
["Creative","creative","creative","Bold visual design for creative work"],
["Legal","legal","classic","Formal serif legal layout"],
["Harvard","harvard","ats","Academic-inspired structure"],
["Luxury","luxury","creative","Premium black, ivory and gold"],
["Minimal","minimal","ats","Lightweight and highly readable"],
["Corporate","corporate","classic","Structured corporate blue layout"],
["Professional","professional","classic","Reliable all-round business template"],
["Elegant","elegant","creative","Refined typography with soft accents"],
["Designer","designer","creative","Portfolio-forward visual template"],
["Startup","startup","modern","Energetic and modern startup layout"],
["Architect","architect","creative","Grid-based architectural design"],
["Academic","academic","ats","Research and education focused"],
["Sales","sales","modern","Results-driven sales layout"],
["Marketing","marketing","creative","Brand-focused modern layout"],
["Engineering","engineering","modern","Technical and structured layout"],
["Consulting","consulting","classic","Strategic consulting presentation"],
["Healthcare","healthcare","ats","Professional clinical layout"],
["Hospitality","hospitality","creative","Warm service-focused design"],
["Retail","retail","modern","Practical customer-facing layout"],
["Logistics","logistics","classic","Operational and efficient layout"],
["Government","government","classic","Formal public-sector style"],
["Monochrome","monochrome","ats","High-contrast black and white"],
["Editorial","editorial","creative","Magazine-inspired typographic layout"]
];
let filter="all";
function templateMiniature(slug){
  return `
    <div class="library-mini-window">
      <div class="library-mini-resume template-${slug}">
        <aside class="mini-resume-sidebar">
          <div class="mini-resume-photo">AM</div>
          <section class="mini-resume-section">
            <strong>Contact</strong>
            <i class="side-line wide"></i>
            <i class="side-line medium"></i>
            <i class="side-line short"></i>
          </section>
          <section class="mini-resume-section">
            <strong>Skills</strong>
            <span class="skill-pill"></span>
            <span class="skill-pill"></span>
            <span class="skill-pill"></span>
          </section>
        </aside>
        <main class="mini-resume-main">
          <header class="mini-resume-header">
            <b>Alex Morgan</b>
            <em>Product Designer</em>
          </header>
          <section class="mini-resume-section">
            <strong>Profile</strong>
            <i class="main-line wide"></i>
            <i class="main-line wide"></i>
            <i class="main-line medium"></i>
          </section>
          <section class="mini-resume-section">
            <strong>Experience</strong>
            <span class="mini-job">Product Designer</span>
            <i class="main-line wide"></i>
            <i class="main-line wide"></i>
            <i class="main-line medium"></i>
          </section>
          <section class="mini-resume-section">
            <strong>Education</strong>
            <span class="mini-job">Design Degree</span>
            <i class="main-line wide"></i>
            <i class="main-line medium"></i>
          </section>
        </main>
      </div>
    </div>`;
}

function render(){
  document.getElementById("templateGrid").innerHTML=templates
    .filter(t=>filter==="all"||t[2]===filter)
    .map(t=>`
      <article class="tpl card">
        ${templateMiniature(t[1])}
        <div class="tpl-info">
          <h3>${t[0]}</h3>
          <p>${t[3]}</p>
          <a class="btn primary" href="builder.html?template=${t[1]}">Use template</a>
        </div>
      </article>`).join("");
}

document.querySelectorAll(".template-filters button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".template-filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");filter=b.dataset.filter;render()});render();
