import { Cliente, Vehiculo, connectMySQL } from "@/lib/mysql";
import { jsonError, jsonOk, requireFields } from "@/lib/api";

export async function GET() {
  try {
    await connectMySQL();
    const clientes = await Cliente.findAll({ include: [{ model: Vehiculo, as: "vehiculos" }], order: [["nombre", "ASC"]] });
    return jsonOk(clientes);
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request) {
  try {
    await connectMySQL();
    const body = await request.json();
    requireFields(body, ["nombre", "email", "telefono", "tipo"]);
    const cliente = await Cliente.create(body);
    return jsonOk(cliente, 201);
  } catch (error) {
    return jsonError(error, 400);
  }
}
