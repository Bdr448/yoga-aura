import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="w-screen min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-white relative overflow-hidden pt-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-display text-green-800 font-bold"
        >
          Awaken Your Inner Peace
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-4 text-lg text-gray-700 max-w-xl mx-auto"
        >
          Join live yoga sessions with certified instructors and start your
          mindful journey today.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="mt-8 px-8 py-3 bg-green-600 text-white font-semibold rounded-full shadow hover:bg-green-700"
        >
          Get Started
        </motion.button>
      </div>

      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute top-10 right-10 w-24 h-24 bg-green-200 rounded-full blur-2xl opacity-40"
      />
    </section>
  );
}
