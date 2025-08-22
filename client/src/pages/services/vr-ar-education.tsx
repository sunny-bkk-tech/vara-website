import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Users, Globe, BarChart3, Video, Headphones } from "lucide-react";
import { Link } from "wouter";

export default function VRAREducation() {
  const features = [
    {
      icon: <BookOpen className="text-vara-purple text-2xl" />,
      title: "Interactive 3D Learning",
      description: "Immersive educational content that transforms traditional learning into engaging experiences"
    },
    {
      icon: <Users className="text-vara-cyan text-2xl" />,
      title: "Virtual Laboratories",
      description: "Safe, cost-effective laboratory simulations for hands-on learning without physical constraints"
    },
    {
      icon: <Globe className="text-vara-emerald text-2xl" />,
      title: "Remote Collaboration",
      description: "Connect students and teachers globally in shared virtual learning environments"
    },
    {
      icon: <BarChart3 className="text-vara-blue text-2xl" />,
      title: "Progress Tracking",
      description: "Advanced analytics to monitor student engagement and learning outcomes"
    },
    {
      icon: <Video className="text-vara-purple text-2xl" />,
      title: "Virtual Field Trips",
      description: "Explore historical sites, museums, and natural wonders from the classroom"
    },
    {
      icon: <Headphones className="text-vara-cyan text-2xl" />,
      title: "Multi-Sensory Learning",
      description: "Engage multiple senses for enhanced retention and understanding"
    }
  ];

  const benefits = [
    "300% increase in student engagement",
    "40% improvement in learning retention",
    "60% reduction in training costs",
    "Global accessibility to quality education",
    "Safe learning environment for dangerous scenarios"
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-vara-purple/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-vara-cyan/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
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
              <span className="text-white">Education</span>
            </h1>
            <p className="text-xl md:text-2xl text-black-300 max-w-4xl mx-auto leading-relaxed">
              Transform traditional education with immersive virtual and augmented reality experiences that engage students and enhance learning outcomes.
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
                src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="VR Education Technology" 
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
              <h2 className="text-4xl font-bold gradient-text">Revolutionary Learning Experience</h2>
              <p className="text-black-300 text-lg leading-relaxed">
                Virtual classrooms provide a convenient solution for both teachers and students globally. Our VR/AR education platform creates immersive learning environments that make complex concepts easier to understand and remember.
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
            <h2 className="text-5xl font-bold mb-6 gradient-text">Advanced Features</h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto">
              Comprehensive VR/AR education tools designed to enhance learning and teaching experiences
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
            <h2 className="text-4xl font-bold mb-6 gradient-text">Ready to Transform Education?</h2>
            <p className="text-xl text-black-300 mb-8 max-w-3xl mx-auto">
              Join leading educational institutions worldwide in revolutionizing learning with our VR/AR education solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="vara-gradient hover:shadow-xl animate-glow">
                  Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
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