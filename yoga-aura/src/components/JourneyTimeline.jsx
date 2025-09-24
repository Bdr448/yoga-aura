import { motion } from "framer-motion";
// import { Yoga, Mountain, Smile, Moon } from "lucide-react";

const milestones = [
  {
    title: "Begin Your Breath",
    desc: "Start with calming breathwork and basic yoga postures.",
    icon: <div className="w-3 h-3 bg-green-600 rounded-full" />,
  },
  {
    title: "Build Strength & Flow",
    desc: "Explore Vinyasa flows and build core strength over weeks.",
    icon: <div className="w-3 h-3 bg-green-600 rounded-full" />,
  },
  {
    title: "Mindfulness & Stillness",
    desc: "Learn the art of slowing down and focusing within.",
    icon: <div className="w-3 h-3 bg-green-600 rounded-full" />,
  },
  {
    title: "Inner Peace & Joy",
    desc: "Feel more connected, calm and joyful in everyday life.",
    icon: <div className="w-3 h-3 bg-green-600 rounded-full" />,
  },
];

export default function JourneyTimeline() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-display font-bold text-green-800">
          Your Yogic Journey
        </h2>
        <p className="text-gray-600 mt-2">
          Each stage brings you closer to balance
        </p>
      </div>

      <div className="relative border-l-4 border-green-300 pl-6 space-y-16">
        {milestones.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative"
          >
            <div className="absolute -left-8 top-1 bg-white border-2 border-green-500 rounded-full p-2">
              {step.icon}
            </div>
            <div className="bg-green-50 p-6 rounded-xl shadow hover:shadow-lg transition-all">
              <h3 className="text-xl font-semibold text-green-700">
                {step.title}
              </h3>
              <p className="text-gray-600 mt-1">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
