import Calculator from "@/components/Calculator";
import Faq from "@/components/Faq";
import Help from "@/components/Help";
import Hero from "@/components/Hero";
import Loans from "@/components/Loans";
import Reviews from "@/components/Reviews";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import Statement from "@/components/Statement";
import Steps from "@/components/Steps";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Loans />
        <Statement />
        <Help />
        <Steps />
        <Calculator />
        <Reviews />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
