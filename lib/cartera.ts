import {get,put,list} from '@vercel/blob'
import {mkdir,readdir,readFile,writeFile,rename} from 'node:fs/promises'
import path from 'node:path'
import {randomUUID} from 'node:crypto'
export type Inmueble={id:string,nombre:string,zona:string,precio:string,medidas:string,descripcion:string,fotos:string[],estado:string}
export type Consulta={id:string,inmueble:string,nombre:string,contacto:string,mensaje:string,visita:string,fecha:string}
export type Nota={id:string,consulta:string,texto:string,fecha:string}
const base:Inmueble[]=[
 {id:'alta-pietra',nombre:'Alta Pietra',zona:'Zona San Bernardino · Cordillera',precio:'Precio a consultar',medidas:'583 m²',descripcion:'Lote 4 de la manzana C, con 13,04 m de frente y un entorno arbolado en la zona del lago Ypacaraí.',fotos:['alta-portada','alta-medidas','alta-entorno','alta-mapa'],estado:'Publicado'},
 {id:'terrazas-del-lago',nombre:'Terrazas del Lago',zona:'Santa Librada · San Bernardino',precio:'G. 285.000.000',medidas:'12 × 30 m según la imagen',descripcion:'Sobre Dr. Federico Chávez, km 55. Piscina, pádel y fútbol en el condominio. El aviso indica 368 m² y la imagen muestra 12 × 30 m. Superficie oficial a confirmar.',fotos:['terrazas-portada','terrazas-medidas','terrazas-padel','terrazas-futbol'],estado:'Publicado'}
].map(p=>({...p,fotos:p.fotos.map(f=>'/fotos/'+f+'.webp')}))
type Grupo='inmuebles'|'consultas'|'notas'
function local(){if(process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN)throw Error('Falta conectar almacenamiento');return !process.env.BLOB_READ_WRITE_TOKEN}
export async function guardar<T extends {id:string}>(grupo:Grupo,obj:T){
 const file=grupo+'/'+obj.id+'.json', data=JSON.stringify(obj)
 if(!local()){await put(file,data,{access:'private',allowOverwrite:grupo==='inmuebles',addRandomSuffix:false});return}
 const dest=path.join('.cartera',file),tmp=dest+randomUUID()
 await mkdir(path.dirname(dest),{recursive:true});await writeFile(tmp,data);await rename(tmp,dest)
}
export async function registros<T>(grupo:Grupo):Promise<T[]>{
 if(local()){const dir=path.join('.cartera',grupo);await mkdir(dir,{recursive:true});return Promise.all((await readdir(dir)).filter(n=>n.endsWith('.json')).map(async n=>JSON.parse(await readFile(path.join(dir,n),'utf8'))))}
 const all:T[]=[];let cursor:string|undefined
 do{const page=await list({prefix:grupo+'/',cursor});for(const b of page.blobs){const f=await get(b.pathname,{access:'private',useCache:false});if(f?.stream)all.push(await new Response(f.stream).json())}cursor=page.hasMore?page.cursor:undefined}while(cursor)
 return all
}
export async function cartera(privado=false){
 const m=new Map(base.map(p=>[p.id,p]));for(const p of await registros<Inmueble>('inmuebles'))m.set(p.id,p)
 return [...m.values()].filter(p=>privado||['Publicado','Reservado','Vendido'].includes(p.estado))
}
