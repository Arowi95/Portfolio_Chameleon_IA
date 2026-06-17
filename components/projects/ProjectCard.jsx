import TechTag from "./TechTag";
import { getScoreColorClass } from "@/lib/scoringUtils";

export default function ProjectCard({ project, rank, analyzed }) {
    const { title, description, tech, score, pitch, github, demo } = project;
    const isTop = rank === 1 && analyzed;
    const scoreClass = score !== undefined ? getScoreColorClass(score) : null;

    return (
        <div className={`project-card ${isTop ? "top-match" : ""}`}>

            {/* Cabecera */}
            <div className="card-top">
                <span className={`card-rank ${rank === 1 ? "rank-1" : rank === 2 ? "rank-2" : ""}`}>
                    #{rank}
                </span>
                <span className="card-title">{title}</span>
                {score !== undefined && (
                    <span className={`score-badge ${scoreClass}`}>{score}%</span>
                )}
            </div>

            {/* Descripción */}
            <p className="card-desc">{description}</p>

            {/* Pitch de la IA */}
            {pitch && (
                <div className={`card-pitch ${isTop ? "top-pitch" : ""}`}>
                    <div className="pitch-label">por qué encaja</div>
                    {pitch}
                </div>
            )}

            {/* Tech tags */}
            <div className="card-tech">
                {tech.map((t) => (
                    <TechTag key={t} name={t} />
                ))}
            </div>

            {/* Barra de score */}
            {score !== undefined && (
                <div className="score-bar-wrap">
                    <div className="score-bar-track">
                        <div
                            className={`score-bar-fill bar-${scoreClass}`}
                            style={{ width: `${score}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Links */}
            {(github || demo) && (
                <div className="card-links">
                    {github && (
                        <a href={github} target="_blank" rel="noopener noreferrer" className="card-link">
                            GitHub →
                        </a>
                    )}
                    {demo && (
                        <a href={demo} target="_blank" rel="noopener noreferrer" className="card-link">
                            Demo →
                        </a>
                    )}
                </div>
            )}

        </div>
    );
}