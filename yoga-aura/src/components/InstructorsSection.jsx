import { motion } from "framer-motion";

const instructors = [
  {
    name: "Anaya Mehta",
    title: "Certified Yoga Therapist",
    desc: "Expert in Hatha & restorative yoga, with 8 years of experience.",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
  },
  {
    name: "Ravi Sharma",
    title: "Vinyasa Flow Coach",
    desc: "Focuses on strength-building and breath-work for all levels.",
    image: "https://images.unsplash.com/photo-1590080876073-7c2c0a2cd5af",
  },
  {
    name: "Sneha Kulkarni",
    title: "Prenatal Yoga Specialist",
    desc: "Helping mothers stay balanced and calm through movement.",
    image: "https://images.unsplash.com/photo-1621607516369-d6d9a5a889b2",
  },
];

export default function InstructorsSection() {
  return (
    <section id="instructors" className="py-20 px-6 bg-green-50">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-display font-semibold text-green-800">
          Meet Our Instructors
        </h2>
        <p className="text-gray-600 mt-2">
          Professionals guiding your mindful journey
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {instructors.map((inst, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-white"
          >
            <img
              src={inst.image}
              alt={inst.name}
              className="w-full h-72 object-cover"
            />
            <div className="absolute inset-0 bg-black/50 text-white flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h3 className="text-lg font-semibold">{inst.name}</h3>
              <p className="text-sm text-green-200">{inst.title}</p>
              <p className="text-sm mt-1 text-gray-200">{inst.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
