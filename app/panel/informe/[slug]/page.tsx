import {autorizado} from '../../../../lib/auth'
import {cartera,registros,type Consulta,type Nota} from '../../../../lib/cartera'
import {notFound,redirect} from 'next/navigation'
import Print from './print'
export default async function Informe({params}:{params:Promise<{slug:string}>}){if(!await autorizado())redirect('/panel');const {slug}=await params,p=(await cartera(true)).find(x=>x.id===slug);if(!p)notFound();const cs=(await registros<Consulta>('consultas')).filter(c=>c.inmueble===p.id),ids=new Set(cs.map(c=>c.id)),ns=(await registros<Nota>('notas')).filter(n=>ids.has(n.consulta));return <><small>INFORME PARA EL PROPIETARIO</small><h1>{p.nombre}</h1><p>Actividad acumulada al {new Date().toLocaleDateString('es-PY',{timeZone:'America/Asuncion'})}</p><p>{p.zona} · {p.estado}</p><h2>Actividad comercial</h2><p>Consultas recibidas: {cs.length}</p><p>Solicitudes de visita: {cs.filter(c=>c.visita).length}</p><p>Acciones de seguimiento registradas: {ns.length}</p><Print/></>}
