import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingCart, Camera, Eye, Smartphone, Package, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function AREcommerce() {
  const features = [
    {
      icon: <ShoppingCart className="text-vara-purple text-2xl" />,
      title: "Product Visualization",
      description: "High-quality 3D product models that customers can view from every angle"
    },
    {
      icon: <Camera className="text-vara-cyan text-2xl" />,
      title: "Try Before Buy",
      description: "AR technology allowing customers to place products in their real environment"
    },
    {
      icon: <Eye className="text-vara-emerald text-2xl" />,
      title: "3D Product Models",
      description: "Photorealistic 3D models with accurate textures, materials, and lighting"
    },
    {
      icon: <Smartphone className="text-vara-blue text-2xl" />,
      title: "AR Filters",
      description: "Custom AR filters for social media marketing and brand engagement"
    },
    {
      icon: <Package className="text-vara-purple text-2xl" />,
      title: "Virtual Packaging",
      description: "Preview products with different packaging options before purchase"
    },
    {
      icon: <TrendingUp className="text-vara-cyan text-2xl" />,
      title: "Analytics Dashboard",
      description: "Detailed insights on customer interactions and AR engagement metrics"
    }
  ];

  const benefits = [
    "94% reduction in product returns",
    "150% increase in conversion rates",
    "60% longer session duration",
    "Cross-platform compatibility (iOS/Android)",
    "Real-time customer engagement tracking"
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-vara-blue/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-vara-purple/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="gradient-text">AR</span><br />
              <span className="text-white">E-commerce</span>
            </h1>
            <p className="text-xl md:text-2xl text-black-300 max-w-4xl mx-auto leading-relaxed">
              Transform online shopping with augmented reality experiences that let customers visualize products in their own space before buying.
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
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="AR E-commerce Technology" 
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
              <h2 className="text-4xl font-bold gradient-text">Shopping Revolution</h2>
              <p className="text-black-300 text-lg leading-relaxed">
                Experience the product before buying, using AR to display the appearance right in front of you through your phone's camera. Our AR e-commerce solutions bridge the gap between online and offline shopping experiences.
              </p>
              
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center text-black-300">
                    <div className="w-2 h-2 bg-vara-blue rounded-full mr-3"></div>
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
            <h2 className="text-5xl font-bold mb-6 gradient-text">AR E-commerce Features</h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto">
              Comprehensive AR shopping solutions designed to enhance customer experience and boost sales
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

      {/* Industry Applications */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 gradient-text">Industry Applications</h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto">
              AR e-commerce solutions tailored for various retail sectors and product categories
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="glass p-6 rounded-2xl text-center">
              <h3 className="text-xl font-bold gradient-text mb-2">Furniture</h3>
              <p className="text-black-300">Place furniture in your home</p>
            </div>
            <div className="glass p-6 rounded-2xl text-center">
              <h3 className="text-xl font-bold gradient-text mb-2">Fashion</h3>
              <p className="text-black-300">Virtual try-on experiences</p>
            </div>
            <div className="glass p-6 rounded-2xl text-center">
              <h3 className="text-xl font-bold gradient-text mb-2">Electronics</h3>
              <p className="text-black-300">Product size visualization</p>
            </div>
            <div className="glass p-6 rounded-2xl text-center">
              <h3 className="text-xl font-bold gradient-text mb-2">Beauty</h3>
              <p className="text-black-300">Makeup and cosmetics AR</p>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 gradient-text">Proven Results</h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto">
              Real metrics from e-commerce businesses using our AR solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-2xl text-center">
              <h3 className="text-3xl font-bold gradient-text mb-2">150%</h3>
              <p className="text-black-300">Increase in conversion rates</p>
            </div>
            <div className="glass p-8 rounded-2xl text-center">
              <h3 className="text-3xl font-bold gradient-text mb-2">94%</h3>
              <p className="text-black-300">Reduction in returns</p>
            </div>
            <div className="glass p-8 rounded-2xl text-center">
              <h3 className="text-3xl font-bold gradient-text mb-2">60%</h3>
              <p className="text-black-300">Longer session duration</p>
            </div>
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
            <h2 className="text-4xl font-bold mb-6 gradient-text">Ready to Boost Your Sales?</h2>
            <p className="text-xl text-black-300 mb-8 max-w-3xl mx-auto">
              Join leading e-commerce brands in transforming online shopping with our AR solutions that increase conversions and reduce returns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="vara-gradient hover:shadow-xl animate-glow">
                  Start Your AR Store <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="glass border-vara-cyan text-vara-cyan hover:bg-vara-cyan/10">
                  Explore More Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}