import { NextResponse } from "next/server";

export function jsonOk(data, status = 200) {
  return NextResponse.json(data, { status });
}

export function jsonError(error, status = 500) {
  const message =
    error?.parent?.message ||
    error?.original?.message ||
    error?.message ||
    String(error || "Error inesperado");
  return NextResponse.json({ error: message }, { status });
}

export function requireFields(body, fields) {
  const missing = fields.filter((field) => body[field] === undefined || body[field] === "");
  if (missing.length) {
    throw new Error(`Campos obligatorios: ${missing.join(", ")}`);
  }
}

export function parseMetadata(value) {
  if (!value) return {};
  if (typeof value === "object") return value;
  try {
    return JSON.parse(value);
  } catch {
    throw new Error("Los metadatos tecnicos deben ser un JSON valido.");
  }
}
