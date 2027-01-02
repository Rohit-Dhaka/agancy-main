import React from 'react'

const FeaturedProjects = () => {
  return (
    <div>FeaturedProjects</div>
  )
}

export default FeaturedProjects



// import type { CSSProperties } from "react";
// import Link from "next/link";
// import { cacheLife } from "next/cache";
// import { ArrowRight, ArrowUpRight } from "lucide-react";
// import Container from "@/components/ui/Container";
// import Button from "@/components/ui/Button";
// import { getProjects, imageUrl, type ProjectCard } from "@/lib/portfolio";

// // This section stays dark, even when the rest of the site is in light mode
// const darkColors = {
//   "--c-canvas": "#000000",
//   "--c-foreground": "#ffffff",
//   "--c-primary": "#a78bfa",
//   "--c-primary-foreground": "#000000",
// } as CSSProperties;

// // Uneven heights, repeated in this order. The image is cropped to match each shape
// const shapes = [
//   { ratio: "aspect-[3/4]", crop: "c_fill,w_800,h_1067" },
//   { ratio: "aspect-square", crop: "c_fill,w_800,h_800" },
//   { ratio: "aspect-[4/5]", crop: "c_fill,w_800,h_1000" },
//   { ratio: "aspect-[4/3]", crop: "c_fill,w_800,h_600" },
//   { ratio: "aspect-[2/3]", crop: "c_fill,w_800,h_1200" },
//   { ratio: "aspect-[5/6]", crop: "c_fill,w_800,h_960" },
// ];

// function Pin({ project, index }: { project: ProjectCard; index: number }) {
//   const shape = shapes[index % shapes.length];

//   return (
//     <Link href={`/portfolio/${project.slug}`} className="group mb-5 block break-inside-avoid">
//       <div className={`relative overflow-hidden rounded-3xl bg-primary/20 ${shape.ratio}`}>
//         {project.thumbnail && (
//           // eslint-disable-next-line @next/next/no-img-element
//           <img
//             src={imageUrl(project.thumbnail.url, `${shape.crop},f_auto,q_auto`)}
//             alt={project.thumbnail.alt || project.title}
//             loading="lazy"
//             className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
//           />
//         )}

//         <span className="absolute left-4 top-4 rounded-full bg-canvas/80 px-3 py-1 text-xs font-bold text-foreground">
//           {project.category}
//         </span>
//         <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
//           <ArrowUpRight className="size-5" aria-hidden="true" />
//         </span>
//       </div>

//       <div className="px-2 pt-3">
//         <h3 className="font-heading text-xl font-bold text-foreground transition-colors group-hover:text-primary">
//           {project.title}
//         </h3>
//         <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-foreground/70">{project.shortDescription}</p>
//         {project.technologies.length > 0 && (
//           <p className="mt-2 text-xs font-bold text-primary">{project.technologies.slice(0, 3).join(", ")}</p>
//         )}
//       </div>
//     </Link>
//   );
// }

// // Cached, so the fetch can run while the page is prerendered
// async function getFeaturedProjects(): Promise<ProjectCard[]> {
//   "use cache";

//   try {
//     const { items } = await getProjects({ featured: true, sort: "featured", limit: 9 });
//     cacheLife("hours");
//     return items;
//   } catch (error) {
//     console.error("Could not load featured projects", error);
//     cacheLife("minutes"); // try again soon
//     return [];
//   }
// }

// export default async function FeaturedProjects() {
//   const items = await getFeaturedProjects();

//   // No featured projects or the API failed: hide the whole section
//   if (items.length === 0) return null;

//   return (
//     <section style={darkColors} className="bg-canvas py-16 text-foreground sm:py-20 lg:py-28">
//       <Container className="px-4 sm:px-6">
//         <div className="mx-auto max-w-2xl text-center">
//           <p className="font-heading text-base font-bold text-primary">Our work</p>
//           <h2 className="mt-3 font-heading text-4xl font-bold leading-tight sm:text-5xl">Work we are proud of</h2>
//           <p className="mt-4 text-base text-foreground/75 sm:text-lg">
//             A few recent projects that show how we turn ideas into products people enjoy using.
//           </p>
//         </div>

//         {/* Masonry columns: 1 on phones, 2 on tablets, 3 on desktop */}
//         <div className="mt-12 gap-5 sm:columns-2 lg:columns-3">
//           {items.map((project, index) => (
//             <Pin key={project.id} project={project} index={index} />
//           ))}
//         </div>

//         <div className="mt-8 text-center">
//           <Button href="/portfolio" variant="light">
//             View all projects
//             <ArrowRight className="size-4" aria-hidden="true" />
//           </Button>
//         </div>
//       </Container>
//     </section>
//   );
// }