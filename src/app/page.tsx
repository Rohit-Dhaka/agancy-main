import Hero from "@/components/sections/Hero";
import FourCards from "@/components/sections/FourCards";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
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
      <FourCards />
      <About />
      <Process />
      <StartProject />
      <Gallery />
      <Technologies />
      <Industries />
      <Services />
      <BlogSlider />
      <Testimonials />
      <Faq />
    </>
  );
}