import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import servicesImage from "@/assets/services-collage.jpg";

const services = [
  {
    title: "Signature Facial",
    description: "Rejuvenating facial treatment with premium skincare products",
    price: "From $120",
    duration: "60 min"
  },
  {
    title: "Classic Manicure",
    description: "Professional nail care with luxury polish application",
    price: "From $45",
    duration: "45 min"
  },
  {
    title: "Makeup Artistry",
    description: "Professional makeup for special occasions and events",
    price: "From $80",
    duration: "90 min"
  },
  {
    title: "Eyebrow Shaping",
    description: "Precision eyebrow sculpting and tinting services",
    price: "From $35",
    duration: "30 min"
  },
  {
    title: "Anti-Aging Treatment",
    description: "Advanced skincare therapy for youthful, glowing skin",
    price: "From $150",
    duration: "75 min"
  },
  {
    title: "Bridal Package",
    description: "Complete beauty makeover for your special day",
    price: "From $300",
    duration: "3 hours"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our Premium Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Indulge in our carefully curated beauty treatments, designed to enhance your natural elegance
          </p>
        </div>

        {/* Services Image */}
        <div className="mb-16">
          <img 
            src={servicesImage} 
            alt="Beauty salon services including facial, manicure, and makeup"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-elegant object-cover h-64 md:h-80"
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="gradient-card shadow-soft transition-bounce hover:shadow-elegant hover:-translate-y-2 border-0">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-primary">{service.price}</span>
                  <span className="text-sm text-muted-foreground">{service.duration}</span>
                </div>
                <Button variant="outline" className="w-full transition-smooth">
                  Book Service
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;