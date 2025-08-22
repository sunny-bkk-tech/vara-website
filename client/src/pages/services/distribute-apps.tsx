import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone, Monitor, Zap, BarChart, Users, Globe } from "lucide-react";
import { Link } from "wouter";

export default function DistributeApps() {
  const features = [
    {
      icon: <Smartphone className="text-vara-purple text-2xl" />,
      title: "Cross-Platform Development",
      description: "Native apps for iOS and Android with shared codebase for efficiency"
    },
    {
      icon: <Monitor className="text-vara-cyan text-2xl" />,
      title: "App Store Optimization",
      description: "Optimized app listings to improve visibility and download rates"
    },
    {
      icon: <Zap className="text-vara-emerald text-2xl" />,
      title: "Performance Monitoring",
      description: "Real-time app performance tracking and optimization services"
    },
    {
      icon: <BarChart className="text-vara-blue text-2xl" />,
      title: "User Analytics",
      description: "Detailed user behavior analytics and engagement metrics"
    },
    {
      icon: <Users className="text-vara-purple text-2xl" />,
      title: "User Experience Design",
      description: "Intuitive UI/UX design that maximizes user engagement and retention"
    },
    {
      icon: <Globe className="text-vara-cyan text-2xl" />,
      title: "Global Distribution",
      description: "Worldwide app distribution and localization for multiple markets"
    }
  ];

  const benefits = [
    "Faster time-to-market deployment",
    "Cross-platform compatibility",
    "App store approval optimization",
    "Ongoing maintenance and updates",
    "Global market reach capability"
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-vara-cyan/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-vara-emerald/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Distribute</span><br />
              <span className="text-white">Apps</span>
            </h1>
            <p className="text-xl md:text-2xl text-black-300 max-w-4xl mx-auto leading-relaxed">
              Professional app distribution and development services for Android and iOS platforms with global reach.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Mobile App Development" 
                className="rounded-2xl shadow-2xl w-full h-auto" 
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl font-bold gradient-text">Expert App Development & Distribution</h2>
              <p className="text-black-300 text-lg leading-relaxed">
                Our team of experts provides app distribution and development services for platforms such as Android and iOS. We handle the complete lifecycle from development to global distribution and ongoing maintenance.
              </p>
              
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center text-black-300">
                    <div className="w-2 h-2 bg-vara-cyan rounded-full mr-3"></div>
                    {benefit}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 gradient-text">App Development Features</h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto">
              Comprehensive app development and distribution services for successful mobile applications
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-2xl hover:scale-105 transition-all duration-300"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-4 gradient-text">{feature.title}</h3>
                <p className="text-black-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center glass p-12 rounded-2xl"
          >
            <h2 className="text-4xl font-bold mb-6 gradient-text">Ready to Launch Your App?</h2>
            <p className="text-xl text-black-300 mb-8 max-w-3xl mx-auto">
              Partner with us for professional app development and global distribution services that ensure your app's success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="vara-gradient hover:shadow-xl animate-glow">
                  Start App Development <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="glass border-vara-cyan text-vara-cyan hover:bg-vara-cyan/10">
                  View All Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}