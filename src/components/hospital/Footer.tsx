import { Heart, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Guriga", href: "#hero" },
    { name: "Adeegyada", href: "#services" },
    { name: "Dhakhaatiirta", href: "#doctors" },
    { name: "Nagu Saabsan", href: "#about" },
    { name: "Nala Xiriir", href: "#contact" },
  ];

  const services = [
    "Wadnaha & Dhiigmarinta",
    "Umuliso & Carruurta",
    "Maskaxda & Neerfaha",
    "Lafo-xubinta",
    "Indhaha",
    "Xaaladaha Degdegga",
  ];

  return (
    <footer className="bg-hospital-navy text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl hospital-gradient flex items-center justify-center">
                <span className="text-2xl font-bold">+</span>
              </div>
              <div>
                <h3 className="text-xl font-display font-bold">Hayat Hospital</h3>
                <p className="text-xs text-primary-foreground/70">Caafimaadkaaga, Muhiimadkeenna</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
              Hayat Hospital waa cusbitaal casri ah oo bixiya adeegyo caafimaad oo tayo sare leh 
              dadka reer Soomaaliyeed. Waxaan furnahay 24/7.
            </p>
            <div className="flex items-center gap-2 text-accent">
              <Phone className="w-4 h-4" />
              <span className="font-semibold">+252 617 123 456</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Linkiyada Degdega</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Adeegyada</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-primary-foreground/70 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Xiriirka</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  Wadada KM4, Mogadishu, Somalia
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  +252 617 123 456
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  info@hayathospital.so
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
            <p>
              © {currentYear} Hayat Hospital. Xuquuqda oo dhan way dhowranyihiin.
            </p>
            <p className="flex items-center gap-1">
              Loo sameeyay <Heart className="w-4 h-4 text-destructive" /> Soomaaliya
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
