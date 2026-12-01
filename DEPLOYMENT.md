# Docker y despliegue local

## Levantar la aplicación

Requiere Docker Engine y Docker Compose v2:

```sh
docker compose up -d --build
```

Frontend: http://localhost:3000 · API: http://localhost:4000 · MongoDB usa un volumen persistente.
Para publicar en otro host, define la variable de Actions `REACT_APP_API_URL` con la URL pública de la API. Antes de desplegar desde Actions, agrega el secreto `JWT_SECRET` en **Settings → Secrets and variables → Actions**. La configuración local usa un valor temporal que debe reemplazarse para producción.

## Despliegue automático con runner local

El workflow `.github/workflows/deploy.yml` se ejecuta en cada push a `main` o `master` y actualiza el Compose en el equipo del runner. En GitHub, abre **Settings → Actions → Runners → New self-hosted runner**, registra este repositorio en el host donde correrá el despliegue y agrega la etiqueta `local-deploy` (mantén también `self-hosted`). Instala Docker y el plugin Compose en ese host y deja el servicio del runner activo. El runner debe poder acceder al daemon Docker. Configura el secreto `JWT_SECRET` y, si la API no está en `http://localhost:4000`, la variable `REACT_APP_API_URL` en la configuración de Actions.

El job actualiza los servicios del checkout del runner, por lo que ese host debe ser también el destino deseado. Los pushes a otras ramas no despliegan.
