import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TrustStats from "@/components/sections/TrustStats";
import WhyUs from "@/components/sections/WhyUs";
import Packages from "@/components/sections/Packages";
import HowItWorks from "@/components/sections/HowItWorks";
import ContactForm from "@/components/sections/ContactForm";
import About from "@/components/sections/About";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustStats />
      <WhyUs />
      <Packages />
      <HowItWorks />
      <ContactForm />
      <About />
      <Footer />
    </main>
  );
}
