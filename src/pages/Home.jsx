import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center h-[80vh] text-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-5xl font-bold text-blue-600 mb-4">Welcome to My Portfolio</h1>
      <p className="text-lg text-gray-600 max-w-xl">
        I’m a passionate developer who loves building modern web applications.
      </p>
    </motion.div>
  );
}
