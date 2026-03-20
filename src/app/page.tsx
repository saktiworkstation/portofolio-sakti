import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MouseGradient from "@/components/MouseGradient";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0b] overflow-x-hidden noise-overlay">
      {/* Subtle grid background */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />

      {/* Mouse-following radial gradient */}
      <MouseGradient />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Services />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
