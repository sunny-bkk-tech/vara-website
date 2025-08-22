import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { TEAM_MEMBERS } from "@/lib/constants";

export default function TeamShowcase() {
  // Show only first 8 team members for homepage
  const featuredMembers = TEAM_MEMBERS.slice(0, 8);

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 gradient-text">Meet Our Expert Team</h2>
          <p className="text-xl text-black-300 max-w-4xl mx-auto">
            We are seeking a reliable and dedicated individual to join our growing team at VARA EdTech. Our expert team members are ready for your service with cutting-edge VR/AR expertise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl hover:scale-105 transition-all duration-300 text-center group"
            >
              <img 
                src={member.image} 
                alt={`${member.name} - ${member.role}`} 
                className={`w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 ${member.borderColor}`} 
              />
              <h3 className="text-xl font-bold mb-2">{member.name}</h3>
              <p className="text-vara-cyan font-semibold mb-4">{member.role}</p>
              <div className="flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                {member.socials.map((social, idx) => (
                  <div key={idx} className={`${social.color} hover:text-vara-cyan cursor-pointer transition-colors`}>
                    {social.icon}
                  </div>
                ))}
              </div>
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
          <Link href="/team">
            <Button size="lg" className="vara-gradient hover:shadow-xl">
              Meet All Team Members <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
