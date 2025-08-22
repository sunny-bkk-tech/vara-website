import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const services = [
  "VR/AR Education",
  "Virtual Real Estate",
  "Healthcare VR",
  "AR E-commerce",
  "Cloud Services",
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "Our Team", href: "/team" },
  { name: "Contact", href: "/contact" },
  { name: "Careers", href: "/careers" },
  // { name: "Privacy Policy", href: "#" },
];

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/20 bg-black/40">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="public/varaedtech-logo-dark.png"
                alt="VARA EdTech Logo"
                className="h-10 w-auto rounded-md"
              />
              <span className="text-2xl font-bold gradient-text">
                VARA EdTech
              </span>
            </div>
            <p className="text-black-300 mb-4 max-w-md leading-relaxed">
              Shaping the future of immersive technology in Southeast Asia
              through cutting-edge VR/AR solutions for education, real estate,
              and healthcare.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/varaedtech.official.thailand" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-vara-purple hover:text-vara-cyan transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a 
                href="https://x.com/EdtechVara" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-vara-purple hover:text-vara-cyan transition-colors"
              >
                <Twitter size={24} />
              </a>
              <a 
                href="https://www.linkedin.com/company/vara-edtech/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-vara-purple hover:text-vara-cyan transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="https://www.instagram.com/varaedtech/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-vara-purple hover:text-vara-cyan transition-colors"
              >
                <Instagram size={24} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4 gradient-text">
              Services
            </h4>
            <ul className="space-y-2 text-black-300">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="hover:text-vara-cyan transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-lg mb-4 gradient-text">
              Company
            </h4>
            <ul className="space-y-2 text-black-300">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-vara-cyan transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 mt-8 text-center">
          <p className="text-black-400">
            © 2025 VARA EdTech. All rights reserved. | Shaping the Future of
            Immersive Technology
          </p>
        </div>
      </div>
    </footer>
  );
}