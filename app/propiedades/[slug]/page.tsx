import {cartera} from '../../../lib/cartera'
import {notFound} from 'next/navigation'
import {randomUUID} from 'node:crypto'
export const dynamic='force-dynamic'
export default async function Ficha({params,searchParams}:{params:Promise<{slug:string}>,searchParams:Promise<{ok?:string}>}){
 const {slug}=await params,p=(await cartera()).find(x=>x.id===slug);if(!p)notFound()
 return <><small>{p.zona}</small><h1>{p.nombre}</h1><p>{p.medidas} · {p.estado}</p><h2>{p.precio}</h2><p>{p.descripcion}</p><div className="galeria">{p.fotos.map((src,i)=><img key={i} src={src} alt={p.nombre+' · fotografía '+(i+1)}/>)}</div><section><h2>Consultá por esta propiedad</h2><a className="btn" href={'https://wa.me/595976187810?text='+encodeURIComponent('Hola Jorge, me interesa '+p.nombre+'.')}>Consultar por WhatsApp</a>{(await searchParams).ok&&<p role="status">Solicitud recibida. Jorge se pondrá en contacto contigo.</p>}<form action="/api/accion" method="post"><input type="hidden" name="accion" value="consulta"/><input type="hidden" name="id" value={p.id}/><input type="hidden" name="ticket" value={randomUUID()}/><label>Nombre<input required name="nombre" maxLength={100}/></label><label>Teléfono o correo<input required name="contacto" maxLength={150}/></label><label>Tu consulta<textarea required name="mensaje" maxLength={1200}/></label><label>Fecha preferida para visitar (opcional)<input type="date" name="visita"/></label><small>Jorge confirmará la disponibilidad del horario.</small><button>Enviar solicitud</button></form></section></>
}
