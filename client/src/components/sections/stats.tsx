import { motion } from "framer-motion";
import { Smile, Activity, Users } from "lucide-react";

const stats = [
  {
    icon: <Smile className="text-white text-2xl" />,
    number: "35",
    label: "Happy Clients",
    gradient: "from-vara-purple to-vara-cyan"
  },
  {
    icon: <Activity className="text-white text-2xl" />,
    number: "35",
    label: "Finished Projects",
    gradient: "from-vara-cyan to-vara-emerald"
  },
  {
    icon: <Users className="text-white text-2xl" />,
    number: "12",
    label: "Skilled Experts",
    gradient: "from-vara-emerald to-vara-blue"
  }
];

export default function Stats() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center glass p-8 rounded-2xl hover:scale-105 transition-all duration-300"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${stat.gradient} rounded-full flex items-center justify-center mx-auto mb-4`}>
                {stat.icon}
              </div>
              <h3 className="text-4xl font-bold gradient-text mb-2">{stat.number}</h3>
              <p className="text-black-900">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
