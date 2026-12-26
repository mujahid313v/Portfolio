import { content } from "@/content";

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <h2 className="text-3xl font-bold mb-8">Projects</h2>
      <div className="grid gap-8">
        {content.projects.map((project, i) => (
          <div key={i} className="border p-6 rounded">
            <h3 className="text-xl font-bold">{project.title}</h3>
            <p className="text-gray-600">{project.summary}</p>
            <p className="mt-2"><strong>Role:</strong> {project.role}</p>
            <p><strong>Stack:</strong> {project.stack}</p>
            <p className="mt-2 text-sm italic">{project.highlight}</p>
            <div className="flex gap-4 mt-4">
              {project.links.live && <a href={project.links.live} className="text-blue-600 hover:underline">Live</a>}
              {project.links.repo && <a href={project.links.repo} className="text-blue-600 hover:underline">GitHub</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
