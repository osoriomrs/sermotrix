import { Cliente, Pieza, Reparacion, Vehiculo, connectMySQL } from "@/lib/mysql";
import { connectMongo } from "@/lib/mongo";
import Diagnostico from "@/models/Diagnostico";
import { jsonError, jsonOk } from "@/lib/api";

export async function GET() {
  try {
    await connectMySQL();
    const [clientes, vehiculos, reparaciones, piezasBajoStock] = await Promise.all([
      Cliente.count(),
      Vehiculo.count(),
      Reparacion.count({ where: { estado: "En curso" } }),
      Pieza.count({ where: { stock: 0 } })
    ]);

    let diagnosticosAbiertos = 0;
    try {
      await connectMongo();
      diagnosticosAbiertos = await Diagnostico.countDocuments({ estado: { $ne: "Cerrado" } });
    } catch {
      diagnosticosAbiertos = 0;
    }

    return jsonOk({ clientes, vehiculos, reparaciones, piezasBajoStock, diagnosticosAbiertos });
  } catch (error) {
    return jsonError(error);
  }
}
