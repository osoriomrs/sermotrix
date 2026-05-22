import { connectMongo } from "@/lib/mongo";
import Diagnostico from "@/models/Diagnostico";
import { jsonError, jsonOk, parseMetadata, requireFields } from "@/lib/api";

export async function GET(_, { params }) {
  try {
    await connectMongo();
    const { id } = await params;
    const diagnostico = await Diagnostico.findById(id);
    if (!diagnostico) return jsonError(new Error("Diagnostico no encontrado"), 404);
    return jsonOk(diagnostico);
  } catch (error) {
    return jsonError(error);
  }
}

export async function PUT(request, { params }) {
  try {
    await connectMongo();
    const { id } = await params;
    const body = await request.json();
    requireFields(body, ["id_vehiculo_mysql", "asunto", "descripcion", "prioridad", "estado"]);
    const diagnostico = await Diagnostico.findByIdAndUpdate(
      id,
      { ...body, metadatos_tecnicos: parseMetadata(body.metadatos_tecnicos) },
      { new: true, runValidators: true }
    );
    if (!diagnostico) return jsonError(new Error("Diagnostico no encontrado"), 404);
    return jsonOk(diagnostico);
  } catch (error) {
    return jsonError(error, 400);
  }
}

export async function DELETE(_, { params }) {
  try {
    await connectMongo();
    const { id } = await params;
    const deleted = await Diagnostico.findByIdAndDelete(id);
    if (!deleted) return jsonError(new Error("Diagnostico no encontrado"), 404);
    return jsonOk({ ok: true });
  } catch (error) {
    return jsonError(error, 400);
  }
}
