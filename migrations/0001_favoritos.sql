CREATE TABLE IF NOT EXISTS favoritos (
  cliente_id TEXT NOT NULL,
  producto_id TEXT NOT NULL,
  creado_en TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (cliente_id, producto_id)
);

CREATE INDEX IF NOT EXISTS idx_favoritos_cliente_fecha
ON favoritos (cliente_id, creado_en DESC);
