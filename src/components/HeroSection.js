import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers } from "@fortawesome/free-solid-svg-icons";

export default function HeroSection() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex justify-between items-center p-8 border border-b border-white/50"
      >
        <h1 className="text-4xl font-bold tracking-wide">Schedule Planner</h1>
        <nav className="space-x-6 text-lg">
          <Link to="#features" className="hover:text-teal-400 transition">Features</Link>
          <Link to="#team" className="hover:text-teal-400 transition">Team</Link>
          <Link to="/documentation" className="hover:text-teal-400 transition">Documentation</Link>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 md:py-32">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="md:w-1/2 space-y-6"
        >
          <h2 className="text-5xl font-extrabold leading-tight">
            Organize Your <span className="text-teal-400">Schedule</span> Seamlessly
          </h2>
          <p className="text-lg md:text-xl text-gray-300">
            Collaborate with your team, track tasks, and never miss a deadline again.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 15px #00BFA6" }}
            whileTap={{ scale: 0.95 }}
            className="bg-teal-500 text-black font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-teal-400 transition"
          >
            Get Started
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="md:w-1/2 mt-12 md:mt-0 flex justify-center"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/2921/2921822.png"
            alt="Schedule illustration"
            className="w-96 h-96 drop-shadow-[0_0_25px_#00BFA6]"
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-8 md:px-20 py-16 bg-gray-900">
        <h3 className="text-4xl font-bold mb-12 text-center text-white">Features</h3>
        <div className="grid md:grid-cols-3 gap-12">
          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0 10px 20px #00BFA6" }}
            className="bg-gray-800 p-8 rounded-xl shadow-lg flex flex-col items-center text-center space-y-4 transition-shadow duration-300"
          >
            <Calendar size={48} className="text-teal-400" />
            <h4 className="text-xl font-semibold text-white">Task Scheduling</h4>
            <p className="text-gray-300">
              Plan your tasks and meetings efficiently with a powerful calendar interface.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0 10px 20px #00BFA6" }}
            className="bg-gray-800 p-8 rounded-xl shadow-lg flex flex-col items-center text-center space-y-4 transition-shadow duration-300"
          >
            <Clock size={48} className="text-teal-400" />
            <h4 className="text-xl font-semibold text-white">Time Tracking</h4>
            <p className="text-gray-300">
              Keep track of task durations and deadlines for maximum productivity.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0 10px 20px #00BFA6" }}
            className="bg-gray-800 p-8 rounded-xl shadow-lg flex flex-col items-center text-center space-y-4 transition-shadow duration-300"
          >
            <FontAwesomeIcon icon={faUsers} size="2xl" className="text-teal-400" />
            <h4 className="text-xl font-semibold text-white">Team Collaboration</h4>
            <p className="text-gray-300">
              Assign tasks, share updates, and collaborate with your entire team seamlessly.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
