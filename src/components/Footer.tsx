const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-accent rounded-full"></div>
              <span className="text-xl font-semibold">Bella Beauty</span>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Where beauty meets expertise. Experience luxury treatments 
              designed to enhance your natural radiance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a href="#home" className="block text-primary-foreground/80 hover:text-primary-foreground transition-smooth">Home</a>
              <a href="#services" className="block text-primary-foreground/80 hover:text-primary-foreground transition-smooth">Services</a>
              <a href="#about" className="block text-primary-foreground/80 hover:text-primary-foreground transition-smooth">About</a>
              <a href="#contact" className="block text-primary-foreground/80 hover:text-primary-foreground transition-smooth">Contact</a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Popular Services</h3>
            <div className="space-y-2">
              <p className="text-primary-foreground/80">Signature Facial</p>
              <p className="text-primary-foreground/80">Makeup Artistry</p>
              <p className="text-primary-foreground/80">Bridal Package</p>
              <p className="text-primary-foreground/80">Anti-Aging Treatment</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2024 Bella Beauty. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;