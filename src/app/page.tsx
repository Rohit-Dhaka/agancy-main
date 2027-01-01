import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import FeaturedProjects from "@/components/sections/FeaturedProjects"; 
import StartProject from "@/components/sections/StartProject";
import Gallery from "@/components/sections/Gallery";
import Technologies from "@/components/sections/Technologies";
import Industries from "@/components/sections/Industries";
import Services from "@/components/sections/Services";
import BlogSlider from "@/components/sections/BlogSlider";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      {/* <Stats /> */}
      <Services />
      <FeaturedProjects /> 
      <Process />
      <Technologies />
      <About />
      <Testimonials />
      <Industries />
      <Gallery />
      <BlogSlider />
      <Faq />
      <StartProject />
    </>
  );
}