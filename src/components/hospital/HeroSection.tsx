import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Users, Clock } from "lucide-react";
import heroImage from "@/assets/hospital-hero.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hayat Hospital"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hospital-hero-gradient" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-in">
            <ShieldCheck className="w-5 h-5 text-primary-foreground" />
            <span className="text-primary-foreground text-sm font-medium">
              Cusbitaalka ugu Wanaagsan ee Soomaaliya
            </span>
          </div>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Caafimaadkaaga waa <br />
            <span className="text-accent">Muhiimadkeenna</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Hayat Hospital waxaa ka shaqeeya dhakhatiir tayo sare leh oo ku xeel dheer daryeelka caafimaadka casriga ah. 
            Waxaan bixinaa adeegyo caafimaad oo dhamaystiran 24 saacadood maalintii.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Button variant="hero" size="xl" className="group">
              Ballan Qabso Hadda
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="heroOutline" size="xl">
              La Xiriir Dhakhtarka
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <Users className="w-5 h-5 text-accent" />
                <span className="text-2xl md:text-3xl font-bold text-primary-foreground">50+</span>
              </div>
              <p className="text-primary-foreground/80 text-sm">Dhakhaatiir Xirfad leh</p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <ShieldCheck className="w-5 h-5 text-accent" />
                <span className="text-2xl md:text-3xl font-bold text-primary-foreground">10K+</span>
              </div>
              <p className="text-primary-foreground/80 text-sm">Bukaan La Daaweeyay</p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <Clock className="w-5 h-5 text-accent" />
                <span className="text-2xl md:text-3xl font-bold text-primary-foreground">24/7</span>
              </div>
              <p className="text-primary-foreground/80 text-sm">Adeeg Joogto ah</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
