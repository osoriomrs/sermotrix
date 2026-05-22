import { connectMongo } from "@/lib/mongo";
import Diagnostico from "@/models/Diagnostico";
import { jsonError, jsonOk, parseMetadata, requireFields } from "@/lib/api";

export async function GET(request) {
  try {
    await connectMongo();
    const { searchParams } = new URL(request.url);
    const query = {};
    if (searchParams.get("estado")) query.estado = searchParams.get("estado");
    if (searchParams.get("prioridad")) query.prioridad = searchParams.get("prioridad");
    if (searchParams.get("id_vehiculo_mysql")) query.id_vehiculo_mysql = Number(searchParams.get("id_vehiculo_mysql"));
    const diagnosticos = await Diagnostico.find(query).sort({ updatedAt: -1 });
    return jsonOk(diagnosticos);
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request) {
  try {
    await connectMongo();
    const body = await request.json();
    requireFields(body, ["id_vehiculo_mysql", "asunto", "descripcion", "prioridad", "estado"]);
    const diagnostico = await Diagnostico.create({
      ...body,
      metadatos_tecnicos: parseMetadata(body.metadatos_tecnicos)
    });
    return jsonOk(diagnostico, 201);
  } catch (error) {
    return jsonError(error, 400);
  }
}
