import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X, Clock, MapPin } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Guriga", href: "#hero" },
    { name: "Adeegyada", href: "#services" },
    { name: "Dhakhaatiirta", href: "#doctors" },
    { name: "Nagu Saabsan", href: "#about" },
    { name: "Nala Xiriir", href: "#contact" },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-sm">
        <div className="container mx-auto px-4 flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>24/7 Furanyahay</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Mogadishu, Somalia</span>
            </div>
          </div>
          <a href="tel:+252617123456" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Phone className="w-4 h-4" />
            <span className="font-semibold">+252 617 123 456</span>
          </a>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-card/95 backdrop-blur-md sticky top-0 z-50 hospital-soft-shadow">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl hospital-gradient flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">+</span>
              </div>
              <div>
                <h1 className="text-xl font-display font-bold text-foreground">Hayat Hospital</h1>
                <p className="text-xs text-muted-foreground">Caafimaadkaaga, Muhiimadkeenna</p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-foreground/80 hover:text-primary font-medium transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <Button variant="hero" size="lg">
                Ballan Qabso
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-card border-t border-border">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-foreground/80 hover:text-primary font-medium py-2 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button variant="hero" size="lg" className="mt-2">
                Ballan Qabso
              </Button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
