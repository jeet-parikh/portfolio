import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mark } from "@/components/kit/mark";
import { Arrow, Pill, productHref } from "@/components/kit/parts";
import { Walk } from "@/components/kit/walk";
import { projects } from "@/data/projects";
import { publicSrc } from "@/lib/base-path";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  return project
    ? {
        title: `${project.title}, by Jeet Parikh`,
        description: project.intro,
      }
    : {};
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <main className="product">
      <div className="product-top">
        <a
          className="home"
          href={publicSrc("/")}
          aria-label="Jeet Parikh, home"
        >
          <Mark />
        </a>
        <a className="text-link" href={publicSrc("/#work")}>
          All work
        </a>
      </div>
      <header>
        <h1 className="title">{project.title}</h1>
        <p>{project.intro}</p>
      </header>
      <Walk id={project.id} steps={project.steps} />
      <div className="product-foot">
        <p>{project.about}</p>
        <div>
          {project.liveUrl && (
            <Pill href={project.liveUrl} solid>
              Try it
            </Pill>
          )}
          <Pill href={project.githubUrl}>See the code</Pill>
        </div>
      </div>
      <a className="product-next" href={productHref(next.id)}>
        <span>Next</span>
        <span className="sub">{next.title}</span>
        <Arrow />
      </a>
    </main>
  );
}
