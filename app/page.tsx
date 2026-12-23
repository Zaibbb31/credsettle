import Benefits from "@/components/Benefits";
import Hero from "@/components/Hero";
import Reviews from "@/components/Reviews";
import SiteFooter from "@/components/SiteFooter";
import Services from "@/components/Services";
import SiteNav from "@/components/SiteNav";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Services />
        <Benefits />
        <Reviews />
      </main>
      <SiteFooter />
    </>
  );
}
