import { Pieza, connectMySQL } from "@/lib/mysql";
import { jsonError, jsonOk, requireFields } from "@/lib/api";

export async function GET() {
  try {
    await connectMySQL();
    const piezas = await Pieza.findAll({ order: [["nombre", "ASC"]] });
    return jsonOk(piezas);
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request) {
  try {
    await connectMySQL();
    const body = await request.json();
    requireFields(body, ["nombre", "referencia", "stock", "precio"]);
    if (Number(body.stock) < 0 || Number(body.precio) < 0) throw new Error("Stock y precio no pueden ser negativos.");
    const pieza = await Pieza.create(body);
    return jsonOk(pieza, 201);
  } catch (error) {
    return jsonError(error, 400);
  }
}
