import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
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
          <h2 className="text-5xl font-bold mb-6 gradient-text">Client Testimonials</h2>
          <p className="text-xl text-black-300">You Can See our Clients Feedback - What they say about us?</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass p-8 rounded-2xl text-center">
            <div className="flex justify-center mb-6">
              <img 
                src="https://varaedtech.com/assets/images/testimonial/client1.jpeg" 
                alt="Mr. Amjad - IT Manager of Husverket" 
                className="w-20 h-20 rounded-full border-4 border-vara-purple" 
              />
            </div>
            <div className="flex justify-center mb-4">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 text-xl fill-current" />
                ))}
              </div>
            </div>
            <blockquote className="text-2xl text-black-300 italic mb-6 leading-relaxed">
              "VARA EdTech is one of the finest software house, we are highly satisfied by the quality of work and delivery of system by time."
            </blockquote>
            <div className="border-t border-white/20 pt-6">
              <h4 className="text-xl font-bold gradient-text">Mr. Amjad</h4>
              <p className="text-vara-cyan">IT Manager of Husverket</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
