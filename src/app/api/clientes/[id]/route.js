import { Cliente, Vehiculo, connectMySQL } from "@/lib/mysql";
import { jsonError, jsonOk, requireFields } from "@/lib/api";

export async function GET(_, { params }) {
  try {
    await connectMySQL();
    const { id } = await params;
    const cliente = await Cliente.findByPk(id, { include: [{ model: Vehiculo, as: "vehiculos" }] });
    if (!cliente) return jsonError(new Error("Cliente no encontrado"), 404);
    return jsonOk(cliente);
  } catch (error) {
    return jsonError(error);
  }
}

export async function PUT(request, { params }) {
  try {
    await connectMySQL();
    const { id } = await params;
    const body = await request.json();
    requireFields(body, ["nombre", "email", "telefono", "tipo"]);
    const cliente = await Cliente.findByPk(id);
    if (!cliente) return jsonError(new Error("Cliente no encontrado"), 404);
    await cliente.update(body);
    return jsonOk(cliente);
  } catch (error) {
    return jsonError(error, 400);
  }
}

export async function DELETE(_, { params }) {
  try {
    await connectMySQL();
    const { id } = await params;
    const deleted = await Cliente.destroy({ where: { id } });
    if (!deleted) return jsonError(new Error("Cliente no encontrado"), 404);
    return jsonOk({ ok: true });
  } catch (error) {
    return jsonError(error, 400);
  }
}
