/**
 * Combina los proyectos originales con los resultados de la IA,
 * filtra por score mínimo y los ordena por relevancia descendente.
 *
 * @param {Array} projects  - Lista original de proyectos
 * @param {Array} aiResults - Array de { id, score, pitch } de la IA
 * @param {number} minScore - Score mínimo para mostrar un proyecto (default 40)
 * @param {number} minShown - Mínimo de proyectos a mostrar aunque no lleguen al umbral
 * @returns {Array} Proyectos enriquecidos, filtrados y ordenados
 */
export function reorderProjectsByScore(
    projects,
    aiResults,
    minScore = 40,
    minShown = 2
) {
    // Mapa id → { score, pitch }
    const scoreMap = {};
    aiResults.forEach((r) => {
        scoreMap[r.id] = { score: r.score, pitch: r.pitch };
    });

    // Enriquecer proyectos con score y pitch
    const enriched = projects
        .filter((p) => scoreMap[p.id] !== undefined)
        .map((p) => ({
            ...p,
            score: scoreMap[p.id].score,
            pitch: scoreMap[p.id].pitch,
        }))
        .sort((a, b) => b.score - a.score);

    // Filtrar por umbral mínimo
    const filtered = enriched.filter((p) => p.score >= minScore);

    // Si hay menos proyectos que el mínimo requerido, completar con los mejores
    if (filtered.length < minShown) {
        return enriched.slice(0, minShown);
    }

    return filtered;
}

/**
 * Devuelve la clase de color para el score badge y la barra de progreso.
 */
export function getScoreColorClass(score) {
    if (score >= 75) return "high";
    if (score >= 45) return "mid";
    return "low";
}