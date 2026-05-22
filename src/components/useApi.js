"use client";

import { useCallback, useEffect, useState } from "react";

async function readPayload(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    throw new Error(`La ruta ${response.url} no devolvio JSON. Revisa la consola del servidor.`);
  }
}

export function useApi(path) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(path);
      const payload = await readPayload(response);
      if (!response.ok) throw new Error(payload.error);
      setData(payload);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    load();
  }, [load]);

  async function request(url, options, okMessage) {
    setError("");
    setMessage("");
    try {
      const response = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...options
      });
      const payload = await readPayload(response);
      if (!response.ok) throw new Error(payload.error);
      setMessage(okMessage);
      await load();
      return payload;
    } catch (err) {
      setError(err.message);
      return null;
    }
  }

  return { data, loading, message, error, load, request };
}
