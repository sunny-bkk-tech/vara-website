import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Users,
  Target,
  Heart,
  Zap,
  Clock,
  DollarSign,
  Mail,
  Calendar,
  ExternalLink,
} from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, FormEvent } from "react";

// Types
type JobPosition = {
  title: string;
  department: string;
  type: string;
  location: string;
  description: string;
  id: string;
};

type ApplyModalState = {
  open: boolean;
  position: JobPosition | null;
};

// Mock API call to simulate fetching job positions
const fetchJobPositions = async (): Promise<JobPosition[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        // {
        //   title: "Senior AR/VR Developer",
        //   department: "Engineering",
        //   type: "Full-time",
        //   location: "Remote",
        //   description: "Design and implement cutting-edge AR/VR experiences using Unity and Unreal Engine.",
        //   id: "sr-ar-vr-dev",
        // },
        // {
        //   title: "3D Artist",
        //   department: "Design",
        //   type: "Full-time",
        //   location: "Hybrid",
        //   description: "Create stunning 3D assets and environments for our immersive experiences.",
        //   id: "3d-artist",
        // },
      ]);
    }, 1000);
  });
};

const benefits = [
  {
    icon: <DollarSign className="h-8 w-8" />,
    title: "Competitive Salary",
    description:
      "We offer industry-standard compensation with regular performance reviews.",
  },
  {
    icon: <Clock className="h-8 w-8" />,
    title: "Flexible Hours",
    description:
      "Work when you're most productive with our flexible scheduling policy.",
  },
  {
    icon: <Heart className="h-8 w-8" />,
    title: "Health Benefits",
    description:
      "Comprehensive medical, dental, and vision insurance for you and your family.",
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: "Learning Budget",
    description:
      "Annual stipend for conferences, courses, and professional development.",
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Team Events",
    description:
      "Regular team building activities, retreats, and social events.",
  },
  {
    icon: <Target className="h-8 w-8" />,
    title: "Growth Opportunities",
    description: "Clear career progression paths and mentorship programs.",
  },
];

