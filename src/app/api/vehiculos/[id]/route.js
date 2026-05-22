import { Cliente, Pieza, Reparacion, Vehiculo, connectMySQL } from "@/lib/mysql";
import { jsonError, jsonOk, requireFields } from "@/lib/api";

export async function GET(_, { params }) {
  try {
    await connectMySQL();
    const { id } = await params;
    const vehiculo = await Vehiculo.findByPk(id, {
      include: [
        { model: Cliente, as: "cliente" },
        { model: Reparacion, as: "reparaciones", include: [{ model: Pieza, as: "pieza" }] }
      ]
    });
    if (!vehiculo) return jsonError(new Error("Vehiculo no encontrado"), 404);
    return jsonOk(vehiculo);
  } catch (error) {
    return jsonError(error);
  }
}

export async function PUT(request, { params }) {
  try {
    await connectMySQL();
    const { id } = await params;
    const body = await request.json();
    requireFields(body, ["id_cliente", "marca", "modelo", "matricula", "anio", "estado"]);
    const vehiculo = await Vehiculo.findByPk(id);
    if (!vehiculo) return jsonError(new Error("Vehiculo no encontrado"), 404);
    await vehiculo.update(body);
    return jsonOk(vehiculo);
  } catch (error) {
    return jsonError(error, 400);
  }
}

export async function DELETE(_, { params }) {
  try {
    await connectMySQL();
    const { id } = await params;
    const deleted = await Vehiculo.destroy({ where: { id } });
    if (!deleted) return jsonError(new Error("Vehiculo no encontrado"), 404);
    return jsonOk({ ok: true });
  } catch (error) {
    return jsonError(error, 400);
  }
}
