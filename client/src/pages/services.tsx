import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const services = [
  {
    title: "VR / AR Education",
    description: "Virtual classrooms provide a convenient solution for both teachers and students globally.",
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    features: ["Interactive 3D Learning", "Virtual Laboratories", "Remote Collaboration", "Progress Tracking"],
    color: "vara-purple",
    link: "/services/vr-ar-education"
  },
  {
    title: "VR / AR Real Estate",
    description: "Buyers can save time and money by virtually visiting properties, as well as decorating and customizing furniture, materials, and colors.",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    features: ["Virtual Property Tours", "Interior Customization", "3D Floor Plans", "Remote Viewing"],
    color: "vara-cyan",
    link: "/services/vr-ar-real-estate"
  },
  {
    title: "Tele Medicine",
    description: "VR/AR in healthcare will change the dynamics of healthcare as people realize how practical this technology can be, and also manages data using cloud system.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    features: ["Medical Training", "Patient Therapy", "Surgical Simulation", "Remote Consultation"],
    color: "vara-emerald",
    link: "/services/telemedicine"
  },
  {
    title: "AR Ecommerce",
    description: "Experience the product before buying, using AR to display the appearance right in front of you through your phone's camera.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    features: ["Product Visualization", "Try Before Buy", "3D Product Models", "AR Filters"],
    color: "vara-blue",
    link: "/services/ar-ecommerce"
  },
  {
    title: "Cloud Services",
    description: "Our team of experts offers innovative cloud computing consulting services to enhance your business productivity.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    features: ["Cloud Migration", "Data Analytics", "Scalable Infrastructure", "Security Solutions"],
    color: "vara-purple",
    link: "/services/cloud-services"
  },
  {
    title: "Distribute Apps",
    description: "Our team of experts provides app distribution and development services for platforms such as Android and iOS.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    features: ["Cross-Platform Development", "App Store Optimization", "Performance Monitoring", "User Analytics"],
    color: "vara-cyan",
    link: "/services/distribute-apps"
  }
];

export default function Services() {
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
              <span className="gradient-text">Our</span><br />
              <span className="text-white">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-black-300 max-w-4xl mx-auto leading-relaxed">
              We've been serving our best with cutting-edge VR/AR solutions across multiple industries
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-2xl hover:scale-105 transition-all duration-300 group"
              >
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-48 object-cover rounded-xl mb-6" 
                />
                
                <h3 className="text-2xl font-bold mb-4 gradient-text">{service.title}</h3>
                <p className="text-black-300 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm text-black-300">
                      <div className="w-2 h-2 bg-vara-cyan rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
                
                <Link href={service.link}>
                  <Button className="vara-gradient hover:shadow-lg transition-all group-hover:shadow-vara-purple/50">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
            ))}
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
            <h2 className="text-4xl font-bold mb-6 gradient-text">Ready to Transform Your Business?</h2>
            <p className="text-xl text-black-300 mb-8 max-w-3xl mx-auto">
              Let's discuss how our VR/AR solutions can revolutionize your industry and create immersive experiences for your customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="vara-gradient hover:shadow-xl animate-glow">
                  Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="glass border-vara-cyan text-vara-cyan hover:bg-vara-cyan/10">
                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
