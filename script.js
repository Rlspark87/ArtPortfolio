document.getElementById("year")?.replaceChildren(document.createTextNode(new Date().getFullYear()));
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".site-header nav");
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");menuButton.textContent=open?"×":"☰";});

const lightbox=document.querySelector(".lightbox");
if(lightbox){
 const buttons=[...document.querySelectorAll(".art-open")];
 const image=lightbox.querySelector("figure img");
 const title=lightbox.querySelector("figcaption strong");
 const description=lightbox.querySelector("figcaption span");
 let current=0;
 function show(index){current=(index+buttons.length)%buttons.length;const b=buttons[current];image.src=b.querySelector("img").src;image.alt=b.querySelector("img").alt;title.textContent=b.dataset.title;description.textContent=b.dataset.desc;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
 function close(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");document.body.style.overflow="";}
 buttons.forEach((b,i)=>b.addEventListener("click",()=>show(i)));
 lightbox.querySelector(".lightbox-close").addEventListener("click",close);
 lightbox.querySelector(".lightbox-prev").addEventListener("click",()=>show(current-1));
 lightbox.querySelector(".lightbox-next").addEventListener("click",()=>show(current+1));
 lightbox.addEventListener("click",e=>{if(e.target===lightbox)close();});
 document.addEventListener("keydown",e=>{if(!lightbox.classList.contains("open"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(current-1);if(e.key==="ArrowRight")show(current+1);});
}
