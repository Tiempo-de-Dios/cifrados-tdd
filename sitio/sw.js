/* Antes la app vivía en la raíz y su service worker (este mismo nombre, /sw.js) guardaba una copia para abrirla sin internet.
   Ahora la app está en /app/ con su propio service worker. Este reemplaza al viejo en los navegadores que lo tenían:
   borra su copia guardada y se da de baja, para que la raíz siempre muestre la página pública. No lo borres. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (/^cifrados-v\d+$/.test(k)) await caches.delete(k);
  await self.registration.unregister();
})()));
