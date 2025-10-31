import HeroSection from "@/components/HeroSection";
import FeatureCard from "@/components/FeatureCard";
import { Brain, BarChart3, Users, Phone, AlertCircle, Shield, Ambulance } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const Index = () => {
  const features = [
    {
      icon: Brain,
      title: "AI Detection",
      description: "Detect potholes and road cracks using advanced image analysis powered by YOLOv8 and CNN.",
    },
    {
      icon: BarChart3,
      title: "Predictive Dashboard",
      description: "Monitor risk zones and contractor performance with real-time analytics and predictive insights.",
    },
    {
      icon: Users,
      title: "Citizen Reports",
      description: "Enable easy public participation with QR code scanning and mobile-friendly reporting.",
    },
  ];

  return (
    <>
      <HeroSection />

      <section className="py-20 container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.2}
            />
          ))}
        </div>
      </section>

      {/* Emergency Contact Numbers Section */}
      <section className="py-16 bg-gradient-to-b from-secondary/50 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <AlertCircle className="h-8 w-8 text-destructive" />
              <h2 className="text-3xl md:text-4xl font-bold">
                Emergency Contact Numbers
              </h2>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              In case of road emergencies or severe infrastructure damage, contact these authorities immediately
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="card-glow hover:shadow-xl transition-all duration-300 border-l-4 border-l-destructive h-full">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="h-14 w-14 rounded-full bg-destructive/10 flex items-center justify-center">
                      <Phone className="h-7 w-7 text-destructive" />
                    </div>
                    <h3 className="font-bold text-lg">Emergency Services</h3>
                    <a 
                      href="tel:112" 
                      className="text-3xl font-bold text-destructive hover:underline"
                    >
                      112
                    </a>
                    <p className="text-sm text-muted-foreground">
                      All emergencies (Police, Fire, Ambulance)
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="card-glow hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500 h-full">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="h-14 w-14 rounded-full bg-blue-500/10 flex items-center justify-center">
                      <Shield className="h-7 w-7 text-blue-500" />
                    </div>
                    <h3 className="font-bold text-lg">Police Helpline</h3>
                    <a 
                      href="tel:100" 
                      className="text-3xl font-bold text-blue-500 hover:underline"
                    >
                      100
                    </a>
                    <p className="text-sm text-muted-foreground">
                      Report accidents & traffic violations
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="card-glow hover:shadow-xl transition-all duration-300 border-l-4 border-l-green-500 h-full">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="h-14 w-14 rounded-full bg-green-500/10 flex items-center justify-center">
                      <Ambulance className="h-7 w-7 text-green-500" />
                    </div>
                    <h3 className="font-bold text-lg">Ambulance</h3>
                    <a 
                      href="tel:102" 
                      className="text-3xl font-bold text-green-500 hover:underline"
                    >
                      102
                    </a>
                    <p className="text-sm text-muted-foreground">
                      Medical emergencies & injuries
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="card-glow hover:shadow-xl transition-all duration-300 border-l-4 border-l-orange-500 h-full">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="h-14 w-14 rounded-full bg-orange-500/10 flex items-center justify-center">
                      <Phone className="h-7 w-7 text-orange-500" />
                    </div>
                    <h3 className="font-bold text-lg">Road Helpline</h3>
                    <a 
                      href="tel:1033" 
                      className="text-3xl font-bold text-orange-500 hover:underline"
                    >
                      1033
                    </a>
                    <p className="text-sm text-muted-foreground">
                      PWD & road maintenance issues
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-muted-foreground">
              💡 <strong>Tip:</strong> Save these numbers in your phone for quick access during emergencies
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Index;
