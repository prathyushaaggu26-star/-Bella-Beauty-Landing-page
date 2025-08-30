import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-beauty.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Luxurious beauty parlour with elegant spa setting"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground leading-tight">
            Discover Your
            <span className="block gradient-accent bg-clip-text text-transparent">
              Natural Beauty
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Indulge in luxury treatments designed to enhance your natural radiance. 
            Experience personalized beauty care in our serene sanctuary.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="shadow-elegant transition-bounce hover:shadow-glow">
              Book Your Treatment
            </Button>
            <Button variant="outline" size="lg" className="transition-smooth">
              View Services
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-5"></div>
    </section>
  );
};

export default Hero;