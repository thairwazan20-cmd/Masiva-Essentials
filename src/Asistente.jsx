import {useState} from "react";
import {FaRobot,FaWhatsapp} from "react-icons/fa6";
import {D,wa,norm,txt} from "./data.js";

const VACIAS=["algo","quiero","perfume","para","tiene","tienes","busco","aroma"];
function responder(t){
  const q=norm(t);
  if(/precio|cuanto|cuesta|stock|envio|delivery|pago/.test(q))return{t:"Precios, stock, pago y envío se confirman por WhatsApp.",wa:t};
  if(/^(hola|buenas)/.test(q))return{t:"¡Hola! Dime un aroma, una nota, una ocasión o un perfume que te guste."};
  let r=D.filter(p=>q.includes(norm(p.n))||q.includes(norm(p.r)));
  if(!r.length){
    const k=/verano|calor|playa|dia|oficina|trabajo/.test(q)?["fresco","citrico","acuatico"]:/noche|fiesta|cita|invierno|frio/.test(q)?["dulce","ambarado","especiado"]:q.split(/\W+/).filter(w=>w.length>3&&!VACIAS.includes(w));
    r=D.map(p=>[p,k.filter(w=>txt(p).includes(w)).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  }
  return r.length?{t:"Te pueden gustar:",r:r.slice(0,4)}:{t:"No encontré eso.",wa:t};
}

export default function Asistente({ver}){
  const [abierto,setAbierto]=useState(false),[q,setQ]=useState("");
  const [log,setLog]=useState([{t:"Hola, soy el asistente de Masiva. ¿Qué aroma buscas?"}]);
  const preguntar=t=>{if(t.trim()){setLog(l=>[...l,{t,yo:true},responder(t)]);setQ("")}};
  return <>
    <div className="fl"><button className="btn" id="ab" onClick={()=>setAbierto(true)}><FaRobot/>Asistente</button>
      <a className="btn" id="wf" target="_blank" rel="noopener" href={wa("Hola Masiva Essentials, quiero consultar sobre un perfume.")}><FaWhatsapp/>WhatsApp</a></div>
    {abierto&&<div id="chat" role="dialog" aria-label="Asistente">
      <div><b><FaRobot/> Asistente Masiva</b> <button className="btn o" onClick={()=>setAbierto(false)}>Cerrar</button></div>
      <div id="log" aria-live="polite" ref={e=>{if(e)e.scrollTop=e.scrollHeight}}>{log.map((m,i)=><p key={i} className={m.yo?"yo":""}>{m.t} {m.r?.map(p=><button key={p.i} className="btn o" onClick={()=>ver(p)}>{p.n}</button>)}{m.wa&&<a href={wa(m.wa)} target="_blank" rel="noopener">Abrir WhatsApp</a>}</p>)}</div>
      <div className="barra">{["Algo fresco para el día","Para una cita de noche","Similar a Sauvage"].map(t=><button key={t} onClick={()=>preguntar(t)}>{t}</button>)}</div>
      <form onSubmit={e=>{e.preventDefault();preguntar(q)}}><input id="q" value={q} onChange={e=>setQ(e.target.value)} placeholder="Ej: algo fresco" aria-label="Tu pregunta"/><button className="btn">Enviar</button></form>
    </div>}
  </>;
}
