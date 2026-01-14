import Header from "@/components/hospital/Header";
import HeroSection from "@/components/hospital/HeroSection";
import ServicesSection from "@/components/hospital/ServicesSection";
import DoctorsSection from "@/components/hospital/DoctorsSection";
import AboutSection from "@/components/hospital/AboutSection";
import AppointmentSection from "@/components/hospital/AppointmentSection";
import ContactSection from "@/components/hospital/ContactSection";
import Footer from "@/components/hospital/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <DoctorsSection />
        <AboutSection />
        <AppointmentSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
