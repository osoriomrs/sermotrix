import { Cliente, Reparacion, Vehiculo, connectMySQL } from "@/lib/mysql";
import { jsonError, jsonOk, requireFields } from "@/lib/api";

export async function GET(request) {
  try {
    await connectMySQL();
    const { searchParams } = new URL(request.url);
    const where = {};
    if (searchParams.get("estado")) where.estado = searchParams.get("estado");
    if (searchParams.get("id_cliente")) where.id_cliente = searchParams.get("id_cliente");
    const vehiculos = await Vehiculo.findAll({
      where,
      include: [
        { model: Cliente, as: "cliente" },
        { model: Reparacion, as: "reparaciones" }
      ],
      order: [["updated_at", "DESC"]]
    });
    return jsonOk(vehiculos);
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request) {
  try {
    await connectMySQL();
    const body = await request.json();
    requireFields(body, ["id_cliente", "marca", "modelo", "matricula", "anio", "estado"]);
    if (Number(body.anio) < 1980 || Number(body.anio) > 2035) throw new Error("El ano debe estar entre 1980 y 2035.");
    const vehiculo = await Vehiculo.create(body);
    return jsonOk(vehiculo, 201);
  } catch (error) {
    return jsonError(error, 400);
  }
}
