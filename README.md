# Bowiliño Navidad con favoritos en la nube

La tienda Bowiliño conserva su diseño y catálogo. El corazón de cada producto ahora guarda o quita el favorito en un microservicio Cloudflare Worker; la lista se almacena en Cloudflare D1 y se recupera al abrir o recargar la página.

La tienda incluye un botón **Favoritos** con contador, una vista para revisar los productos guardados y un indicador de sincronización. Cada navegador recibe un identificador aleatorio anónimo; no se recopilan nombres ni correos. Los favoritos se sincronizan en el mismo navegador/dispositivo.

## Componentes

- Sitio estático servido por el Worker desde `site/`.
- API: `GET /api/favoritos?clienteId=...`, `POST /api/favoritos` y `DELETE /api/favoritos`.
- Base D1: `bowilino-navidad-db`, tabla `favoritos`.
- Estado: `GET /health`.

## Desarrollo local

1. Instala Node.js.
2. Abre PowerShell en esta carpeta y ejecuta `npm install`.
3. Ejecuta `npx wrangler login` para autorizar Cloudflare.
4. Crea la base con `npm run db:create` y conserva el binding `DB`.
5. Aplica la estructura de datos con `npm run db:migrate:remote`.
6. Inicia la tienda con `npm run dev` y abre `http://localhost:8787`.

## Publicación

Con la base creada y la migración aplicada, ejecuta `npm run deploy`. Wrangler publica el sitio y la API juntos en una URL `workers.dev`.

La cuenta de Cloudflare debe tener habilitado un subdominio `workers.dev`. El sitio y la API comparten origen, por lo que el navegador no necesita configuración CORS.

## Despliegue de esta entrega

- Sitio publicado: <https://bowilino-navidad.mis-tareas-cloud.workers.dev/>
- Worker: `bowilino-navidad`
- Base D1: `bowilino-navidad-db`
- Tabla: `favoritos`
- Repositorio público: <https://github.com/andrefederici25-png/bowilino-navidad-cloud>

Para demostrarlo, abre el sitio, pulsa el corazón de un producto, entra a **Favoritos** y recarga la página. El producto debe seguir ahí y el indicador debe decir cuántos están sincronizados. En Cloudflare, entra a **Workers y Pages → bowilino-navidad** para mostrar el Worker y su binding D1; abre la base `bowilino-navidad-db` y selecciona la tabla `favoritos` para mostrar los registros.

## Referencias

- [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- [Configuración y binding de assets](https://developers.cloudflare.com/workers/static-assets/binding/)
- [Migraciones de Cloudflare D1](https://developers.cloudflare.com/d1/reference/migrations/)

Precios e información del catálogo siguen siendo demostrativos; el sitio no procesa pagos.
