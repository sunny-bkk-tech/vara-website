import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Shield, Monitor, Brain, Stethoscope, Database } from "lucide-react";
import { Link } from "wouter";

export default function Telemedicine() {
  const features = [
    {
      icon: <Heart className="text-vara-purple text-2xl" />,
      title: "Medical Training",
      description: "Immersive VR training for medical procedures and patient interaction scenarios"
    },
    {
      icon: <Shield className="text-vara-cyan text-2xl" />,
      title: "Patient Therapy",
      description: "VR-based therapy sessions for pain management, anxiety, and rehabilitation"
    },
    {
      icon: <Monitor className="text-vara-emerald text-2xl" />,
      title: "Surgical Simulation",
      description: "Risk-free surgical practice with realistic haptic feedback and visualization"
    },
    {
      icon: <Brain className="text-vara-blue text-2xl" />,
      title: "Remote Consultation",
      description: "Virtual consultations with specialists regardless of geographical constraints"
    },
    {
      icon: <Stethoscope className="text-vara-purple text-2xl" />,
      title: "Diagnostic Assistance",
      description: "AR-enhanced diagnostic tools for improved accuracy and efficiency"
    },
    {
      icon: <Database className="text-vara-cyan text-2xl" />,
      title: "Cloud Data Management",
      description: "Secure cloud-based patient data management and analytics systems"
    }
  ];

  const benefits = [
    "60% improvement in surgical training outcomes",
    "45% reduction in medical errors",
    "80% increase in patient therapy engagement",
    "Remote access to specialist consultations",
    "HIPAA-compliant cloud data security"
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-vara-emerald/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-vara-blue/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Tele</span><br />
              <span className="text-white">Medicine</span>
            </h1>
            <p className="text-xl md:text-2xl text-black-300 max-w-4xl mx-auto leading-relaxed">
              Transform healthcare delivery with cutting-edge VR/AR technology and secure cloud-based patient management systems.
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
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="VR Healthcare Technology" 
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
              <h2 className="text-4xl font-bold gradient-text">Healthcare Revolution</h2>
              <p className="text-black-300 text-lg leading-relaxed">
                VR/AR in healthcare will change the dynamics of healthcare as people realize how practical this technology can be, and also manages data using cloud system. Our comprehensive telemedicine platform combines immersive training, patient therapy, and secure data management.
              </p>
              
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center text-black-300">
                    <div className="w-2 h-2 bg-vara-emerald rounded-full mr-3"></div>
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
            <h2 className="text-5xl font-bold mb-6 gradient-text">Advanced Healthcare Solutions</h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto">
              Comprehensive VR/AR healthcare tools designed to improve medical training, patient care, and treatment outcomes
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

      {/* Medical Applications */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 gradient-text">Medical Applications</h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto">
              Proven applications across various medical specialties and healthcare scenarios
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="glass p-6 rounded-2xl text-center">
              <h3 className="text-xl font-bold gradient-text mb-2">Surgery Training</h3>
              <p className="text-black-300">Risk-free surgical practice</p>
            </div>
            <div className="glass p-6 rounded-2xl text-center">
              <h3 className="text-xl font-bold gradient-text mb-2">Pain Management</h3>
              <p className="text-black-300">VR therapy for chronic pain</p>
            </div>
            <div className="glass p-6 rounded-2xl text-center">
              <h3 className="text-xl font-bold gradient-text mb-2">Rehabilitation</h3>
              <p className="text-black-300">Physical therapy enhancement</p>
            </div>
            <div className="glass p-6 rounded-2xl text-center">
              <h3 className="text-xl font-bold gradient-text mb-2">Mental Health</h3>
              <p className="text-black-300">Anxiety and PTSD treatment</p>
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
            <h2 className="text-4xl font-bold mb-6 gradient-text">Ready to Transform Healthcare?</h2>
            <p className="text-xl text-black-300 mb-8 max-w-3xl mx-auto">
              Join leading healthcare institutions in revolutionizing patient care and medical training with our VR/AR telemedicine solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="vara-gradient hover:shadow-xl animate-glow">
                  Schedule Consultation <ArrowRight className="ml-2 h-5 w-5" />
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