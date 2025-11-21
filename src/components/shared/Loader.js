import React from 'react';
import { motion } from 'framer-motion';

export default function Loader({ text = "Loading corrections..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-6 text-center">
      {/* Spinner */}
      <motion.div
        className="w-6 h-6 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-2"
        aria-label="Loading spinner"
      />

      {/* Text */}
      <motion.p
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-sm text-gray-600 dark:text-gray-300 italic"
      >
        {text}
      </motion.p>
    </div>
  );
}
