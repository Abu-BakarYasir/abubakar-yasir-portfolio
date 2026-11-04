import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Skills } from "@/components/home/Skills";
import { Work } from "@/components/home/Work";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Experience />
      <Work />
      <Skills />
      <Contact />
    </main>
  );
}
