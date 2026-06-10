export default function About() {
    return (
        <section className="about">
            <div className="about-inner">
                <div className="about-text">
                    <p>
                        Soy Aroa Mateo, AI Developer y Data Scientist. He trabajado con LLMs,
                        multiagentes y soluciones de IA en producción. He realizado proyectos con FastAPI,
                        LangChain y CrewAI para construir sistemas que realmente funcionan
                        fuera del notebook. He participado en el Hackathon Alvearium y he realizado
                        1.250 horas en AI Engineering. Me mueve un objetivo claro: que la IA
                        genere impacto real en la sociedad.
                    </p>
                </div>
                <div className="about-links">
                    <a
                        href="https://github.com/Arowi95"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="about-link"
                    >
                        <span className="about-link-icon">⌥</span>
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/aroamateogomez/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="about-link"
                    >
                        <span className="about-link-icon">in</span>
                        LinkedIn
                    </a>

                    <a
                        href="mailto:aroamateogomez1995@gmail.com"
                        className="about-link"
                    >
                        <span className="about-link-icon">@</span>
                        Email
                    </a>
                </div>
            </div>
        </section>
    );
}