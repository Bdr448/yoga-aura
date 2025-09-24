import { motion } from "framer-motion";

const programs = [
  {
    title: "Beginner Flow",
    duration: "30 mins",
    image: "https://images.unsplash.com/photo-1585238342028-3c6c123d663d",
  },
  {
    title: "Stress Relief",
    duration: "45 mins",
    image: "https://images.unsplash.com/photo-1615022702095-ef29e9e9329b",
  },
  {
    title: "Morning Energizer",
    duration: "20 mins",
    image: "https://images.unsplash.com/photo-1600334129128-4e4c3de3cd70",
  },
  {
    title: "Flexibility Boost",
    duration: "40 mins",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
  },
];

export default function ProgramsGrid() {
  return (
    <section id="programs" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-display font-semibold text-green-800">
          Yoga Programs
        </h2>
        <p className="text-gray-600 mt-2">Choose a path that suits your flow</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {programs.map((program, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition hover:scale-105 duration-300"
          >
            <img
              src={program.image}
              alt={program.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-left">
              <h3 className="text-lg font-semibold text-green-700">
                {program.title}
              </h3>
              <p className="text-sm text-gray-500">{program.duration}</p>
              <button className="mt-3 text-sm px-4 py-2 bg-green-600 text-white rounded-full hover:bg-green-700">
                Enroll
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
