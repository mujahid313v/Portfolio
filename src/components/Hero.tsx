import { content } from "@/content";

export default function Hero() {
  return (
    <section id="home" className="py-20">
      <h1 className="text-4xl font-bold">{content.hero.name}</h1>
      <p className="text-lg text-gray-600 mt-4">{content.hero.tagline}</p>
      <div className="flex gap-4 mt-6">
        <a href="#projects" className="px-4 py-2 bg-black text-white rounded">View projects</a>
        <a href={content.hero.links.resume} className="px-4 py-2 border rounded">Resume</a>
        <a href={content.hero.links.email} className="px-4 py-2 border rounded">Email</a>
        <a href={content.hero.links.github} className="px-4 py-2 border rounded">GitHub</a>
        <a href={content.hero.links.linkedin} className="px-4 py-2 border rounded">LinkedIn</a>
      </div>
    </section>
  );
}
