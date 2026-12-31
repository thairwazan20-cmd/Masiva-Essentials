import {useEffect,useRef,useState} from "react";
import {FaWhatsapp,FaInstagram,FaTiktok} from "react-icons/fa6";
import {D,wa,norm,txt} from "./data.js";
import Asistente from "./Asistente.jsx";
import Cursor from "./Cursor.jsx";

const AROMAS=["Fresco","Dulce","Cítrico","Acuático","Amaderado","Especiado","Ambarado","Frutal","Aromático"];
const FAQ=[["¿Cuánto cuesta cada perfume?","Escríbenos por WhatsApp y te damos el precio y el stock del momento."],
["¿Qué es un dupe o referencia olfativa?","Un perfume con un aroma parecido al de otro conocido. No es el mismo producto ni una equivalencia oficial."],
["¿Cómo hago un pedido?","Agrega perfumes a tu lista y envíala por WhatsApp. Ahí coordinamos pago y entrega."]];
const Logo=()=><span className="marca" role="img" aria-label="Masiva Essentials"/>;

function leer(){try{return JSON.parse(localStorage.getItem("ml"))||[]}catch{return[]}}

export default function App(){
  const [q,setQ]=useState(""),[marca,setMarca]=useState(""),[aroma,setAroma]=useState("");
  const [lista,setLista]=useState(leer),[solo,setSolo]=useState(false);
  const [sel,setSel]=useState(null),[cargando,setCargando]=useState(true);
  const dlg=useRef(null);
  const vistos=D.filter(p=>txt(p).includes(norm(q))&&(!marca||p.m===marca)&&norm(p.f).includes(norm(aroma))&&(!solo||lista.includes(p.i)));

  useEffect(()=>{const t=setTimeout(()=>setCargando(false),1500);return()=>clearTimeout(t)},[]);
  useEffect(()=>{try{localStorage.setItem("ml",JSON.stringify(lista))}catch{}},[lista]);
  useEffect(()=>{if(sel)dlg.current.showModal()},[sel]);
  useEffect(()=>{
    const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("v")));
    document.querySelectorAll(".p").forEach(e=>io.observe(e));
    return()=>io.disconnect();
  });
  const alternar=i=>setLista(l=>l.includes(i)?l.filter(x=>x!==i):[...l,i]);
  const filtrar=set=>e=>{setSolo(false);set(e.target.value)};

  return <>
    <div id="load" className={cargando?"":"fuera"} aria-hidden="true"><Logo/><i/></div>
    <Cursor/>
    <div className="cinta"><span>Perfumes árabes originales. Catálogo caballero, enero 2027. Consulta precios y stock por WhatsApp +51 968 694 644</span></div>
    <header><nav className="w"><a className="logo" href="#top"><Logo/></a><div><a href="#catalogo">Catálogo</a><a href="#faq">Preguntas</a><a href="#catalogo" onClick={()=>setSolo(!solo)}>Mi lista (<b>{lista.length}</b>)</a></div></nav></header>
    <main id="top">
      <section className="w hero"><h1>MASIVA ESSENTIALS</h1><p>39 fragancias árabes seleccionadas para caballero.</p><a className="btn" href="#catalogo">Ver catálogo</a>
        <div className="vitrina">{[13,2,17,7].map(i=><img key={i} src={`/img/${i}.webp`} alt={D[i].n}/>)}</div></section>
      <section className="w" id="catalogo"><h2>Catálogo</h2>
        <div className="barra">
          <input type="search" value={q} onChange={filtrar(setQ)} placeholder="Buscar nombre, nota o referencia" aria-label="Buscar"/>
          <select value={marca} onChange={filtrar(setMarca)} aria-label="Marca"><option value="">Todas las marcas</option>{[...new Set(D.map(p=>p.m))].map(m=><option key={m}>{m}</option>)}</select>
          <select value={aroma} onChange={filtrar(setAroma)} aria-label="Aroma"><option value="">Todos los aromas</option>{AROMAS.map(a=><option key={a}>{a}</option>)}</select>
        </div>
        <p aria-live="polite">{solo&&"Tu lista: "}{vistos.length} perfumes</p>
        {lista.length>0&&<p><a className="btn" target="_blank" rel="noopener" href={wa("Hola Masiva Essentials, quiero consultar precio y stock de:\n"+lista.map(i=>`- ${D[i].m} ${D[i].n}`).join("\n"))}>Consultar mi lista por WhatsApp</a></p>}
        <div className="grid">{vistos.map(p=><article className="p" key={p.i}>
          <img src={`/img/${p.i}.webp`} alt={`${p.m} ${p.n}`} loading="lazy"/><p>{p.m}, {p.ml} ml</p><h3>{p.n}</h3><p>Referencia: {p.r}</p>
          <div><button className="btn o" onClick={()=>setSel(p)}>Ver notas</button><button className="btn" onClick={()=>alternar(p.i)}>{lista.includes(p.i)?"Quitar":"Agregar"}</button></div>
        </article>)}</div>
        <p><small>Comparaciones olfativas orientativas; no son equivalencias oficiales.</small></p>
      </section>
      <section className="w" id="faq"><h2>Preguntas frecuentes</h2>{FAQ.map(([p,r])=><details key={p}><summary>{p}</summary><p>{r}</p></details>)}</section>
    </main>
    <footer><Logo/><div className="redes">
      {[["WhatsApp","https://wa.me/51968694644",FaWhatsapp],["Instagram","https://www.instagram.com/masiva.essentials/",FaInstagram],["TikTok","https://www.tiktok.com/@masiva.essentials",FaTiktok]].map(([n,u,I])=><a key={n} href={u} target="_blank" rel="noopener" aria-label={n}><I/></a>)}
    </div>@masiva.essentials<br/>WhatsApp: +51 968 694 644</footer>
    <Asistente ver={setSel}/>
    {sel&&<dialog ref={dlg} onClose={()=>setSel(null)}>
      <img src={`/img/${sel.i}.webp`} alt=""/><h2>{sel.n}</h2><p>{sel.m}, Eau de {sel.i===3?"Toilette":"Parfum"}, {sel.ml} ml<br/>{sel.f}</p>
      <p><b>Salida:</b> {sel.sa}<br/><b>Corazón:</b> {sel.co}<br/><b>Fondo:</b> {sel.fo}<br/><b>Referencia:</b> {sel.r}</p>
      <a className="btn" target="_blank" rel="noopener" href={wa(`Hola, quiero consultar por ${sel.m} ${sel.n}`)}>Consultar por WhatsApp</a> <button className="btn o" onClick={()=>dlg.current.close()}>Cerrar</button>
    </dialog>}
  </>;
}
