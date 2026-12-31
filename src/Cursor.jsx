import {useEffect} from "react";

// Cursor con forma de frasco de perfume (solo con mouse)
export default function Cursor(){
  useEffect(()=>{
    const crear=id=>{const e=document.createElement("div");e.id=id;e.className="cur";document.body.append(e);return e};
    if(matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches){
const r=document.documentElement,a=crear("c1"),b=crear("c2");let x=-99,y=-99,u=x,v=y;
addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;r.classList.add("fino");x=e.clientX;y=e.clientY;
const d=document.querySelector("dialog[open]"),h=d||document.body;if(a.parentNode!==h)h.append(a,b);
b.classList.toggle("on",!!e.target.closest("a,button,summary,.p"))});
addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;const h=document.querySelector("dialog[open]")||document.body;for(let i=0;i<14;i++){const g=document.createElement("span");g.className="gota";g.style.left=e.clientX+"px";g.style.top=e.clientY+"px";h.append(g);const an=Math.PI+(Math.random()-.3)*1.3,l=25+Math.random()*45;g.animate([{opacity:1},{opacity:0,transform:`translate(${Math.cos(an)*l}px,${Math.sin(an)*l}px) scale(.3)`}],{duration:600,easing:"ease-out"}).onfinish=()=>g.remove()}});
(function f(){u+=(x-u)*.18;v+=(y-v)*.18;a.style.transform=`translate(${x}px,${y}px)`;b.style.transform=`translate(${u}px,${v}px)`;requestAnimationFrame(f)})()}
  },[]);
  return null;
}
