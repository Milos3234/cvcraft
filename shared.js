
document.querySelectorAll("#year").forEach(el=>el.textContent=new Date().getFullYear());
const theme=document.getElementById("themeToggle");if(theme&&!theme.dataset.bound){theme.dataset.bound=1}
function showToast(message){const t=document.getElementById("toast");if(!t)return;t.textContent=message;t.classList.add("show");clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}


// Phase 4.3 — central, persistent theme handling for every page.
(function initCVCraftTheme(){
  const STORAGE_KEY="cvcraft-theme";
  const savedTheme=localStorage.getItem(STORAGE_KEY);

  if(savedTheme==="dark"){
    document.body.classList.add("dark");
  }

  function syncThemeButtons(){
    const dark=document.body.classList.contains("dark");
    document.querySelectorAll("#themeToggle, [data-theme-toggle]").forEach(button=>{
      button.textContent=dark ? "Light mode" : "Dark mode";
      button.setAttribute("aria-pressed",String(dark));
    });
  }

  function toggleTheme(event){
    if(event) event.preventDefault();
    const dark=document.body.classList.toggle("dark");
    localStorage.setItem(STORAGE_KEY,dark ? "dark" : "light");
    syncThemeButtons();
  }

  document.addEventListener("click",event=>{
    const button=event.target.closest("#themeToggle, [data-theme-toggle]");
    if(button) toggleTheme(event);
  });

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",syncThemeButtons);
  }else{
    syncThemeButtons();
  }

  window.CVCraftTheme={toggle:toggleTheme,sync:syncThemeButtons};
})();


// Phase 4.8 — premium reveal animations.
(function initRevealAnimations(){
  function start(){
    const elements=document.querySelectorAll(".reveal");
    if(!("IntersectionObserver" in window)){
      elements.forEach(el=>el.classList.add("visible"));
      return;
    }
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12,rootMargin:"0px 0px -40px 0px"});
    elements.forEach(el=>observer.observe(el));
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",start);
  else start();
})();
