import ProjectCard from "@/components/projects/ProjectCard";
import projects from "@/data/projects";

export const metadata = {
    title: "Todos los proyectos — Portfolio Camaleón",
};

export default function AllProjects() {
    return (
        <main>
            <div className="all-view">
                <div className="all-header">
                    <div className="all-title">Todos los proyectos</div>
                    <div className="all-subtitle">
                        Catálogo completo — {projects.length} proyectos
                    </div>
                </div>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            rank={index + 1}
                            analyzed={false}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}