import { Button } from "@/components/ui/button";
import aboutImage from "@/assets/about-treatment.jpg";

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img 
                src={aboutImage} 
                alt="Professional beauty therapist providing skincare treatment"
                className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-elegant"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-accent rounded-full shadow-glow"></div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Where Beauty
              <span className="block text-primary">Meets Expertise</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              With over 10 years of experience in the beauty industry, our team of certified 
              professionals is dedicated to providing you with exceptional service and 
              transformative results.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We believe that every client deserves personalized attention and care. 
              Using only the finest products and latest techniques, we create a sanctuary 
              where you can relax, rejuvenate, and rediscover your inner glow.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
            </div>

            <Button size="lg" className="shadow-elegant transition-bounce">
              Meet Our Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;