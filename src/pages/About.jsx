import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div
      className="max-w-3xl mx-auto p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-blue-600 mb-4">About Me</h2>
      <p className="text-gray-700 leading-relaxed">
        Hi, I’m John Doe, a full-stack developer with experience in React, Django, and modern
        technologies. I love turning ideas into reality through coding and design.
      </p>
    </motion.div>
  );
}
