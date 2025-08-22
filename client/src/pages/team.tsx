import { motion } from "framer-motion";
import { TEAM_MEMBERS } from "@/lib/constants";

export default function Team() {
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
              <span className="gradient-text">Meet Our</span><br />
              <span className="text-white">Expert Team</span>
            </h1>
            <p className="text-xl md:text-2xl text-black-300 max-w-4xl mx-auto leading-relaxed">
              We are seeking a reliable and dedicated individual to join our growing team at VARA EdTech. Our expert team members are ready for your service with cutting-edge VR/AR expertise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((member, index) => (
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
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center glass p-12 rounded-2xl"
          >
            <h2 className="text-4xl font-bold mb-6 gradient-text">Join Our Growing Team</h2>
            <p className="text-xl text-black-300 mb-8 max-w-3xl mx-auto">
              Are you passionate about VR/AR technology and want to shape the future of immersive experiences? We're always looking for talented individuals to join our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 vara-gradient rounded-xl text-white font-semibold hover:shadow-xl transition-all animate-glow">
                View Open Positions
              </button>
              <button className="px-8 py-4 glass rounded-xl text-white font-semibold hover:bg-white/20 transition-all">
                Send Your Resume
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
