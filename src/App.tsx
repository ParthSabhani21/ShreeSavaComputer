import { Toaster } from "./components/ui/sonner";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { ContactForm } from "./components/ContactForm";
import { Footer } from "./components/Footer";
import { Preloader } from "./components/Preloader";
import { FavIcon } from "./FavIcon";

export default function App() {
  return (
    <div className="min-h-screen">
      <FavIcon />
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <WhyChooseUs />
        <ContactForm />
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}