import {cartera} from '../../../lib/cartera'
export const dynamic='force-dynamic'
export async function GET(){try{const items=(await cartera()).filter(p=>p.estado==='Publicado').map(({id,nombre,zona,precio,medidas,estado})=>({id,nombre,zona,precio,medidas,estado}));return Response.json(items,{headers:{'Cache-Control':'no-store'}})}catch{return Response.json({error:'Catálogo no disponible'},{status:503})}}
