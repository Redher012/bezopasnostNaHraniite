import { Navigation } from "@/app/components/Navigation";
import { Hero } from "@/app/components/Hero";
import { Services } from "@/app/components/Services";
import { About } from "@/app/components/About";
import { ContactForm } from "@/app/components/ContactForm";
import { Footer } from "@/app/components/Footer";
import { Toaster } from "@/app/components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-white w-full">
      <Navigation />
      <Hero />
      <Services />
      <About />
      <ContactForm />
      <Footer />
      <Toaster />
    </div>
  );
}
