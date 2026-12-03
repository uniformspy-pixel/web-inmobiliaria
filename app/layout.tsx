import './style.css'
import './asistente.css'
import Asistente from './asistente'
import Link from 'next/link'
export const metadata={title:'Jorge Rodríguez | RE/MAX City',description:'Terrenos y propiedades en Paraguay. Consultas y visitas con Jorge Rodríguez.'}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="es-PY"><body><header><Link href="/"><b>RE<span>/</span>MAX</b> City</Link><Link href="/#catalogo">Propiedades</Link></header><main>{children}</main><footer>Jorge Rodríguez · RE/MAX City · 0976 187 810 <Link href="/panel">Administrar</Link></footer><Asistente/></body></html>}
