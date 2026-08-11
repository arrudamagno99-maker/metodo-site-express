import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Opportunity from "@/components/Opportunity";
import Presentation from "@/components/Presentation";
import HowItWorks from "@/components/HowItWorks";
import WhatYouLearn from "@/components/WhatYouLearn";
import Content from "@/components/Content";
import Bonus from "@/components/Bonus";
import Audience from "@/components/Audience";
import BenefitsDifferentiators from "@/components/BenefitsDifferentiators";
import Price from "@/components/Price";
import Faq from "@/components/Faq";
import Disclaimer from "@/components/Disclaimer";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Opportunity />
        <Presentation />
        <HowItWorks />
        <WhatYouLearn />
        <Content />
        <Bonus />
        <Audience />
        <BenefitsDifferentiators />
        <Price />
        <Faq />
        <Disclaimer />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
