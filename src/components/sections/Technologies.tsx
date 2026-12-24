import type { IconType } from "react-icons";
import { FaReact, FaNodeJs, FaGitAlt, FaGithub, FaFigma, FaHtml5, FaCss3Alt } from "react-icons/fa";
import {
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiTypescript,
  SiFirebase,
  SiVercel,
  SiRender,
  SiPostman,
  SiFramer,
  SiMysql,
  SiAngular,
  SiSocketdotio,
  SiRailway,
  SiRazorpay,
  SiWebflow,
} from "react-icons/si";
import Container from "@/components/ui/Container";

type Tech = {
  name: string;
  icon: IconType;
  // Official logo color. Logos without a color are shown in the theme's white.
  color?: string;
};

// 25 items = a perfect 5 x 5 grid
const technologies: Tech[] = [
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Redux", icon: SiRedux, color: "#764ABC" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Node.js", icon: FaNodeJs, color: "#5FA04E" },
  { name: "Express.js", icon: SiExpress },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "GitHub", icon: FaGithub },
  { name: "Figma", icon: FaFigma, color: "#F24E1E" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "Vercel", icon: SiVercel },
  { name: "Render", icon: SiRender, color: "#6366F1" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  { name: "Framer", icon: SiFramer },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "Angular", icon: SiAngular, color: "#DD0031" },
  { name: "Socket.IO", icon: SiSocketdotio },
  { name: "Railway", icon: SiRailway },
  { name: "Razorpay", icon: SiRazorpay, color: "#3395FF" },
  { name: "Webflow", icon: SiWebflow, color: "#4353FF" },
];

export default function Technologies() {
  return (
    <section className="overflow-hidden bg-foreground py-16 text-canvas sm:py-20 lg:py-24">
      <Container className="px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="inline-flex items-center rounded-full bg-primary/50 px-4 py-2 text-sm font-semibold tracking-[0.2em]">
              Technology
            </span>

            <h2 className="mt-5 max-w-xl font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Built with the right <span className="sm:block">tools for the job.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-canvas/70 sm:text-lg">
              We combine proven technologies with modern tools to create digital products that are fast, scalable, and
              easy to maintain.
            </p>
          </div>

          {/* Icon grid with a purple glow behind it */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 m-auto h-[85%] w-[85%] rounded-full bg-gradient-to-r from-primary to-primary/40 blur-3xl"
            />

            <ul className="relative grid grid-cols-5 gap-1.5 sm:gap-2">
              {technologies.map(({ name, icon: Icon, color }) => (
                <li
                  key={name}
                  title={name}
                  className="group flex aspect-square items-center justify-center rounded-xl border border-canvas/10 bg-canvas/5 shadow-lg shadow-primary/10 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:bg-canvas/15"
                >
                  <Icon
                    aria-hidden="true"
                    className={`size-7 transition-transform duration-300 group-hover:scale-110 sm:size-9 lg:size-10 ${
                      color ? "" : "text-canvas"
                    }`}
                    style={color ? { color } : undefined}
                  />
                  <span className="sr-only">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}