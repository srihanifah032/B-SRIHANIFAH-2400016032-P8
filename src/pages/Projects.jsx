

import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const projects = [
  ];

  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold text-center text-blue-600 mb-10">Proyek Saya</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            image={project.image}
            title={project.title}
            description={project.description}
          />
        ))}
      </div>
    </section>
  );
}