# Sermotrix

Sermotrix es una aplicacion full-stack para gestionar un taller mecanico: clientes, vehiculos, piezas, reparaciones y diagnosticos tecnicos. Usa MySQL para los datos relacionales con integridad referencial y MongoDB para diagnosticos con metadatos flexibles.

## Tecnologias

- Next.js App Router
- Sequelize + MySQL
- Mongoose + MongoDB
- API REST con rutas `GET`, `POST`, `PUT` y `DELETE`

## Configuracion

1. Instalar dependencias: `npm install`
2. Crear `.env` a partir de `.env.example`
3. Cargar MySQL con `data/mysql-sermotrix.sql`
4. Importar `data/mongo-diagnosticos.json` en la coleccion `diagnosticos`
5. Ejecutar: `npm run dev`

## Diagrama relacional MySQL

```mermaid
erDiagram
  CLIENTES ||--o{ VEHICULOS : posee
  VEHICULOS ||--o{ REPARACIONES : recibe
  PIEZAS ||--o{ REPARACIONES : utiliza

  CLIENTES {
    int id PK
    varchar nombre
    varchar email UK
    varchar telefono
    enum tipo
  }
  VEHICULOS {
    int id PK
    int id_cliente FK
    varchar marca
    varchar modelo
    varchar matricula UK
    int anio
    enum estado
  }
  PIEZAS {
    int id PK
    varchar nombre
    varchar referencia UK
    int stock
    decimal precio
  }
  REPARACIONES {
    int id PK
    int id_vehiculo FK
    int id_pieza FK
    text descripcion
    decimal horas
    enum estado
  }
```

## Coleccion MongoDB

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

MongoDB se usa porque los diagnosticos pueden recibir metadatos tecnicos variables segun el vehiculo, la herramienta OBD, el error detectado o la prueba realizada. Ese esquema flexible no encaja tan bien en columnas fijas.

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

## Capturas para la entrega

Anadir al README final capturas reales de:

- Tabla `clientes` en MySQL Workbench.
- Tabla `vehiculos` en MySQL Workbench.
- Tabla `piezas` en MySQL Workbench.
- Tabla `reparaciones` en MySQL Workbench.
- Coleccion `diagnosticos` en MongoDB Compass.

## Despliegue

La app esta preparada para Vercel. Hay que configurar en el panel las variables `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD` y `MONGODB_URI`.

URL Vercel: pendiente de completar tras el despliegue.
