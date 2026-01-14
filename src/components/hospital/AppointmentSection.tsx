import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, User, Phone, Mail, MessageSquare } from "lucide-react";

const departments = [
  "Wadnaha & Dhiigmarinta",
  "Umuliso & Carruurta",
  "Maskaxda & Neerfaha",
  "Lafo-xubinta",
  "Indhaha",
  "Guud ahaan",
  "Xaaladaha Degdegga",
];

const AppointmentSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    department: "",
    date: "",
    time: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Appointment submitted:", formData);
    // Handle form submission
  };

  return (
    <section id="appointment" className="py-20 bg-hospital-teal-light">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              Ballan Qabso
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Qabso Ballan Dhakhtarka
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Buuxi foomka hoose si aad u qabsato ballan dhakhtarka. Waan kuu soo wici doonaa 
              si aan u xaqiijino ballantaada.
            </p>
          </div>

          {/* Appointment Form */}
          <form onSubmit={handleSubmit} className="bg-card rounded-3xl p-8 md:p-10 hospital-elevated-shadow">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  Magacaaga
                </label>
                <Input
                  type="text"
                  placeholder="Gali magacaaga"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="h-12 rounded-xl border-border/50 focus:border-primary"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  Telefoonka
                </label>
                <Input
                  type="tel"
                  placeholder="+252 6XX XXX XXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="h-12 rounded-xl border-border/50 focus:border-primary"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  Email-ka
                </label>
                <Input
                  type="email"
                  placeholder="magacaaga@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="h-12 rounded-xl border-border/50 focus:border-primary"
                />
              </div>

              {/* Department */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  Qaybta
                </label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full h-12 px-4 rounded-xl border border-border/50 bg-background text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Dooro qaybta</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  Taariikhda
                </label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="h-12 rounded-xl border-border/50 focus:border-primary"
                />
              </div>

              {/* Time */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  Waqtiga
                </label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="h-12 rounded-xl border-border/50 focus:border-primary"
                />
              </div>

              {/* Message */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  Fariin dheeraad ah
                </label>
                <Textarea
                  placeholder="Qor wixii faahfaahin ah oo ku saabsan xaaladaada..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="min-h-[120px] rounded-xl border-border/50 focus:border-primary resize-none"
                />
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button type="submit" variant="hero" size="xl" className="w-full md:w-auto">
                Dir Codsiga Ballanta
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
