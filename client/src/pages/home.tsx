import Hero from "@/components/sections/hero";
import ServicesShowcase from "@/components/sections/services-showcase";
import TeamShowcase from "@/components/sections/team-showcase";
import Testimonials from "@/components/sections/testimonials";
import Stats from "@/components/sections/stats";
// import NewsletterModal from "@/components/sections/newsletter-modal";

export default function Home() {
  return (
    <div>
      <Hero />
      <div className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 gradient-text">About VARA EdTech</h2>
            <p className="text-xl text-black-700 max-w-4xl mx-auto leading-relaxed">
              Our mission is to establish ourselves as one of Thailand's leading and trustworthy IT organizations by continuously enhancing our services and providing exceptional customer support. We approach each potential client's project with the same level of professionalism and enthusiasm as we do our own.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Modern VR technology workspace" 
                className="rounded-2xl shadow-2xl w-full h-auto" 
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-4xl font-bold gradient-text">Our Vision & Mission</h3>
              <p className="text-black-900 text-lg  text-justify leading-relaxed">
                VARA EdTech is driven to promote the widespread adoption of advanced education technology through offering training and upskilling programs for entry-level and intermediate professionals seeking proficiency in VR and AR software and tools, and to enter a rapidly growing job market.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="glass p-4 rounded-xl hover:scale-105 transition-all duration-300">
                  <div className="text-vara-royal-blue text-2xl mb-2">🥽</div>
                  <h4 className="font-semibold text-black-800">VR/AR Apps</h4>
                </div>
                <div className="glass p-4 rounded-xl hover:scale-105 transition-all duration-300">
                  <div className="text-vara-gold text-2xl mb-2">🎓</div>
                  <h4 className="font-semibold text-black-800">Educational Training</h4>
                </div>
                <div className="glass p-4 rounded-xl hover:scale-105 transition-all duration-300">
                  <div className="text-vara-vibrant-green text-2xl mb-2">💗</div>
                  <h4 className="font-semibold text-black-800">Healthcare Apps</h4>
                </div>
                <div className="glass p-4 rounded-xl hover:scale-105 transition-all duration-300">
                  <div className="text-vara-royal-blue text-2xl mb-2">🏠</div>
                  <h4 className="font-semibold text-black-800">Virtual Real Estate</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Stats />
      <ServicesShowcase />
      <TeamShowcase />
      <Testimonials />
      {/* <NewsletterModal /> */}
    </div>
  );
}
