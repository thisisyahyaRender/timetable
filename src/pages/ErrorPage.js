import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ErrorPage() {
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const msg = params.get("error") || "You do not have permission to access this resource.";
    setErrorMsg(msg);
  }, []);

  // Floating dots for background
  const dots = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    top: Math.random() * 100 + "%",
    left: Math.random() * 100 + "%",
    size: Math.random() * 6 + 2,
    delay: Math.random() * 5,
    duration: 10 + Math.random() * 10
  }));

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-900 via-purple-950 to-black overflow-hidden">

      {/* Moving background dots */}
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          initial={{ y: 0 }}
          animate={{ y: ["0%", "120%"] }}
          transition={{ repeat: Infinity, duration: dot.duration, delay: dot.delay, ease: "linear" }}
          style={{
            position: "absolute",
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            borderRadius: "50%",
            backgroundColor: "rgba(255, 255, 255, 0.3)"
          }}
        />
      ))}

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
        className="z-10 text-center px-6"
      >
        <h1 className="text-9xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 tracking-widest">
          409
        </h1>
        <h2 className="text-3xl font-semibold text-white mb-6">Forbidden</h2>
        <p className="text-lg text-purple-200 max-w-xl mx-auto mb-8">{errorMsg}</p>
        <motion.button
          whileHover={{ scale: 1.05, backgroundColor: "#9f7aea" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => (window.location.href = "/")}
          className="px-8 py-3 bg-purple-600 rounded-lg font-semibold text-white shadow-lg transition-all"
        >
          🔄 Return Home
        </motion.button>
      </motion.div>
    </div>
  );
}
