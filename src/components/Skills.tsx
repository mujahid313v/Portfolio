import { content } from "@/content";

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <h2 className="text-3xl font-bold mb-8">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {Object.entries(content.skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="font-bold capitalize">{category}</h3>
            <ul className="mt-2">
              {items.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
