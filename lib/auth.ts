import {cookies} from 'next/headers'
import {createHmac,timingSafeEqual} from 'node:crypto'
export function igual(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y)}
export function firma(t:string){return createHmac('sha256',process.env.ADMIN_PASSWORD!).update('panel:'+t).digest('hex')}
export async function autorizado(){const [t,s]=((await cookies()).get('city_session')?.value||'').split('.');return !!process.env.ADMIN_PASSWORD&&Number(t)>Date.now()&&!!s&&igual(s,firma(t))}
