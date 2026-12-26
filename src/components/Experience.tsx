import { content } from "@/content";

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <h2 className="text-3xl font-bold mb-8">Experience</h2>
      <div className="grid gap-8">
        {content.experience.map((exp, i) => (
          <div key={i}>
            <h3 className="text-xl font-bold">{exp.company} - {exp.role}</h3>
            <p className="text-sm text-gray-500">{exp.period}</p>
            <ul className="list-disc ml-5 mt-2">
              {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
