import React from "react";
import { motion } from "framer-motion";
import { SlideUp, SlideLeft } from "../../utility/animation";

const instructorsData = [
  {
    id: 1,
    name: "Nicolo Zaniolo",
    title: "Fitness Coach, Superv.",
    image: "/instructor/1.jpg",
    bgColor: "#17a2b8", // Teal
    delay: 0.2,
  },
  {
    id: 2,
    name: "Jack Oram",
    title: "UI/UX Designer, Profilex",
    image: "/instructor/2.jpg",
    bgColor: "#ffcf3a", // Yellow
    delay: 0.4,
  },
  {
    id: 3,
    name: "John Doe",
    title: "Web Developer, Business",
    image: "/instructor/3.jpg",
    bgColor: "#0063ff", // Blue
    delay: 0.6,
  },
];

const Instructors = () => {
  return (
    <div className="bg-[#f9fafc] py-14 md:py-24 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Red wavy lines top-left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 0.1, x: 0 }}
          transition={{ duration: 1 }}
          className="absolute top-0 left-0 w-32 h-32"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M0,50 Q25,20 50,50 T100,50"
              stroke="#ef4444"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M0,60 Q25,30 50,60 T100,60"
              stroke="#ef4444"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </motion.div>

        {/* Light blue dotted pattern top-right */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 0.15, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute top-0 right-0 w-40 h-40"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="20" cy="20" r="2" fill="#0063ff" />
            <circle cx="40" cy="30" r="2" fill="#0063ff" />
            <circle cx="60" cy="25" r="2" fill="#0063ff" />
            <circle cx="80" cy="35" r="2" fill="#0063ff" />
            <circle cx="30" cy="50" r="2" fill="#0063ff" />
            <circle cx="50" cy="60" r="2" fill="#0063ff" />
            <circle cx="70" cy="55" r="2" fill="#0063ff" />
          </svg>
        </motion.div>

        {/* Light blue dotted pattern bottom-left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 0.15, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="absolute bottom-0 left-0 w-40 h-40"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="25" cy="20" r="2" fill="#0063ff" />
            <circle cx="15" cy="40" r="2" fill="#0063ff" />
            <circle cx="35" cy="50" r="2" fill="#0063ff" />
            <circle cx="20" cy="70" r="2" fill="#0063ff" />
            <circle cx="40" cy="75" r="2" fill="#0063ff" />
            <circle cx="60" cy="65" r="2" fill="#0063ff" />
          </svg>
        </motion.div>

        {/* Triangular arrows bottom-right */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-0 right-0 w-24 h-24"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <polygon
              points="20,50 50,30 50,45 80,45 80,55 50,55 50,70"
              fill="#0063ff"
            />
            <polygon
              points="30,60 60,40 60,55 90,55 90,65 60,65 60,80"
              fill="#0063ff"
            />
          </svg>
        </motion.div>

        {/* Yellow plus sign center bottom */}
        <motion.div
          initial={{ opacity: 0, rotate: -90 }}
          whileInView={{ opacity: 0.3, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-8 h-8"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect x="45" y="20" width="10" height="60" fill="#ffcf3a" />
            <rect x="20" y="45" width="60" height="10" fill="#ffcf3a" />
          </svg>
        </motion.div>
      </div>

      <div className="container relative z-10">
        {/* Header section */}
        <motion.div
          variants={SlideUp(0.3)}
          initial="hidden"
          whileInView="visible"
          className="space-y-4 p-6 text-center max-w-[600px] mx-auto mb-12"
        >
          <h1 className="uppercase font-semibold text-orange-600">
            Meet Our Expert Instructors
          </h1>
          <p className="font-semibold text-3xl md:text-4xl">
            Learn from the Best in the Industry
          </p>
        </motion.div>

        {/* Instructors cards section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
          {instructorsData.map((instructor) => (
            <motion.div
              key={instructor.id}
              variants={SlideLeft(instructor.delay)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-white">
                {/* Image container with colored background */}
                <div
                  style={{ backgroundColor: instructor.bgColor }}
                  className="relative h-[350px] md:h-[400px] flex items-center justify-center pt-8"
                >
                  {/* Instructor image */}
                  <motion.img
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 100, 
                      delay: instructor.delay + 0.2 
                    }}
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-[85%] h-[85%] object-cover object-center rounded-lg"
                  />
                </div>

                {/* White semi-circular overlay at bottom */}
                <div className="relative -mt-16 bg-white rounded-t-[50%] h-32 flex flex-col items-center justify-center pt-6 px-4">
                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: instructor.delay + 0.4 }}
                    className="text-xl font-bold text-gray-800 mb-1 text-center"
                  >
                    {instructor.name}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: instructor.delay + 0.5 }}
                    className="text-sm text-secondary font-medium text-center"
                  >
                    {instructor.title}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Instructors;

