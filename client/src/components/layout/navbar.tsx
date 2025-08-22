import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Team", href: "/team" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass rounded-b-2xl mx-4 mt-4">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
           <Link href="/" className="flex items-center space-x-3">
        {/* <div className="w-10 h-10 vara-gradient rounded-xl flex items-center justify-center">
          <Box className="text-white text-xl" />
        </div> */}
        {/* Logo Image */}
        <img 
          src="public/varaedtech-logo-dark.png" // Update this path to your actual logo
          alt="VARA EdTech Logo"
          className="h-10 w-auto rounded-md" // Adjust height as needed
        />
        <span className="text-2xl font-bold gradient-text">VARA EdTech</span>
      </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`hover:text-vara-royal-blue transition-colors text-black-900 ${
                  location === item.href ? "text-vara-royal-blue font-semibold" : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="glass hover:bg-white/20"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/20">
            <div className="flex flex-col space-y-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`hover:text-vara-royal-blue transition-colors text-black-900 ${
                    location === item.href ? "text-vara-royal-blue font-semibold" : ""
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
