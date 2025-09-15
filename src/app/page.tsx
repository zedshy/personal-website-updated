import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ContactInfo from "@/components/ContactInfo";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import ScrollProgress from "@/components/ScrollProgress";
import ErrorBoundary from "@/components/ErrorBoundary";

export default function Home() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <ScrollProgress />
        <Navigation />
        <PageTransition>
          <Hero />
          <ContactInfo />
          <About />
          <Skills />
          <Experience />
          <Footer />
        </PageTransition>
      </div>
    </ErrorBoundary>
  );
}
