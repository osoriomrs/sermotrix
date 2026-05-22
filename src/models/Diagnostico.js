import mongoose from "mongoose";

const DiagnosticoSchema = new mongoose.Schema(
  {
    id_vehiculo_mysql: { type: Number, required: true, min: 1 },
    asunto: { type: String, required: true, trim: true },
    descripcion: { type: String, required: true },
    prioridad: { type: String, enum: ["Baja", "Media", "Alta", "Critica"], default: "Media" },
    estado: { type: String, enum: ["Abierto", "En proceso", "Cerrado"], default: "Abierto" },
    metadatos_tecnicos: { type: mongoose.Schema.Types.Mixed, default: {} },
    fecha_creacion: { type: Date, default: Date.now }
  },
  { collection: "diagnosticos", timestamps: true }
);

export default mongoose.models.Diagnostico || mongoose.model("Diagnostico", DiagnosticoSchema);
