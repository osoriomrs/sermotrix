import { Pieza, connectMySQL } from "@/lib/mysql";
import { jsonError, jsonOk, requireFields } from "@/lib/api";

export async function PUT(request, { params }) {
  try {
    await connectMySQL();
    const { id } = await params;
    const body = await request.json();
    requireFields(body, ["nombre", "referencia", "stock", "precio"]);
    const pieza = await Pieza.findByPk(id);
    if (!pieza) return jsonError(new Error("Pieza no encontrada"), 404);
    await pieza.update(body);
    return jsonOk(pieza);
  } catch (error) {
    return jsonError(error, 400);
  }
}

export async function DELETE(_, { params }) {
  try {
    await connectMySQL();
    const { id } = await params;
    const deleted = await Pieza.destroy({ where: { id } });
    if (!deleted) return jsonError(new Error("Pieza no encontrada"), 404);
    return jsonOk({ ok: true });
  } catch (error) {
    return jsonError(error, 400);
  }
}
