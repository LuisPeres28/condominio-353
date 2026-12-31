// Só serve para o telemóvel deixar instalar a app. Não guarda nada: vem sempre da internet.
self.addEventListener("fetch", e => {
  if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin) e.respondWith(fetch(e.request));
});
