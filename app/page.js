"use client";

import { useState } from "react";
import JobAnalyzer from "@/components/ai/JobAnalyzer";
import ProjectCard from "@/components/projects/ProjectCard";
import About from "@/components/layout/About";

export default function Home() {
    const [results, setResults] = useState(null);

    return (
        <main>
            {/* Hero */}
            <section className="hero">
                <div className="hero-badge">
                    <span className="pulse" />
                    Powered by AI
                </div>
                <h1>
                    Hola, soy<br />
                    <span className="gradient-text">Data Scientist &amp; ML Engineer</span>
                </h1>
                <p>
                    Pega la descripción del puesto y la IA selecciona y ordena
                    automáticamente mis proyectos más relevantes para esa oferta.
                </p>
            </section>
            <About />

            {/* Analyzer */}
            <JobAnalyzer
                onResults={(r) => setResults(r)}
                onReset={() => setResults(null)}
            />

            {/* Empty state */}
            {!results && (
                <div className="empty-state">
                    <div className="empty-box">
                        <div className="empty-icon-wrap">🔍</div>
                        <div className="empty-title">Los proyectos aparecerán aquí</div>
                        <div className="empty-sub">
                            Escribe o pega la descripción de la oferta arriba y la IA
                            seleccionará los proyectos que mejor encajen.
                        </div>
                        <div className="empty-hint-tags">
                            <span className="hint-tag">NLP &amp; Transformers</span>
                            <span className="hint-tag">MLOps</span>
                            <span className="hint-tag">Computer Vision</span>
                            <span className="hint-tag">Data Analysis</span>
                            <span className="hint-tag">Deep Learning</span>
                            <span className="hint-tag">LLMs &amp; RAG</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Results */}
            {results && (
                <section className="results-section">
                    <div className="results-header">
                        <div className="results-title">
                            Proyectos relevantes
                            <span className="results-count">{results.length} proyectos</span>
                        </div>
                        <span className="results-meta">ordenados por relevancia</span>
                    </div>
                    <div className="projects-grid">
                        {results.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                rank={index + 1}
                                analyzed={true}
                            />
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}