/**
 * Limpia y parsea la respuesta JSON de la IA.
 * Maneja casos en los que el modelo incluye backticks, texto previo, etc.
 */
export function cleanAIJSONResponse(raw) {
  if (!raw || typeof raw !== "string") {
    throw new Error("La respuesta de la IA está vacía o no es texto.");
  }

  // Intento 1: strip de backticks y parseo directo
  try {
    const clean = raw.replace(/```json|```/gi, "").trim();
    return JSON.parse(clean);
  } catch {
    // Sigue intentando
  }

  // Intento 2: extraer el primer array JSON del texto
  const arrayMatch = raw.match(/\[[\s\S]*\]/);
  if (arrayMatch) {
    try {
      return JSON.parse(arrayMatch[0]);
    } catch {
      // Sigue intentando
    }
  }

  // Intento 3: extraer el primer objeto JSON
  const objectMatch = raw.match(/\{[\s\S]*\}/);
  if (objectMatch) {
    try {
      const parsed = JSON.parse(objectMatch[0]);
      const arrayProp = Object.values(parsed).find(Array.isArray);
      if (arrayProp) return arrayProp;
    } catch {
      // No se pudo parsear
    }
  }

  throw new Error(
    "No se pudo extraer un JSON válido de la respuesta de la IA. Respuesta recibida: " +
      raw.slice(0, 200)
  );
}

/**
 * Valida que el array de resultados de la IA tenga la estructura esperada.
 * Devuelve el array limpio con solo los campos necesarios.
 */
export function validateAIResults(results) {
  if (!Array.isArray(results)) {
    throw new Error("La IA no devolvió un array.");
  }

  return results
    .filter((r) => r && typeof r.id !== "undefined" && typeof r.score === "number")
    .map((r) => ({
      id: Number(r.id),
      score: Math.min(100, Math.max(0, Math.round(r.score))),
      pitch: typeof r.pitch === "string" ? r.pitch.trim() : "",
    }));
}