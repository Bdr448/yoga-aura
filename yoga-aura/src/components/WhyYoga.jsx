import { motion } from "framer-motion";

export default function WhyYoga() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 text-center lg:text-left"
        >
          <h2 className="text-4xl font-display font-bold text-green-800 mb-4">
            Why Yoga with YogAura?
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            At YogAura, we blend ancient practice with modern methods. Our
            sessions not only enhance flexibility and strength but also help
            relieve stress, improve focus, and guide you toward inner peace —
            one breath at a time.
          </p>
          <button className="mt-8 px-6 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition">
            Explore More
          </button>
        </motion.div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2"
        >
          <img
            src="https://images.unsplash.com/photo-1552196563-55cd4e45efb3"
            alt="Why Yoga"
            className="rounded-2xl shadow-lg w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
