import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Home, Palette, MapPin, Eye, Smartphone, Clock } from "lucide-react";
import { Link } from "wouter";

export default function VRARRealEstate() {
  const features = [
    {
      icon: <Home className="text-vara-purple text-2xl" />,
      title: "Virtual Property Tours",
      description: "Immersive 3D walkthroughs that let buyers explore properties from anywhere in the world"
    },
    {
      icon: <Palette className="text-vara-cyan text-2xl" />,
      title: "Interior Customization",
      description: "Real-time furniture placement and material changes to visualize dream homes"
    },
    {
      icon: <MapPin className="text-vara-emerald text-2xl" />,
      title: "3D Floor Plans",
      description: "Interactive floor plans with detailed measurements and room specifications"
    },
    {
      icon: <Eye className="text-vara-blue text-2xl" />,
      title: "Remote Viewing",
      description: "Global accessibility allowing international clients to view properties remotely"
    },
    {
      icon: <Smartphone className="text-vara-purple text-2xl" />,
      title: "AR Property Preview",
      description: "Augmented reality overlays showing property potential and renovations"
    },
    {
      icon: <Clock className="text-vara-cyan text-2xl" />,
      title: "24/7 Availability",
      description: "Properties available for viewing anytime, reducing scheduling conflicts"
    }
  ];

  const benefits = [
    "70% reduction in physical property visits",
    "50% faster sales cycle completion",
    "85% increase in buyer engagement",
    "Global reach for international clients",
    "Reduced travel costs for buyers and agents"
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
              <span className="gradient-text">VR/AR</span><br />
              <span className="text-white">Real Estate</span>
            </h1>
            <p className="text-xl md:text-2xl text-black-300 max-w-4xl mx-auto leading-relaxed">
              Revolutionize property viewing and sales with immersive virtual tours and augmented reality customization tools.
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
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="VR Real Estate Technology" 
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
              <h2 className="text-4xl font-bold gradient-text">Transform Property Sales</h2>
              <p className="text-black-300 text-lg leading-relaxed">
                Buyers can save time and money by virtually visiting properties, as well as decorating and customizing furniture, materials, and colors. Our VR/AR real estate solutions provide immersive experiences that help clients make informed decisions faster.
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
            <h2 className="text-5xl font-bold mb-6 gradient-text">Powerful Features</h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto">
              Complete VR/AR real estate solutions designed to enhance property marketing and sales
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

      {/* Success Stories */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 gradient-text">Success Stories</h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto">
              Real results from real estate companies using our VR/AR solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-2xl text-center">
              <h3 className="text-3xl font-bold gradient-text mb-2">85%</h3>
              <p className="text-black-300">Increase in buyer engagement</p>
            </div>
            <div className="glass p-8 rounded-2xl text-center">
              <h3 className="text-3xl font-bold gradient-text mb-2">50%</h3>
              <p className="text-black-300">Faster sales completion</p>
            </div>
            <div className="glass p-8 rounded-2xl text-center">
              <h3 className="text-3xl font-bold gradient-text mb-2">70%</h3>
              <p className="text-black-300">Reduction in site visits</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center glass p-12 rounded-2xl"
          >
            <h2 className="text-4xl font-bold mb-6 gradient-text">Ready to Revolutionize Your Real Estate Business?</h2>
            <p className="text-xl text-black-300 mb-8 max-w-3xl mx-auto">
              Join leading real estate companies worldwide in transforming property sales with our VR/AR solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="vara-gradient hover:shadow-xl animate-glow">
                  Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="glass border-vara-cyan text-vara-cyan hover:bg-vara-cyan/10">
                  Explore Other Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}