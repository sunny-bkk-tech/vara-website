import { motion } from "framer-motion";
import Stats from "@/components/sections/stats";

export default function About() {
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
              <span className="gradient-text">About</span><br />
              <span className="text-white">VARA EdTech</span>
            </h1>
            <p className="text-xl md:text-2xl text-black-300 max-w-4xl mx-auto leading-relaxed">
              Bridging the gap between you and an interactive and innovative world through cutting-edge VR/AR solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl font-bold gradient-text mb-6">Our Mission</h2>
              <p className="text-black-300 text-lg text-justify leading-relaxed">
                Our mission is to establish ourselves as one of Thailand's leading and trustworthy IT organizations by continuously enhancing our services and providing exceptional customer support. We approach each potential client's project with the same level of professionalism and enthusiasm as we do our own.
              </p>
              
              <h3 className="text-3xl font-bold gradient-text mt-8 mb-4">Our Vision</h3>
              <p className="text-black-300 text-lg text-justify leading-relaxed">
                VARA EdTech is driven to promote the widespread adoption of advanced education technology through offering training and upskilling programs for entry-level and intermediate professionals seeking proficiency in VR and AR software and tools, and to enter a rapidly growing job market.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Modern tech team collaboration workspace" 
                className="rounded-2xl shadow-2xl w-full h-auto" 
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Focus Areas */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 gradient-text">Our Focus Areas</h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto">
              We specialize in cutting-edge VR/AR solutions across multiple industries
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🥽",
                title: "VR/AR Apps",
                description: "Immersive applications for various industries"
              },
              {
                icon: "🎓",
                title: "Educational Training",
                description: "Advanced learning through virtual environments"
              },
              {
                icon: "💗",
                title: "Healthcare Apps",
                description: "Medical training and patient care solutions"
              },
              {
                icon: "🏠",
                title: "Virtual Real Estate",
                description: "Property visualization and virtual tours"
              }
            ].map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-2xl text-center hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{area.icon}</div>
                <h3 className="text-xl font-bold mb-4 gradient-text">{area.title}</h3>
                <p className="text-black-300">{area.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Stats />
    </div>
  );
}
