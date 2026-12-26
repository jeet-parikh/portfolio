import { Contact } from "@/components/kit/contact";
import { Entrance } from "@/components/kit/entrance";
import { Experience } from "@/components/kit/experience";
import { Hero } from "@/components/kit/hero";
import { Life } from "@/components/kit/life";
import { Nav } from "@/components/kit/nav";
import { Arrow, ProjectTile } from "@/components/kit/parts";
import { Reveal } from "@/components/kit/reveal";
import { Title } from "@/components/kit/title";
import { Konami } from "@/components/site/konami";
import { deepdoc, projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Entrance>
        <a className="skip" href="#work">
          Skip to work
        </a>
        <Nav />
        <main id="top">
          <Hero />
          <section className="section" id="work" aria-labelledby="work-title">
            <Title id="work-title" lines={["Work"]} />
            <div className="work">
              {projects.map((project) => (
                <ProjectTile key={project.id} project={project} />
              ))}
            </div>
            <p className="also">
              Also{" "}
              <a
                className="text-link"
                href={deepdoc}
                target="_blank"
                rel="noreferrer"
              >
                DeepDoc
                <Arrow />
              </a>
              , a smaller one that answers questions about a PDF.
            </p>
          </section>
          <Experience />
          <Life />
          <Contact />
        </main>
        <Reveal />
      </Entrance>
      <Konami />
    </>
  );
}
