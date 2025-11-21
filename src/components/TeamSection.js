import React from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";

export default function TeamSection() {
  const teamMembers = [
    { name: "Ibtesam", roll: "24-MCT-29", role: "Manager", image: "/images/ibte.jpg" },
    { name: "Yahya", roll: "24-MCT-33", role: "Dev", image: "/images/yahya.jpg" },
    { name: "Naqi", roll: "24-MCT-43", role: "Designer", image: "/images/naqi.jpg" },
    { name: "Awais", roll: "24-MCT-55", role: "Tester", image: "/images/awais.jpg" },
    { name: "Hanan", roll: "24-MCT-37", role: "Docs", image: "/images/hanan.jpg" },
  ];

  return (
    <section className="px-8 md:px-20 py-16 bg-black">
      <h3 className="text-4xl font-bold mb-12 text-center text-white">Our Team</h3>
      <div className="grid md:grid-cols-5 gap-8">
        {teamMembers.map((member, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 15px 30px rgba(252,211,77,0.5)" }}
            className="bg-gray-900 rounded-xl shadow-lg text-center relative flex flex-col items-center p-4 transition-shadow duration-300"
          >
            {/* Role badge at top-right of card */}
            <span className="absolute top-2 right-2 bg-yellow-400 text-black text-xs font-normal px-2 py-1 rounded-full shadow-sm">
              {member.role}
            </span>

            {/* Profile Image */}
            <div className="w-28 h-28 mb-4">
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <User className="w-full h-full text-yellow-400" />
              )}
            </div>

            {/* Name & Roll */}
            <h4 className="text-white font-semibold">{member.name}</h4>
            <p className="text-gray-400 text-sm">{member.roll}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
