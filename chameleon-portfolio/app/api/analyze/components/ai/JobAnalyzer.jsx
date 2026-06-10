"use client";

import { useState } from "react";
import projects from "@/data/projects";
import { reorderProjectsByScore } from "@/lib/scoringUtils";

export default function JobAnalyzer({ onResults, onReset }) {
    const [jobDescription, setJobDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [statusText, setStatusText] = useState("");

    async function handleAnalyze() {
        if (jobDescription.trim().length < 30) {
            setError("Pega una descripción más completa (mínimo 30 caracteres).");
            return;
        }

        setError(null);
        setLoading(true);
        setStatusText("Analizando la oferta con IA...");

        try {
            const res = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ jobDescription, projects }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Error desconocido del servidor.");
            }

            setStatusText("Ordenando proyectos por relevancia...");

            const reordered = reorderProjectsByScore(projects, data.results);
            onResults(reordered);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
            setStatusText("");
        }
    }

    function handleReset() {
        setJobDescription("");
        setError(null);
        onReset();
    }

    return (
        <div className="analyzer">
            <div className="analyzer-card">
                <div className="analyzer-header">
                    <span className="analyzer-label">Descripción del puesto</span>
                </div>

                <textarea
                    id="jd-input"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Pega aquí la oferta de trabajo... (p.ej. «Buscamos Data Scientist con experiencia en NLP, Python, transformers y despliegue en producción»)"
                    rows={5}
                    disabled={loading}
                />

                <div className="analyzer-footer">
                    <span className="char-count">{jobDescription.length} caracteres</span>
                    <div className="analyzer-actions">
                        <button
                            className="btn btn-analyze"
                            onClick={handleAnalyze}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <div className="spinner" />
                                    Analizando...
                                </>
                            ) : (
                                "Analizar y mostrar proyectos"
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Status */}
            {loading && statusText && (
                <div className="status-bar">
                    <div className="status-inner">
                        <div className="mini-spin" />
                        <span>{statusText}</span>
                    </div>
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="error-bar">
                    <div className="error-inner">{error}</div>
                </div>
            )}

            {/* Reset */}
            {!loading && (
                <div className="reset-wrap">
                    <button className="btn-reset" onClick={handleReset}>
                        Limpiar y empezar de nuevo
                    </button>
                </div>
            )}
        </div>
    );
}