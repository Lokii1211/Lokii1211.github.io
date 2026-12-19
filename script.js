(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Scroll progress */
var bar=document.getElementById("progress");
function onScroll(){var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max)*100:0)+"%";}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
/* Reveal on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el,i){el.style.transitionDelay=(i%3)*0.08+"s";io.observe(el);});
/* Counters */
var cio=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;cio.unobserve(e.target);
  var el=e.target,to=parseFloat(el.dataset.to),dec=parseInt(el.dataset.dec||"0",10),t0=null;
  if(reduced){el.textContent=to.toFixed(dec);return;}
  function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);var ease=1-Math.pow(1-p,3);el.textContent=(to*ease).toFixed(dec);if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
});},{threshold:.5});
document.querySelectorAll(".count").forEach(function(el){cio.observe(el);});
/* Rotating pitch */
var words=["LLM apps in production","RAG that answers from your data","AI agents that do the work","WhatsApp AI for Bharat users","ads that turn into sales","systems customers pay for"];
var rot=document.getElementById("rotate"),wi=0;
if(rot&&!reduced){setInterval(function(){rot.style.opacity=0;setTimeout(function(){wi=(wi+1)%words.length;rot.textContent=words[wi];rot.style.opacity=1;},300);},2600);rot.style.transition="opacity .3s";}
/* Marquee */
var items=["LLM APPS","RAG","AI AGENTS","LANGCHAIN","LANGGRAPH","N8N","PYTHON","FASTAPI","PGVECTOR","META ADS","GOOGLE ADS","WHATSAPP BUSINESS","CRM","FORWARD DEPLOYED ENGINEERING"];
var track=document.getElementById("marquee");
if(track){var html=items.map(function(s){return "<span>"+s+" <b>✦</b></span>";}).join("");track.innerHTML=html+html;}
/* Card glow follows cursor + tilt */
if(!reduced&&window.matchMedia("(hover:hover)").matches){
  document.querySelectorAll(".card").forEach(function(card){
    card.addEventListener("pointermove",function(e){var r=card.getBoundingClientRect();card.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");card.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");});
  });
  document.querySelectorAll(".tilt").forEach(function(el){
    el.addEventListener("pointermove",function(e){var r=el.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform="perspective(900px) rotateY("+(x*6)+"deg) rotateX("+(-y*6)+"deg) translateY(-3px)";});
    el.addEventListener("pointerleave",function(){el.style.transform="";});
  });
  document.querySelectorAll(".magnetic").forEach(function(el){
    el.addEventListener("pointermove",function(e){var r=el.getBoundingClientRect();el.style.transform="translate("+((e.clientX-r.left-r.width/2)*.12)+"px,"+((e.clientY-r.top-r.height/2)*.22)+"px)";});
    el.addEventListener("pointerleave",function(){el.style.transform="";});
  });
}
})();
/* Parallax orbs + hero float */
(function(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var orbs=document.querySelectorAll(".orb"),hero=document.querySelector(".hero-card");
window.addEventListener("scroll",function(){var y=window.scrollY;orbs.forEach(function(o,i){o.style.translate="0 "+(y*(0.04+i*0.03))+"px";});},{passive:true});
if(hero){hero.animate([{transform:"translateY(0)"},{transform:"translateY(-10px)"},{transform:"translateY(0)"}],{duration:5200,iterations:Infinity,easing:"ease-in-out"});}
})();
