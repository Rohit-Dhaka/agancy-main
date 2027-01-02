"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Facebook, Instagram, LinkedinIcon, Reddit, XTwitter, YouTube } from "@/assets/icons/icons";
import LogoName from "@/assets/images/LogoName.svg";
import { useSite } from "@/components/providers/SiteProvider";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { getActiveLogos, type ActiveLogos } from "@/lib/api";
import { config } from "@/lib/config";

const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/atmo-code/?viewAsMember=true", Icon: LinkedinIcon },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61591380101361", Icon: Facebook },
  { name: "X", href: "https://x.com/atmocode", Icon: XTwitter },
  { name: "Reddit", href: "https://www.reddit.com/user/atmocode/", Icon: Reddit },
  { name: "Instagram", href: "https://www.instagram.com/atmocode.io/", Icon: Instagram },
  { name: "YouTube", href: "https://www.youtube.com/@atmocode", Icon: YouTube },
];

type FooterLink = { label: string; href: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Solutions", href: "/solutions" },
      { label: "Blog", href: config.blogUrl },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "UI/UX Design", href: "/services/ui-ux" },
      { label: "Development", href: "/services/website-development" },
      { label: "Maintenance", href: "/services/maintenance" },
      { label: "Web Apps", href: "/services/web-app" },
      { label: "Hosting", href: "/services/hosting" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

const legal: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];

// One gradient for the whole footer: black to --c-primary (globals.css)

const gradient = { background: "radial-gradient(ellipse 150% 130% at 100% 100%, var(--c-primary) 20%, var(--neutral-950) 65%)" };

const linkCls = [
  "group relative inline-block pb-1 text-sm opacity-70 transition-opacity duration-300 hover:opacity-100 active:opacity-100",
  "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-(--neutral-0) after:transition-transform after:duration-500",
  "hover:after:origin-left hover:after:scale-x-100 active:after:origin-left active:after:scale-x-100",
].join(" ");

const contactCls = "flex items-center gap-3 opacity-80 transition-opacity duration-300 hover:opacity-100";

function FooterNavLink({ label, href }: FooterLink) {
  return (
    <Link href={href} className={linkCls}>
      {label}
      <span className="absolute -right-2 -bottom-[2px] h-[5px] w-[5px] scale-0 rounded-full bg-(--neutral-0) transition-transform duration-300 group-hover:scale-100 group-hover:delay-300 group-active:scale-100" />
    </Link>
  );
}

