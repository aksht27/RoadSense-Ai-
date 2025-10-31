const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-8 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-3 gradient-text">RoadSense AI</h3>
            <p className="text-sm text-muted-foreground">
              Intelligent Road Infrastructure Monitoring and Predictive Maintenance System
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Connect</h4>
            <p className="text-sm text-muted-foreground">
              Building smarter, safer roads with AI technology
            </p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          © 2025 RoadSense AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
