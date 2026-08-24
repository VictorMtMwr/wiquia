import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Industrial } from "@/components/Industrial";
import { NavBar } from "@/components/NavBar";
import { QuoteForm } from "@/components/QuoteForm";
import { Residential } from "@/components/Residential";
import { TrustIcons } from "@/components/TrustIcons";

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <TrustIcons />
        <Residential />
        <Industrial />
        <QuoteForm />
      </main>
      <Footer />
    </>
  );
}
