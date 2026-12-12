import { useEffect } from "react";
import WhyMalaysia from "../sections/WhyMalaysia";
import Programs from "../sections/Programs";
import Universities from "../sections/Universities";
import HowItWorks from "../sections/HowItWorks";
import Services from "../sections/Services";
import Testimonials from "../sections/Testimonials";
import FAQ from "../sections/FAQ";
import FinalCTA from "../sections/FinalCTA";

export default function BelowFold() {
  // Deep links like /#faq: the target only exists once this chunk has rendered.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <WhyMalaysia />
      <Programs />
      <Universities />
      <HowItWorks />
      <Services />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