function Column({ title, links, className = "" }: { title: string; links: FooterLink[]; className?: string }) {
  return (
    <nav aria-label={title} className={className}>
      <h3 className="pb-4 text-sm font-bold tracking-wide">{title}</h3>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <FooterNavLink {...link} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const { info } = useSite();
  const [logos, setLogos] = useState<ActiveLogos | null>(null);

  useEffect(() => {
    getActiveLogos().then(setLogos);
  }, []);

  // Navbar ki tarah: dark variant, na ho to light
  const logo = logos?.dark ?? logos?.light;

  return (
    <footer className="overflow-hidden text-(--neutral-0)" style={gradient}>
      <Container className="pt-14 sm:pt-20">
        <div className="grid gap-12 pb-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:pb-20">
          <div>
            {logo ? (
              <Link href="/" aria-label="Home" className="inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.url} alt={logo.alt || "Logo"} className="h-10 w-auto max-w-48 object-contain" />
              </Link>
            ) : (
              <Logo className="text-(--neutral-0)" />
            )}

            <p className="max-w-md pt-5 font-[family-name:var(--font-heading)] text-2xl leading-snug sm:text-3xl">
              {"We design and develop websites, web applications, and digital solutions for businesses."}
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-(--neutral-0) px-6 py-3 text-sm font-semibold text-(--neutral-950) transition duration-300 hover:-translate-y-0.5"
            >
              Start a project <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 content-start gap-x-8 gap-y-10 sm:grid-cols-3">
            {columns.map((column) => (
              <Column key={column.title} {...column} />
            ))}
            <Column title="Legal" links={legal} className="sm:hidden" />
          </div>
        </div>

        <div className="h-px w-full bg-(--neutral-800)" />

        {/* Bottom bar: contact | socials | legal */}
        <div className="flex flex-col items-center gap-6 py-7 text-center text-sm lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div className="flex flex-col items-center gap-2 lg:items-start">
            {info.email && (
              <a href={`mailto:${info.email}`} className={contactCls}>
                <Mail size={16} /> {info.email}
              </a>
            )}
            {info.phone && (
              <a href={`tel:${info.phone}`} className={contactCls}>
                <Phone size={16} /> {info.phone}
              </a>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="transition duration-300 hover:-translate-y-1 hover:scale-110"
              >
                <Icon />
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center gap-2 lg:items-end">
            <div className="hidden gap-5 sm:flex">
              {legal.map((link) => (
                <FooterNavLink key={link.label} {...link} />
              ))}
            </div>
            <p className="opacity-70">© 2027 Atmo Code. All rights reserved.</p>
          </div>
        </div>
      </Container>

      {/* Big brand name */}
      <Container className="pt-10 pb-4 sm:pt-16 sm:pb-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LogoName.src} alt="Atmo Code" className="h-auto w-full brightness-0 invert" />
      </Container>
    </footer>
  );
}


// "use client";
// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { Mail, Phone } from "lucide-react";
// import { Facebook, Instagram, LinkedinIcon, Reddit, XTwitter, YouTube } from "@/assets/icons/icons";
// import LogoName from "@/assets/images/LogoName.svg";
// import { useSite } from "@/components/providers/SiteProvider";
// import Container from "@/components/ui/Container";
// import Logo from "@/components/ui/Logo";
// import { getActiveLogos, type ActiveLogos } from "@/lib/api";
// import { config } from "@/lib/config";

// const socials = [
//   { name: "LinkedIn", href: "https://www.linkedin.com/company/atmo-code/?viewAsMember=true", Icon: LinkedinIcon },
//   { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61591380101361", Icon: Facebook },
//   { name: "X", href: "https://x.com/atmocode", Icon: XTwitter },
//   { name: "Reddit", href: "https://www.reddit.com/user/atmocode/", Icon: Reddit },
//   { name: "Instagram", href: "https://www.instagram.com/atmocode.io/", Icon: Instagram },
//   { name: "YouTube", href: "https://www.youtube.com/@atmocode", Icon: YouTube },
// ];

// type FooterLink = { label: string; href: string };

// const columns: { title: string; links: FooterLink[] }[] = [
//   {
//     title: "Quick Links",
//     links: [
//       { label: "Home", href: "/" },
//       { label: "About", href: "/about" },
//       { label: "Portfolio", href: "/portfolio" },
//       { label: "Solutions", href: "/solutions" },
//       { label: "Blog", href: config.blogUrl },
//     ],
//   },
//   {
//     title: "Services",
//     links: [
//       { label: "UI/UX Design", href: "/services/ui-ux" },
//       { label: "Development", href: "/services/website-development" },
//       { label: "Maintenance", href: "/services/maintenance" },
//       { label: "Web Apps", href: "/services/web-app" },
//       { label: "Hosting", href: "/services/hosting" },
//     ],
//   },
//   {
//     title: "Support",
//     links: [
//       { label: "FAQ", href: "/faq" },
//       { label: "Contact Us", href: "/contact" },
//     ],
//   },
// ];

// const legal: FooterLink[] = [
//   { label: "Privacy Policy", href: "/privacy-policy" },
//   { label: "Terms & Conditions", href: "/terms-conditions" },
// ];

// const linkCls = [
//   "group relative inline-block pb-1 text-sm opacity-70 transition-opacity duration-300 hover:opacity-100 active:opacity-100",
//   "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-500",
//   "hover:after:origin-left hover:after:scale-x-100 active:after:origin-left active:after:scale-x-100",
// ].join(" ");

// function FooterNavLink({ label, href }: FooterLink) {
//   return (
//     <Link href={href} className={linkCls}>
//       {label}
//       <span className="absolute -right-2 -bottom-[2px] h-[5px] w-[5px] scale-0 rounded-full bg-primary transition-transform duration-300 group-hover:scale-100 group-hover:delay-300 group-active:scale-100" />
//     </Link>
//   );
// }

// function Column({ title, links, className = "" }: { title: string; links: FooterLink[]; className?: string }) {
//   return (
//     <nav aria-label={title} className={className}>
//       <h3 className="pb-4 text-sm font-bold tracking-wide">{title}</h3>
//       <ul className="flex flex-col gap-3">
//         {links.map((link) => (
//           <li key={link.label}>
//             <FooterNavLink {...link} />
//           </li>
//         ))}
//       </ul>
//     </nav>
//   );
// }

// export default function Footer() {
//   const { info } = useSite();
//   const [logos, setLogos] = useState<ActiveLogos | null>(null);

//   useEffect(() => {
//     getActiveLogos().then(setLogos);
//   }, []);

//   // Navbar ki tarah: dark variant, na ho to light
//   const logo = logos?.dark ?? logos?.light;

//   return (
//     <footer className="bg-(--neutral-900) text-(--neutral-0)">
//       <Container className="pt-8 sm:pt-10">
//         <div className="rounded-2xl bg-gradient-to-b from-transparent sm:to-(--neutral-0) sm:p-px">
//           <div className="rounded-2xl bg-(--neutral-900) pt-8 sm:px-8 sm:pt-12 lg:px-[50px] lg:pt-[80px]">
//             <div className="grid gap-12 pb-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:pb-[60px]">
//               <div>
//                 {logo ? (
//                   <Link href="/" aria-label="Home" className="inline-block">
//                     {/* eslint-disable-next-line @next/next/no-img-element */}
//                     <img src={logo.url} alt={logo.alt || "Logo"} className="h-10 w-auto max-w-48 object-contain" />
//                   </Link>
//                 ) : (
//                   <Logo className="text-(--neutral-0)" />
//                 )}

//                 <p className="max-w-sm pt-3 text-sm opacity-70">
//                   {info.tagline || "We design and develop modern websites, web applications, and digital solutions for growing businesses."}
//                 </p>

//                 <div className="space-y-2 pt-5 text-sm opacity-70">
//                   {info.email && (
//                     <a href={`mailto:${info.email}`} className="flex items-center gap-3">
//                       <Mail size={16} /> {info.email}
//                     </a>
//                   )}
//                   {info.phone && (
//                     <a href={`tel:${info.phone}`} className="flex items-center gap-3">
//                       <Phone size={16} /> {info.phone}
//                     </a>
//                   )}
//                 </div>

//                 <div className="flex flex-wrap gap-4 pt-6">
//                   {socials.map(({ name, href, Icon }) => (
//                     <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="duration-300 hover:-translate-y-1 hover:scale-110">
//                       <Icon />
//                     </a>
//                   ))}
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 content-start gap-x-8 gap-y-10 sm:grid-cols-3">
//                 {columns.map((column) => (
//                   <Column key={column.title} {...column} />
//                 ))}
//                 <Column title="Legal" links={legal} className="sm:hidden" />
//               </div>
//             </div>

//             <div className="h-px w-full bg-gradient-to-r from-transparent via-(--neutral-0) to-transparent" />

//             <div className="flex flex-col items-center gap-3 py-5 text-center text-sm md:flex-row md:justify-between md:text-left">
//               <p> Atmo Code. All rights reserved.</p>
//               <div className="hidden gap-5 sm:flex">
//                 {legal.map((link) => (
//                   <FooterNavLink key={link.label} {...link} />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* eslint-disable-next-line @next/next/no-img-element */}
//         <img src={LogoName.src} alt="Atmo Code" className="h-auto w-full" />
//       </Container>
//     </footer>
//   );
// }