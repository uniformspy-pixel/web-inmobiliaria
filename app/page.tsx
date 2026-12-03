import Link from 'next/link'
import {cartera} from '../lib/cartera'
export const dynamic='force-dynamic'
export default async function Inicio({searchParams}:{searchParams:Promise<{q?:string}>}){
 const q=(await searchParams).q||'',items=(await cartera()).filter(p=>(p.nombre+' '+p.zona).toLowerCase().includes(q.toLowerCase()))
 return <><section className="hero"><div><small>ASESOR INMOBILIARIO</small><h1>Jorge Rodríguez</h1><p>Encontrá tu terreno en la zona de San Bernardino. Te acompaño desde la primera consulta hasta la visita.</p><a className="btn" href="#catalogo">Explorar propiedades ↓</a></div><img src="/fotos/jorge.webp" alt="Jorge Rodríguez"/></section><section id="catalogo"><h2>Propiedades en venta</h2><form action="/#catalogo"><label>Buscar por propiedad o zona <input name="q" defaultValue={q}/></label><button>Buscar</button></form><div className="grid">{items.map(p=><article key={p.id}><Link href={'/propiedades/'+p.id}>{p.fotos[0]&&<img src={p.fotos[0]} alt={p.nombre}/>}<div><small>{p.zona}</small><h2>{p.nombre}</h2><p>{p.medidas} · {p.estado}</p><b>{p.precio}</b><p>Ver ficha →</p></div></Link></article>)}</div>{!items.length&&<p>Sin coincidencias. <Link href="/">Ver todas</Link></p>}</section></>
}
