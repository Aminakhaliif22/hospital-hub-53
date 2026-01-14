import { 
  Heart, 
  Baby, 
  Brain, 
  Bone, 
  Eye, 
  Stethoscope,
  Syringe,
  Activity
} from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Wadnaha & Dhiigmarinta",
    description: "Baaritaan iyo daaweyn wadnaha iyo dhiigmarinta oo casri ah.",
    color: "hospital-teal",
  },
  {
    icon: Baby,
    title: "Umuliso & Carruurta",
    description: "Daryeel khaas ah hooyooyinka uurka leh iyo carruurta yaryar.",
    color: "hospital-blue",
  },
  {
    icon: Brain,
    title: "Maskaxda & Neerfaha",
    description: "Dhakhaatiir ku takhasusay cudurrada maskaxda iyo neerfaha.",
    color: "hospital-green",
  },
  {
    icon: Bone,
    title: "Lafo-xubinta",
    description: "Daaweynta lafaha, murqaha iyo xubnaha jidhka.",
    color: "hospital-teal",
  },
  {
    icon: Eye,
    title: "Indhaha",
    description: "Baaritaan indho oo dhamaystiran iyo qalliimaha indhaha.",
    color: "hospital-blue",
  },
  {
    icon: Stethoscope,
    title: "Guud ahaan",
    description: "Adeegyada caafimaadka guud iyo baaritaanka jir-ahaaneed.",
    color: "hospital-green",
  },
  {
    icon: Syringe,
    title: "Shubbalka & Qalliinka",
    description: "Qalliimooyin casri ah oo la sameynayo aaladaha ugu casrisan.",
    color: "hospital-teal",
  },
  {
    icon: Activity,
    title: "Xaaladaha Degdegga",
    description: "Adeeg 24/7 xaaladaha caafimaadka degdegga ah.",
    color: "hospital-blue",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Adeegyadayada
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Adeegyada Caafimaad ee Aan Bixino
          </h2>
          <p className="text-muted-foreground text-lg">
            Waxaan bixinaa adeegyo caafimaad oo kala duwan kuwaas oo daboolaya 
            dhamaan baahiyaha caafimaadka ee qoyskaaga.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-6 hospital-card-shadow hover:hospital-elevated-shadow transition-all duration-500 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-xl bg-${service.color}-light flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className={`w-7 h-7 text-${service.color}`} />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
