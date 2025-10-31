import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Code, Rocket, Shield } from "lucide-react";

const About = () => {
  const technologies = [
    "YOLOv8 - Object Detection",
    "CNN - Image Classification",
    "LLM (Gemini API) - Natural Language Processing",
    "REST APIs - Backend Communication",
    "Docker - Containerization",
    "Kubernetes - Orchestration",
    "React & TypeScript - Frontend",
    "TailwindCSS - Styling",
  ];

  return (
    <div className="pt-24 pb-12 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-center mb-4">
            <span className="gradient-text">About RoadSense AI</span>
          </h1>
          <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Integrating AI and citizen data for safer roads through intelligent monitoring and predictive maintenance
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="card-glow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To revolutionize road infrastructure management through AI-powered detection and predictive maintenance, making roads safer for everyone.
                </p>
              </CardContent>
            </Card>

            <Card className="card-glow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Code className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Technology</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Leveraging cutting-edge AI models, computer vision, and cloud infrastructure to deliver real-time insights and actionable data.
                </p>
              </CardContent>
            </Card>

            <Card className="card-glow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Rocket className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Future Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Expanding to nationwide predictive maintenance with live data integration, IoT sensors, and automated reporting systems.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="card-glow mb-12">
            <CardHeader>
              <CardTitle>Technologies Used</CardTitle>
              <CardDescription>
                Built with industry-leading tools and frameworks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center space-x-3 bg-secondary p-4 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-sm font-medium">{tech}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="card-glow">
            <CardHeader>
              <CardTitle>Future Scope</CardTitle>
              <CardDescription>
                Our roadmap for expanding RoadSense AI capabilities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <span className="text-xs text-primary font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Nationwide Coverage</h4>
                    <p className="text-sm text-muted-foreground">
                      Scale the platform to cover major cities across India with real-time monitoring
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <span className="text-xs text-primary font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">IoT Integration</h4>
                    <p className="text-sm text-muted-foreground">
                      Deploy IoT sensors for continuous monitoring and early warning systems
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <span className="text-xs text-primary font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Mobile Application</h4>
                    <p className="text-sm text-muted-foreground">
                      Launch a citizen-facing mobile app for easy reporting with QR code scanning
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <span className="text-xs text-primary font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Government Integration</h4>
                    <p className="text-sm text-muted-foreground">
                      Collaborate with municipal corporations for automated maintenance workflows
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
      </motion.div>
    </div>
  );
};

export default About;
