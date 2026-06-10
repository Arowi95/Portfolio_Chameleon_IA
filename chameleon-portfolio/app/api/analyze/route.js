import { NextResponse } from "next/server";
import { getGroqClient, GROQ_MODEL } from "@/lib/groq";
import { cleanAIJSONResponse, validateAIResults } from "@/lib/jsonUtils";

export async function POST(request) {
    try {
        const body = await request.json();
        const { jobDescription, projects } = body;

        if (!jobDescription || typeof jobDescription !== "string" || jobDescription.trim().length < 30) {
            return NextResponse.json(
                { error: "La descripción del puesto es demasiado corta (mínimo 30 caracteres)." },
                { status: 400 }
            );
        }

        if (!Array.isArray(projects) || projects.length === 0) {
            return NextResponse.json(
                { error: "No se han proporcionado proyectos para analizar." },
                { status: 400 }
            );
        }

        const groq = getGroqClient();

        const projectsSummary = projects
            .map(
                (p) =>
                    `ID ${p.id}: "${p.title}" — ${p.description} — Tech: ${p.tech.join(", ")} — Keywords: ${p.keywords.join(", ")}`
            )
            .join("\n");

        const prompt = `Eres un experto en Data Science y selección técnica. Analiza esta oferta de trabajo y evalúa el portfolio del candidato.

OFERTA DE TRABAJO:
${jobDescription.trim()}

PROYECTOS DEL PORTFOLIO:
${projectsSummary}

INSTRUCCIONES:
- Selecciona SOLO los proyectos con score >= 40 (los verdaderamente relevantes para esta oferta).
- Para cada proyecto seleccionado asigna:
  * score: número entero de 0 a 100 indicando relevancia para la oferta
  * pitch: 1-2 frases cortas (máx 25 palabras), en primera persona informal, explicando por qué ese proyecto demuestra que eres apto para la oferta
- Si ningún proyecto supera 40, incluye igualmente los 2 mejores disponibles.
- Ordena los resultados de mayor a menor score.

Responde ÚNICAMENTE con un array JSON válido, sin backticks, sin texto adicional, sin explicaciones:
[{"id":1,"score":85,"pitch":"..."},{"id":3,"score":72,"pitch":"..."}]`;

        const completion = await groq.chat.completions.create({
            model: GROQ_MODEL,
            messages: [{ role: "user", content: prompt }],
            temperature: 0.3,
            max_tokens: 1024,
        });

        const raw = completion.choices[0]?.message?.content ?? "";

        const parsed = cleanAIJSONResponse(raw);
        const validated = validateAIResults(parsed);

        return NextResponse.json({ results: validated });
    } catch (error) {
        console.error("[/api/analyze] Error:", error);

        const isAIError = error.message?.includes("JSON");
        return NextResponse.json(
            {
                error: isAIError
                    ? "La IA devolvió una respuesta inesperada. Inténtalo de nuevo."
                    : "Error interno del servidor. Revisa los logs.",
            },
            { status: 500 }
        );
    }
}