export default function Careers() {
  const [positions, setPositions] = useState<JobPosition[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [applyModal, setApplyModal] = useState<ApplyModalState>({
    open: false,
    position: null,
  });

  useEffect(() => {
    const getPositions = async () => {
      try {
        const data = await fetchJobPositions();
        setPositions(data);
      } catch (error) {
        console.error("Error fetching positions:", error);
      } finally {
        setLoading(false);
      }
    };
    getPositions();
  }, []);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    console.log("Subscribed email:", email);
    setSubscribed(true);
    setEmail("");

    setTimeout(() => setSubscribed(false), 3000);
  };

  const handleApply = (position: JobPosition) => {
    const subject = `Application for ${position.title} at Vara`;
    const body = `Dear Vara Team,\n\nI am writing to apply for the ${position.title} position.\n\nPlease find my resume attached.\n\nBest regards,\n[Your Name]`;

    const mailtoLink = `mailto:info@varaedtech.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;

    console.log(`Application started for: ${position.title}`);
  };

  const handleGeneralApplication = () => {
    const subject = "General Application - Vara Careers";
    const body = `Dear Vara Team,\n\nI am interested in working at Vara and would like to submit my resume for future opportunities.\n\nI'm particularly interested in roles related to:\n[Specify your areas of interest - e.g., Development, Design, etc.]\n\nPlease find my resume attached.\n\nBest regards,\n[Your Name]`;

    const mailtoLink = `mailto:info@varaedtech.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-vara-purple/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div
            className="absolute top-1/3 right-1/4 w-72 h-72 bg-vara-cyan/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Join</span>
              <br />
              <span className="text-white">Our Team</span>
            </h1>
            <p className="text-xl md:text-2xl text-black-300 max-w-4xl mx-auto leading-relaxed">
              Help us shape the future of immersive technology while building
              your dream career
            </p>
          </motion.div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6 gradient-text">
              Our Culture
            </h2>
            <p className="text-xl text-black-300 max-w-3xl mx-auto mb-12">
              At Vara, we believe that groundbreaking innovation happens when
              diverse minds collaborate in an environment built on trust,
              curiosity, and passion.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glass p-8 rounded-2xl">
                <div className="w-16 h-16 bg-vara-purple/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Users className="h-8 w-8 text-vara-purple" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">
                  Collaboration
                </h3>
                <p className="text-black-300">
                  We work together across disciplines to create solutions that
                  are greater than the sum of their parts.
                </p>
              </div>

              <div className="glass p-8 rounded-2xl">
                <div className="w-16 h-16 bg-vara-cyan/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Zap className="h-8 w-8 text-vara-cyan" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">
                  Innovation
                </h3>
                <p className="text-black-300">
                  We encourage experimentation and aren't afraid to challenge
                  conventions in pursuit of breakthroughs.
                </p>
              </div>

              <div className="glass p-8 rounded-2xl">
                <div className="w-16 h-16 bg-vara-emerald/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Heart className="h-8 w-8 text-vara-emerald" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">Wellbeing</h3>
                <p className="text-black-300">
                  We prioritize work-life balance and create an environment
                  where everyone can thrive both personally and professionally.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 gradient-text">
                Perks & Benefits
              </h2>
              <p className="text-xl text-black-300 max-w-3xl mx-auto">
                We take care of our team with comprehensive benefits that
                support your health, wealth, and personal growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass p-6 rounded-xl hover:scale-105 transition-all duration-300"
                >
                  <div className="text-vara-cyan mb-4">{benefit.icon}</div>
                  <h3 className="text-lg font-bold mb-2 text-white">
                    {benefit.title}
                  </h3>
                  <p className="text-black-300">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Open Positions Section - Dynamic based on available positions */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 gradient-text">
                Open Positions
              </h2>
              <p className="text-xl text-black-300 max-w-3xl mx-auto">
                {positions.length > 0
                  ? "Join our team of passionate innovators and help shape the future of immersive technology."
                  : "We're not currently hiring, but we're always interested in connecting with talented people."}
              </p>
            </div>

            {loading ? (
              // Loading state
              <div className="glass p-12 rounded-2xl text-center">
                <div className="animate-pulse">
                  <div className="h-8 bg-vara-cyan/20 rounded w-1/3 mx-auto mb-6"></div>
                  <div className="h-4 bg-vara-purple/20 rounded w-1/2 mx-auto"></div>
                </div>
              </div>
            ) : positions.length > 0 ? (
              // Positions available
              <div className="grid grid-cols-1 gap-6">
                {positions.map((position, index) => (
                  <motion.div
                    key={position.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="glass p-6 rounded-xl hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2 text-white group-hover:text-vara-cyan transition-colors">
                          {position.title}
                        </h3>
                        <div className="flex flex-wrap gap-3 mb-3">
                          <span className="px-3 py-1 bg-vara-purple/20 text-vara-purple rounded-full text-sm">
                            {position.department}
                          </span>
                          <span className="px-3 py-1 bg-vara-cyan/20 text-vara-cyan rounded-full text-sm">
                            {position.type}
                          </span>
                          <span className="px-3 py-1 bg-vara-emerald/20 text-vara-emerald rounded-full text-sm">
                            {position.location}
                          </span>
                        </div>
                        <p className="text-black-300">{position.description}</p>
                      </div>
                      <Button
                        onClick={() => handleApply(position)}
                        className="vara-gradient group-hover:shadow-vara-purple/50"
                      >
                        Apply Now <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              // No positions available
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="glass p-12 rounded-2xl text-center"
              >
                <div className="w-24 h-24 bg-vara-cyan/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <Mail className="h-12 w-12 text-vara-cyan" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  No Current Openings
                </h3>
                <p className="text-black-300 mb-8 max-w-2xl mx-auto">
                  We don't have any open positions at the moment, but we're
                  always interested in connecting with talented individuals who
                  are passionate about immersive technology.
                </p>

                {/* Email Subscription Form */}
                <div className="max-w-md mx-auto">
                  <h4 className="text-lg font-semibold mb-4 text-white">
                    Join Our Talent Community
                  </h4>
                  <p className="text-black-300 mb-6">
                    Share your interest with us directly. We'll get back to you
                    when new opportunities open up.
                  </p>

                  <Link href="/contact">
                    <Button className="vara-gradient w-full">Contact Us</Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* General Application CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center glass p-12 rounded-2xl"
          >
            <h2 className="text-4xl font-bold mb-6 gradient-text">
              See Yourself at Vara?
            </h2>
            <p className="text-xl text-black-300 mb-8 max-w-3xl mx-auto">
              Even if we don't have open positions that match your skills right
              now, we'd love to hear from you. Send us your resume, and we'll
              keep it on file for future opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleGeneralApplication}
                size="lg"
                className="vara-gradient hover:shadow-xl animate-glow"
              >
                Submit General Application <Mail className="ml-2 h-5 w-5" />
              </Button>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="glass border-vara-cyan text-vara-cyan hover:bg-vara-cyan/10"
                >
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Application Instructions Tooltip */}
      {applyModal.open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-8 rounded-2xl max-w-md"
          >
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              How to Apply
            </h3>
            <p className="text-black-300 mb-6">
              Clicking "Continue" will open your email client with a pre-filled
              message. Please attach your resume and complete the email before
              sending.
            </p>
            <div className="flex gap-4 justify-end">
              <Button
                variant="outline"
                onClick={() => setApplyModal({ open: false, position: null })}
                className="glass border-vara-cyan text-vara-cyan"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setApplyModal({ open: false, position: null });
                  handleApply(applyModal.position);
                }}
                className="vara-gradient"
              >
                Continue to Email
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
