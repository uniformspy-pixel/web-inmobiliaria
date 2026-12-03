import {NextRequest,NextResponse} from 'next/server'
import {autorizado,firma,igual} from '../../../lib/auth'
import {cartera,guardar,registros,type Consulta} from '../../../lib/cartera'
import {randomUUID} from 'node:crypto'
export async function POST(req:NextRequest){
 const error=(msg:string,status=400)=>new Response(msg,{status})
 const origin=req.headers.get('origin')
 if(!origin||new URL(origin).host!==req.headers.get('host'))return error('Origen inválido',403)
 if(Number(req.headers.get('content-length'))>3300000)return error('Archivos demasiado grandes',413)
 const f=await req.formData(),val=(k:string,max=200)=>String(f.get(k)||'').trim().slice(0,max)
 const accion=val('accion'),id=val('id'),volver=(ruta:string)=>NextResponse.redirect(new URL(ruta,origin),303)
 if(accion==='entrar'){
 const secret=process.env.ADMIN_PASSWORD;if(!secret||!igual(val('clave'),secret))return error('Clave incorrecta',403)
 const t=String(Date.now()+8*3600000),res=volver('/panel');res.cookies.set('city_session',t+'.'+firma(t),{httpOnly:true,secure:!!process.env.VERCEL,sameSite:'strict',path:'/',maxAge:28800});return res}
 if(accion==='consulta'){
 const p=(await cartera()).find(x=>x.id===id),nombre=val('nombre',100),contacto=val('contacto',150),mensaje=val('mensaje',1200),visita=val('visita',10),ticket=val('ticket')
 if(!p||!nombre||!contacto||!mensaje||!/^([0-9a-f]{8}-[0-9a-f-]{27})$/.test(ticket)||(visita&&!/^\d{4}-\d{2}-\d{2}$/.test(visita)))return error('Revisá los datos de la solicitud')
 await guardar('consultas',{id:ticket,inmueble:id,nombre,contacto,mensaje,visita,fecha:new Date().toISOString()});return volver('/propiedades/'+id+'?ok=1')}
 if(!await autorizado())return error('Ingresá al panel',403)
 if(accion==='salir'){const r=volver('/panel');r.cookies.delete('city_session');return r}
 if(accion==='nota'){if(!val('texto',1600)||!(await registros<Consulta>('consultas')).some(c=>c.id===id))return error('Consulta inválida');await guardar('notas',{id:randomUUID(),consulta:id,texto:val('texto',1600),fecha:new Date().toISOString()});return volver('/panel')}
 if(accion!=='inmueble')return error('Acción inválida')
 const previo=id?(await cartera(true)).find(x=>x.id===id):undefined
 const estado=val('estado'),nombre=val('nombre'),zona=val('zona'),precio=val('precio'),descripcion=val('descripcion',3000)
 if((id&&!previo)||!nombre||!zona||!precio||!descripcion||!['Borrador','Publicado','Reservado','Vendido','Pausado'].includes(estado))return error('Revisá los campos')
 const fotos=[...(previo?.fotos||[])];let total=0
 for(const file of f.getAll('fotos')){if(typeof file==='string'||!file.size)continue;total+=file.size;if(total>2000000||fotos.length>=12||!['image/jpeg','image/png','image/webp'].includes(file.type))return error('Revisá el formato o tamaño de las fotos');fotos.push('data:'+file.type+';base64,'+Buffer.from(await file.arrayBuffer()).toString('base64'))}
 await guardar('inmuebles',{id:id||randomUUID(),nombre,zona,precio,descripcion,medidas:val('medidas'),fotos,estado});return volver('/panel')
}
