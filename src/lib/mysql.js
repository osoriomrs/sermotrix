import { Sequelize, DataTypes } from "sequelize";
import mysql2 from "mysql2";

const globalForSequelize = globalThis;

export const sequelize =
  globalForSequelize.sequelize ||
  new Sequelize(
    process.env.MYSQL_DATABASE || "sermotrix",
    process.env.MYSQL_USER || "root",
    process.env.MYSQL_PASSWORD || "",
    {
      host: process.env.MYSQL_HOST || "localhost",
      port: Number(process.env.MYSQL_PORT || 3306),
      dialect: "mysql",
      dialectModule: mysql2,
      logging: false
    }
  );

if (process.env.NODE_ENV !== "production") {
  globalForSequelize.sequelize = sequelize;
}

export const Cliente =
  sequelize.models.Cliente ||
  sequelize.define(
    "Cliente",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      nombre: { type: DataTypes.STRING(80), allowNull: false },
      email: { type: DataTypes.STRING(120), allowNull: false, unique: true, validate: { isEmail: true } },
      telefono: { type: DataTypes.STRING(20), allowNull: false },
      tipo: { type: DataTypes.ENUM("Particular", "Empresa"), allowNull: false, defaultValue: "Particular" }
    },
    { tableName: "clientes", timestamps: true, underscored: true }
  );

export const Vehiculo =
  sequelize.models.Vehiculo ||
  sequelize.define(
    "Vehiculo",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      id_cliente: { type: DataTypes.INTEGER, allowNull: false },
      marca: { type: DataTypes.STRING(50), allowNull: false },
      modelo: { type: DataTypes.STRING(50), allowNull: false },
      matricula: { type: DataTypes.STRING(12), allowNull: false, unique: true },
      anio: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1980, max: 2035 } },
      estado: {
        type: DataTypes.ENUM("Recepcionado", "Diagnosticando", "En reparacion", "Listo", "Entregado"),
        allowNull: false,
        defaultValue: "Recepcionado"
      }
    },
    { tableName: "vehiculos", timestamps: true, underscored: true }
  );

export const Pieza =
  sequelize.models.Pieza ||
  sequelize.define(
    "Pieza",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      nombre: { type: DataTypes.STRING(80), allowNull: false },
      referencia: { type: DataTypes.STRING(40), allowNull: false, unique: true },
      stock: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 0 } },
      precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } }
    },
    { tableName: "piezas", timestamps: true, underscored: true }
  );

export const Reparacion =
  sequelize.models.Reparacion ||
  sequelize.define(
    "Reparacion",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      id_vehiculo: { type: DataTypes.INTEGER, allowNull: false },
      id_pieza: { type: DataTypes.INTEGER, allowNull: true },
      descripcion: { type: DataTypes.TEXT, allowNull: false },
      horas: { type: DataTypes.DECIMAL(5, 2), allowNull: false, validate: { min: 0.25 } },
      estado: { type: DataTypes.ENUM("Pendiente", "En curso", "Finalizada"), allowNull: false, defaultValue: "Pendiente" }
    },
    { tableName: "reparaciones", timestamps: true, underscored: true }
  );

if (!Cliente.associations.vehiculos) {
  Cliente.hasMany(Vehiculo, { foreignKey: "id_cliente", as: "vehiculos" });
}
if (!Vehiculo.associations.cliente) {
  Vehiculo.belongsTo(Cliente, { foreignKey: "id_cliente", as: "cliente" });
}
if (!Vehiculo.associations.reparaciones) {
  Vehiculo.hasMany(Reparacion, { foreignKey: "id_vehiculo", as: "reparaciones" });
}
if (!Reparacion.associations.vehiculo) {
  Reparacion.belongsTo(Vehiculo, { foreignKey: "id_vehiculo", as: "vehiculo" });
}
if (!Pieza.associations.reparaciones) {
  Pieza.hasMany(Reparacion, { foreignKey: "id_pieza", as: "reparaciones" });
}
if (!Reparacion.associations.pieza) {
  Reparacion.belongsTo(Pieza, { foreignKey: "id_pieza", as: "pieza" });
}

export async function connectMySQL() {
  await sequelize.authenticate();
  return sequelize;
}

export const models = { Cliente, Vehiculo, Pieza, Reparacion };
