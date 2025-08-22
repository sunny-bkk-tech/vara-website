import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const services = [
  {
    title: "VR / AR Education",
    description: "Virtual classrooms provide a convenient solution for both teachers and students globally.",
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    gradient: "from-vara-purple to-vara-cyan",
    link: "/services/vr-ar-education"
  },
  {
    title: "VR / AR Real Estate",
    description: "Buyers can save time and money by virtually visiting properties, as well as decorating and customizing furniture, materials, and colors.",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    gradient: "from-vara-cyan to-vara-emerald",
    link: "/services/vr-ar-real-estate"
  },
  {
    title: "Tele Medicine",
    description: "VR/AR in healthcare will change the dynamics of healthcare as people realize how practical this technology can be, and also manages data using cloud system.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    gradient: "from-vara-emerald to-vara-blue",
    link: "/services/telemedicine"
  },
  {
    title: "AR Ecommerce",
    description: "Experience the product before buying, using AR to display the appearance right in front of you through your phone's camera.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    gradient: "from-vara-blue to-vara-purple",
    link: "/services/ar-ecommerce"
  },
  {
    title: "Cloud Services",
    description: "Our team of experts offers innovative cloud computing consulting services to enhance your business productivity.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    gradient: "from-vara-purple to-vara-cyan",
    link: "/services/cloud-services"
  },
  {
    title: "Distribute Apps",
    description: "Our team of experts provides app distribution and development services for platforms such as Android and iOS.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    gradient: "from-vara-cyan to-vara-emerald",
    link: "/services/distribute-apps"
  }
];

export default function ServicesShowcase() {
  return (
    <section className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 gradient-text">Our Services</h2>
          <p className="text-xl text-black-300 max-w-3xl mx-auto">
            We've been serving our best with cutting-edge VR/AR solutions across multiple industries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
              <p className="text-black-300 mb-6">{service.description}</p>
              <Link href={service.link}>
                <Button className={`bg-gradient-to-r ${service.gradient} hover:shadow-lg transition-all`}>
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/services">
            <Button size="lg" className="vara-gradient hover:shadow-xl">
              View All Services <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
