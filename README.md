# Sermotrix

Sermotrix es una aplicacion full-stack para gestionar un taller mecanico: clientes, vehiculos, piezas, reparaciones y diagnosticos tecnicos. Usa MySQL para los datos relacionales como clientes, vehículos, piezas y reparaciones y MongoDB para diagnosticos con metadatos flexibles.

## Tecnologias

- Next.js App Router
- Sequelize + MySQL
- Mongoose + MongoDB
- API REST con rutas `GET`, `POST`, `PUT` y `DELETE`

## Configuracion

1. Instalar dependencias: `npm install`
2. Crear `.env` a partir de `.env.example`
3. En data tenemos el JSON de los diagnósticos y el SQL para los datos relacionales
4. Ejecutar: `npm run dev`

## Diagrama relacional MySQL

[Ver Modelo Relacional](capturas/modeloRelacional.png)

## Coleccion MongoDB
[Ver Colección Mongo](capturas/collectionsMongo.png)
[Ver Diagnostico Mongo](capturas/diagnosticosMongo.png)

```json
{
  "_id": "ObjectId",
  "id_vehiculo_mysql": 1,
  "asunto": "Testigo motor intermitente",
  "descripcion": "Texto largo del problema",
  "prioridad": "Baja | Media | Alta | Critica",
  "estado": "Abierto | En proceso | Cerrado",
  "metadatos_tecnicos": {
    "version_ecu": "TDE-19.4",
    "codigo_error": "P0171",
    "rpm_fallo": 2100
  },
  "fecha_creacion": "ISODate"
}
```

## Rutas de la aplicacion

- `/`: dashboard con contadores y alertas.
- `/clientes`: listado con busqueda y filtro.
- `/clientes/nuevo`: alta de cliente.
- `/clientes/[id]`: ficha del cliente y sus vehiculos.
- `/clientes/editar/[id]`: edicion de cliente.
- `/vehiculos`: listado con busqueda, filtro por estado y filtro por marca.
- `/vehiculos/nuevo`: alta de vehiculo.
- `/vehiculos/[id]`: ficha tecnica con cliente, reparaciones y diagnosticos.
- `/vehiculos/editar/[id]`: edicion de vehiculo.
- `/diagnosticos`: listado MongoDB con filtros por estado y prioridad.
- `/diagnosticos/nuevo`: alta de diagnostico.
- `/diagnosticos/editar/[id]`: edicion de diagnostico.
- `/configuracion`: CRUD de piezas.

## APIs REST

- `/api/clientes` y `/api/clientes/[id]`
- `/api/vehiculos` y `/api/vehiculos/[id]`
- `/api/piezas` y `/api/piezas/[id]`
- `/api/reparaciones`
- `/api/diagnosticos` y `/api/diagnosticos/[id]`
- `/api/stats`

## Capturas SQL

Anadir al README final capturas reales de:

- Tabla `clientes`
[Ver Clientes](capturas/clientesSQL.png)

- Tabla `vehiculos`
[Ver Clientes](capturas/vehiculosSQL.png)

- Tabla `reparaciones`
[Ver Reparaciones](capturas/reparacionesSQL.png)

- Tabla `piezas`
[Ver Piezas](capturas/piezasSQL.png)


## Despliegue

URL Vercel: https://sermotrix.vercel.app/ (Da error connect ECONNREFUSED 127.0.0.1:3306 )
LocalHost: http://localhost:3001
