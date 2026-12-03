# Jorge Rodríguez · RE/MAX City
Aplicación Next.js con App Router y TypeScript. Node 22 o 24. Ejecutar npm ci, copiar .env.example a .env.local y configurar ADMIN_PASSWORD con una clave aleatoria larga. Iniciar con npm run dev. Para producción ejecutar npm run build y npm start. Comprobar tipos con npm run check.

## Administración
Ingresar en /panel. Agregar una propiedad, completar sus datos, elegir fotos y guardar como Borrador o Publicado. Abrir una ficha para copiar su dirección. En el panel se puede modificar la propiedad, cambiar su estado, ver solicitudes y registrar seguimiento. El informe por propiedad se imprime o guarda como PDF desde el navegador. Las solicitudes de visita requieren confirmación personal. WhatsApp abre el chat del asesor.

## Datos y despliegue
En local, el adaptador escribe registros JSON en .cartera. En Vercel conectar un almacén Blob privado mediante BLOB_READ_WRITE_TOKEN y configurar ADMIN_PASSWORD en el proyecto. Los datos iniciales están en lib/cartera.ts. Registros y cambios se guardan como objetos privados por ID. Para respaldar, exportar el contenido del almacén privado a una ubicación restringida y conservar las claves de objeto para restaurar. Nunca subir respaldos al repositorio. El consumo de Blob y Vercel depende del plan y del tráfico.
Importar el repositorio GitHub en Vercel con framework Next.js, directorio raíz predeterminado. El formulario registra consultas y fechas preferidas. El panel usa una cuenta de asesor. Calendar corresponde a una fase posterior.

## Asistente comercial
El componente app/asistente.tsx ofrece un cuestionario guiado (sin API generativa) y consulta /api/catalogo, que devuelve únicamente campos públicos de inmuebles publicados. La versión inicial considera el catálogo como terrenos en venta; no interpreta otros tipos ni alquileres hasta que el modelo de datos incorpore esos campos. Compara presupuestos solo en la moneda indicada, sin estimar precios ni conversiones. WhatsApp abre un mensaje para revisión y envío voluntario. No guarda datos de la conversación. El asistente no aparece en /panel.
