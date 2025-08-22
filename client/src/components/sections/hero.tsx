import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Rocket, MessageCircle } from "lucide-react";
import { Link } from "wouter";

export default function Hero() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/+66948877955', '_blank');
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-vara-gold/20 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-vara-royal-blue/20 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-vara-vibrant-green/20 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="animate-slide-up"
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Shaping the Future</span><br />
            <span className="text-black-900">of Immersive Tech</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-black-900 max-w-3xl mx-auto leading-relaxed">
            VARA EdTech bridges the gap between you and an interactive and innovative world through cutting-edge VR/AR solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="vara-gradient hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-glow">
                <Rocket className="mr-2 h-5 w-5" />
                Get Started
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={handleWhatsAppClick}
              className="glass border-vara-royal-blue text-vara-royal-blue hover:bg-vara-royal-blue/10 transition-all duration-300"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Talk to Consultant
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
