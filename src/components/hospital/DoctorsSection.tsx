import { Facebook, Twitter, Linkedin } from "lucide-react";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";

const doctors = [
  {
    name: "Dr. Maxamed Cali",
    specialty: "Takhasuska Wadnaha",
    image: doctor1,
    experience: "15 sano waayo-aragnimo",
  },
  {
    name: "Dr. Faadumo Xasan",
    specialty: "Takhasuska Carruurta",
    image: doctor2,
    experience: "12 sano waayo-aragnimo",
  },
  {
    name: "Dr. Cabdi Nuur",
    specialty: "Takhasuska Maskaxda",
    image: doctor3,
    experience: "20 sano waayo-aragnimo",
  },
];

const DoctorsSection = () => {
  return (
    <section id="doctors" className="py-20 bg-hospital-teal-light">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Dhakhaatiirada
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            La Kulan Dhakhaatiiradayada Xirfadda Leh
          </h2>
          <p className="text-muted-foreground text-lg">
            Dhakhaatiiradayada waxay haystaan waayo-aragnimo fog oo danyeelka 
            caafimaadka ah, waxayna diyaar u yihiin inay ku caawiyaan.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.name}
              className="group bg-card rounded-2xl overflow-hidden hospital-card-shadow hover:hospital-elevated-shadow transition-all duration-500 animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Social Links */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="p-6 text-center">
                <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                  {doctor.name}
                </h3>
                <p className="text-primary font-medium mb-2">{doctor.specialty}</p>
                <p className="text-muted-foreground text-sm">{doctor.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
