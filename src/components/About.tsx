import { content } from "@/content";

export default function About() {
  return (
    <section id="about" className="py-20">
      <h2 className="text-3xl font-bold mb-8">About</h2>
      <p className="max-w-2xl">{content.about}</p>
    </section>
  );
}
