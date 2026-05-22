import { Pieza, Reparacion, Vehiculo, connectMySQL } from "@/lib/mysql";
import { jsonError, jsonOk, requireFields } from "@/lib/api";

export async function GET() {
  try {
    await connectMySQL();
    const reparaciones = await Reparacion.findAll({
      include: [
        { model: Vehiculo, as: "vehiculo" },
        { model: Pieza, as: "pieza" }
      ],
      order: [["updated_at", "DESC"]]
    });
    return jsonOk(reparaciones);
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request) {
  try {
    await connectMySQL();
    const body = await request.json();
    requireFields(body, ["id_vehiculo", "descripcion", "horas", "estado"]);
    if (Number(body.horas) <= 0) throw new Error("Las horas deben ser mayores que cero.");
    const reparacion = await Reparacion.create({ ...body, id_pieza: body.id_pieza || null });
    return jsonOk(reparacion, 201);
  } catch (error) {
    return jsonError(error, 400);
  }
}
