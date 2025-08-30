import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Book Your Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to indulge in luxury? Contact us to schedule your personalized beauty treatment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="gradient-card shadow-soft border-0">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Visit Us</h3>
                    <p className="text-muted-foreground">123 Beauty Avenue, Luxury District, City 12345</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card shadow-soft border-0">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Call Us</h3>
                    <p className="text-muted-foreground">(555) 123-BEAUTY</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card shadow-soft border-0">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email Us</h3>
                    <p className="text-muted-foreground">hello@bellabeauty.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card shadow-soft border-0">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Opening Hours</h3>
                    <div className="text-muted-foreground text-sm">
                      <p>Mon - Fri: 9:00 AM - 7:00 PM</p>
                      <p>Sat: 9:00 AM - 6:00 PM</p>
                      <p>Sun: 10:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="flex flex-col justify-center">
            <div className="bg-gradient-hero p-8 rounded-2xl shadow-elegant text-center">
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Transform?
              </h3>
              <p className="text-white/90 mb-6 text-lg">
                Book your appointment today and discover the luxury you deserve. 
                Our beauty experts are waiting to create your perfect experience.
              </p>
              <Button size="lg" variant="secondary" className="shadow-soft transition-bounce">
                Schedule Consultation
              </Button>
            </div>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground mb-4">Follow us for beauty tips & inspiration</p>
              <div className="flex justify-center space-x-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center cursor-pointer transition-bounce hover:shadow-glow">
                  <span className="text-primary-foreground font-semibold">f</span>
                </div>
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center cursor-pointer transition-bounce hover:shadow-glow">
                  <span className="text-primary-foreground font-semibold">i</span>
                </div>
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center cursor-pointer transition-bounce hover:shadow-glow">
                  <span className="text-primary-foreground font-semibold">t</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;