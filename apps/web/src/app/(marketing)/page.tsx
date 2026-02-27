import Hero from "@/components/landing-page/Hero";
import Features from "@/components/landing-page/Features";
import ProblemSolution from "@/components/landing-page/ProblemSolution";
import HowItWorks from "@/components/landing-page/HowItWorks";
import Benefits from "@/components/landing-page/Benefits";
import Testimonials from "@/components/landing-page/Testimonials";
import Pricing from "@/components/landing-page/Pricing";
import FinalCTA from "@/components/landing-page/FinalCTA";
import FAQ from "@/components/landing-page/FAQ";
import SocialProof from "@/components/landing-page/SocialProof";

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Features />
      <ProblemSolution />
      <HowItWorks />
      <Benefits />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  );
}
