# Simulación de Cultivos — soporte en Hostinger

Autor: **Lucas Mateo Tabares Franco** · Licencia MIT · v0.5.0

Servicio ligero en Node sin dependencias para apoyar el juego sin quitarle
jugabilidad local. El cliente siempre guarda primero en el equipo; Hostinger es
sincronización opcional.

## Endpoints

| Ruta | Uso |
|---|---|
| `GET /api/salud` | estado y si el respaldo está configurado |
| `GET /api/mapa` | dimensiones y zonas del mapa |
| `GET /api/tiles/{z}/{x}/{y}` | altitud, pendiente, zona y aptitud altitudinal |
| `GET /api/datos` | versión y etiquetas de evidencia |
| `POST /api/sesion` | sesión anónima sin credenciales |
| `POST /api/respaldo` | respaldo con checksum; exige `X-Sync-Token` |

## Seguridad

- Sin credenciales en el repositorio ni en el cliente.
- `SYNC_TOKEN` vive solo en el entorno del servidor. Sin token, el respaldo
  responde 503 y el juego sigue en modo local-offline.
- Escucha por defecto en `127.0.0.1:8793`; HTTPS y dominio se ponen delante
  con el proxy del servidor. No exponer el puerto directo a internet.

## Ejecución

```bash
PORT=8793 HOST=127.0.0.1 DATA_DIR=/srv/simulacion-de-cultivos/data \
  SYNC_TOKEN='poner-en-el-servidor' node server.js
curl http://127.0.0.1:8793/api/salud
```

## Estado desplegado y dominio

Desplegado el 2026-12-13 en el VPS Hostinger: systemd
`simulacion-de-cultivos.service`, activo en `127.0.0.1:8793`, con
`/api/salud` y `/api/tiles/1/6/4` verificados. No toca GemBridge.

Falta el paso público: crear DNS `simulacion.lucasmateo.cloud` hacia el VPS y
poner HTTPS/proxy delante del puerto interno. Hasta entonces
`https://simulacion.lucasmateo.cloud/api/...` no responde y el cliente juega
localmente sin perder la partida.
