import { CheckCircle, Award, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  "Dhakhaatiir xirfad iyo waayo-aragnimo leh",
  "Aaladaha caafimaad ee ugu casrisan",
  "Adeeg 24 saacadood maalintii",
  "Qiimaha la gaari karo",
  "Daaweyn la isku halayn karo",
  "Bukaan-galinta degdegga ah",
];

const stats = [
  { icon: Award, value: "15+", label: "Sano Waayo-aragnimo" },
  { icon: Users, value: "50+", label: "Dhakhaatiir Xirfad leh" },
  { icon: Heart, value: "10K+", label: "Bukaan La Daaweeyay" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-left">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              Nagu Saabsan
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Cusbitaalka Ugu Horeeyay ee Casriga ah ee Soomaaliya
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Hayat Hospital waxay ahayd cusbitaal loogu talagalay inay bixiso adeegyo 
              caafimaad oo tayo sare leh dadka reer Soomaaliyeed. Waxaan ku faanayaa 
              dhakhaatiir ku takhasusay qaybaha kala duwan ee caafimaadka.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Ujeedadeennu waa inaan bixino daaweyn caafimaad oo la isku halayn karo, 
              iyadoo la isticmaalayo farsamooyin iyo aalado casri ah, halka aan xoojinayno 
              in bukaan kastaa lagu siiyo daryeel gaar ah oo si fiican u dabbaqan.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <Button variant="hero" size="lg">
              Wax Badan Ka Ogow
            </Button>
          </div>

          {/* Right Content - Stats Cards */}
          <div className="animate-fade-in-right">
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-hospital-teal-light rounded-full blur-3xl opacity-50" />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-hospital-blue-light rounded-full blur-3xl opacity-50" />
              
              {/* Stats Cards */}
              <div className="relative grid gap-6">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="bg-card rounded-2xl p-6 hospital-card-shadow flex items-center gap-6 hover:hospital-elevated-shadow transition-all duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-16 h-16 rounded-xl hospital-gradient flex items-center justify-center">
                      <stat.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div>
                      <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                      <p className="text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
