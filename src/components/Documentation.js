import React from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faFileWord } from "@fortawesome/free-solid-svg-icons";

export default function DocumentationPage() {
  const documents = [
    {
      title: "Project Overview",
      description: "Detailed overview of the project architecture and core functionalities.",
      topics: ["Architecture", "Modules", "Tech Stack", "Use Cases", "Limitations"],
      file: "/docs/project-overview.pdf",
      type: "pdf",
    },
    {
      title: "API Documentation",
      description: "Endpoints, request/response structure, and usage examples for backend API.",
      topics: ["Auth API", "User API", "Task API", "Error Codes", "Rate Limiting"],
      file: "/docs/api-docs.docx",
      type: "word",
    },
    {
      title: "UI/UX Guidelines",
      description: "Design patterns, color schemes, and component usage rules for frontend.",
      topics: ["Typography", "Color Palette", "Components", "Responsive Design", "Accessibility"],
      file: "/docs/ui-ux-guidelines.pdf",
      type: "pdf",
    },
    {
      title: "Database Schema",
      description: "Entity-relationship diagrams and table structures for database management.",
      topics: ["ER Diagram", "Tables", "Relationships", "Indexes", "Constraints"],
      file: "/docs/database-schema.docx",
      type: "word",
    },
    {
      title: "Deployment Instructions",
      description: "Step-by-step guide to deploy the project on local or cloud environments.",
      topics: ["Local Setup", "Server Config", "Cloud Deployment", "Environment Variables", "Troubleshooting"],
      file: "/docs/deployment-instructions.pdf",
      type: "pdf",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black px-8 md:px-20 py-16">
      <h2 className="text-4xl font-bold mb-12 text-center text-gray-800">
        Project Documentation
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {documents.map((doc, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5 }}
            className="bg-gray-50 p-6 rounded-xl shadow-lg flex flex-col justify-between transition-shadow duration-300"
          >
            {/* Icon */}
            <div className="flex justify-center mb-4">
              <FontAwesomeIcon
                icon={doc.type === "pdf" ? faFilePdf : faFileWord}
                size="3x"
                className="text-yellow-500"
              />
            </div>

            {/* Title & Description */}
            <div className="mb-4">
              <h4 className="text-xl font-semibold mb-2">{doc.title}</h4>
              <p className="text-gray-700 text-sm mb-3">{doc.description}</p>
              <ul className="text-gray-600 text-sm list-disc list-inside space-y-1">
                {doc.topics.map((topic, idx) => (
                  <li key={idx}>{topic}</li>
                ))}
              </ul>
            </div>

            {/* Download Button */}
            <motion.a
              whileHover={{ boxShadow: "0 0 15px rgba(252, 211, 77, 0.7)" }}
              href={doc.file}
              download
              className="mt-auto bg-yellow-500 text-black font-medium px-4 py-2 rounded-lg text-center hover:bg-yellow-400 transition"
            >
              Download
            </motion.a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
