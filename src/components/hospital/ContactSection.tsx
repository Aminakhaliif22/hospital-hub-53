import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Cinwaanka",
    lines: ["shaariqo ", "Garowe,Puntland, Somalia"],
  },
  {
    icon: Phone,
    title: "Telefoonka",
    lines: ["+252 907 123 456", "+252 907 789 012"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@Aminahospital.so", "ballan@aminahospital.so"],
  },
  {
    icon: Clock,
    title: "Saacadaha Shaqada",
    lines: ["24/7 Furanyahay", "Maalin walba, Todobaadka oo dhan"],
  },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "Youtube" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Nala Xiriir
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Na La Soo Xiriir
          </h2>
          <p className="text-muted-foreground text-lg">
            Haddii aad qabtid su'aal ama aad u baahan tahay macluumaad dheeraad ah, 
            fadlan nagala soo xiriir.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={info.title}
              className="bg-card rounded-2xl p-6 text-center hospital-card-shadow hover:hospital-elevated-shadow transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl hospital-gradient flex items-center justify-center mx-auto mb-4">
                <info.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
              {info.lines.map((line) => (
                <p key={line} className="text-muted-foreground text-sm">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Map */}
        <div className="rounded-3xl overflow-hidden hospital-elevated-shadow h-[400px] bg-muted">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.4437000000003!2d45.3345!3d2.0469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMsKwMDInNDkuMiJOIDQ1wrAyMCcwNC4yIkU!5e0!3m2!1sen!2s!4v1600000000000!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Hayat Hospital Location"
          />
        </div>

        {/* Social Links */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Na Soo Raac Baraha Bulshada</p>
          <div className="flex justify-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:hospital-gradient hover:text-primary-foreground transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
