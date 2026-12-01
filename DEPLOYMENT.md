# Docker y despliegue local

## Levantar la aplicación

Requiere Docker Engine y Docker Compose v2:

```sh
docker compose up -d --build
```

Frontend: http://localhost:3000 · API: http://localhost:4000 · MongoDB usa un volumen persistente.
Para publicar en otro host, define `REACT_APP_API_URL` como la URL pública de la API antes de compilar y cambia `JWT_SECRET` por un valor privado.

## Despliegue automático con runner local

El workflow `.github/workflows/deploy.yml` se ejecuta en cada push a `main` o `master` y actualiza el Compose en el equipo del runner. En GitHub, abre **Settings → Actions → Runners → New self-hosted runner**, registra este repositorio en el host donde correrá el despliegue y agrega la etiqueta `local-deploy` (mantén también `self-hosted`). Instala Docker y el plugin Compose en ese host, deja el servicio del runner activo y verifica que su checkout quede en un directorio persistente. El runner debe poder acceder al daemon Docker.

El job actualiza los servicios del checkout del runner, por lo que ese host debe ser también el destino deseado. Los pushes a otras ramas no despliegan.
