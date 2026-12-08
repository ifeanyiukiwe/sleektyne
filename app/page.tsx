import Hero from "./components/Hero";
import Accreditations from "./components/Accreditations";
import Services from "./components/Services";
import Emergency from "./components/Emergency";
import Reviews from "./components/Reviews";
import WhyChooseUs from "./components/WhyChooseUs";
import Areas from "./components/Areas";
import Footer from "./components/Footer";
import QuoteForm from "./components/QuoteForm";
import Brands from "./components/Brands";
import { Suspense } from "react";
export default function Home() {
  return (
    <>
      <main>
        <Hero />

        <Accreditations />
        <Services />
        <Brands />
        <Emergency />
        <Reviews />
        <WhyChooseUs />
        <Areas />
        <Suspense fallback={null}>
          <QuoteForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
