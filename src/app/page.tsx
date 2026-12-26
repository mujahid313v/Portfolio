import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import About from "../components/About";

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-6">
      <nav className="sticky top-0 bg-white/80 backdrop-blur-sm p-4 flex gap-4">
        <a href="#home">Home</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <About />
      <section id="contact" className="py-20">
        <h2 className="text-3xl font-bold">Contact</h2>
        <a href="mailto:mujahid.vhora@email.com" className="text-blue-600 underline">mujahid.vhora@email.com</a>
      </section>
    </main>
  );
}
