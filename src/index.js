const jsonHeaders = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: jsonHeaders });
}

function isValidClientId(value) {
  return typeof value === "string" && /^[a-zA-Z0-9-]{16,80}$/.test(value);
}

function isValidProductId(value) {
  return typeof value === "string" && /^[a-z0-9-]{3,80}$/.test(value);
}

async function favoritesRoute(request, env, url) {
  if (request.method === "GET") {
    const clientId = url.searchParams.get("clienteId");
    if (!isValidClientId(clientId)) return json({ error: "clienteId no válido" }, 400);

    const { results = [] } = await env.DB.prepare(
      "SELECT producto_id FROM favoritos WHERE cliente_id = ? ORDER BY creado_en DESC",
    ).bind(clientId).all();
    return json({ favoritos: results.map((row) => row.producto_id) });
  }

  if (request.method === "POST" || request.method === "DELETE") {
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "El cuerpo debe ser JSON válido" }, 400);
    }

    const { clienteId, productoId } = body ?? {};
    if (!isValidClientId(clienteId) || !isValidProductId(productoId)) {
      return json({ error: "clienteId o productoId no válido" }, 400);
    }

    if (request.method === "POST") {
      const { total } = await env.DB.prepare(
        "SELECT COUNT(*) AS total FROM favoritos WHERE cliente_id = ?",
      ).bind(clienteId).first();
      if (Number(total) >= 100) return json({ error: "La lista llegó al límite de 100 favoritos" }, 409);

      await env.DB.prepare(
        "INSERT INTO favoritos (cliente_id, producto_id) VALUES (?, ?) ON CONFLICT(cliente_id, producto_id) DO NOTHING",
      ).bind(clienteId, productoId).run();
      return json({ ok: true, guardado: true });
    }

    await env.DB.prepare(
      "DELETE FROM favoritos WHERE cliente_id = ? AND producto_id = ?",
    ).bind(clienteId, productoId).run();
    return json({ ok: true, guardado: false });
  }

  return json({ error: "Método no permitido" }, 405);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return json({ servicio: "bowilino-navidad", estado: "activo" });
    }

    if (url.pathname === "/api/favoritos") {
      try {
        return await favoritesRoute(request, env, url);
      } catch (error) {
        console.error("Error al consultar favoritos:", error);
        return json({ error: "No se pudieron procesar los favoritos" }, 500);
      }
    }

    if (url.pathname.startsWith("/api/")) return json({ error: "Ruta no encontrada" }, 404);
    return env.ASSETS.fetch(request);
  },
};
