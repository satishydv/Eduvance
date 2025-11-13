import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideUp, SlideLeft } from "../../utility/animation";
import { FaBook, FaClock, FaUsers, FaStar, FaArrowRight } from "react-icons/fa";
import { HiAcademicCap, HiSpeakerphone } from "react-icons/hi";
import { MdDesignServices, MdBusinessCenter, MdCode, MdAttachMoney } from "react-icons/md";
import { GiOfficeChair } from "react-icons/gi";

const coursesData = [
  {
    id: 1,
    category: "Development",
    image: "/courses/1.webp",
    title: "Learning JavaScript With Imagination",
    instructor: {
      name: "David Millar",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    price: 9.0,
    originalPrice: 20.0,
    rating: 4.8,
    reviews: 4.8,
    lessons: 5,
    duration: "11h 20m",
    students: 22,
    badges: ["Expert", "Laravel Pro"],
    gradient: "from-orange-400 to-orange-600",
    icon: "chair",
    iconColor: "text-red-500",
    delay: 0.2,
  },
  {
    id: 2,
    category: "Design",
    image: "/courses/2.webp",
    title: "The Complete Graphic Design for Beginners",
    instructor: {
      name: "Wilson",
      avatar: "https://i.pravatar.cc/150?img=33",
    },
    price: 10.0,
    originalPrice: 20.0,
    rating: 4.5,
    reviews: 4.5,
    lessons: 60,
    duration: "70h 45m",
    students: 202,
    badges: ["Ai", "Beginner", "Crush Course"],
    gradient: "from-green-400 to-green-600",
    icon: "ai",
    iconColor: "text-green-500",
    delay: 0.4,
  },
  {
    id: 3,
    category: "Data Science",
    image: "/courses/3.webp",
    title: "Learning JavaScript With Imagination",
    instructor: {
      name: "Warren",
      avatar: "https://i.pravatar.cc/150?img=45",
    },
    price: 20.0,
    originalPrice: null,
    rating: 4.8,
    reviews: 4.8,
    lessons: 8,
    duration: "18h 20m",
    students: 66,
    badges: ["Marketing", "Pro Expert"],
    gradient: "from-pink-400 to-purple-600",
    icon: "megaphone",
    iconColor: "text-pink-500",
    delay: 0.6,
  },
  {
    id: 4,
    category: "Business",
    image: "/courses/4.webp",
    title: "Financial Analyst Training & Investing Course",
    instructor: {
      name: "Robert Fox",
      avatar: "https://i.pravatar.cc/150?img=47",
    },
    price: 15.0,
    originalPrice: 20.0,
    rating: 4.2,
    reviews: 4.2,
    lessons: 5,
    duration: "11h 20m",
    students: 22,
    badges: ["Financial", "Crush Course"],
    gradient: "from-blue-400 to-blue-600",
    icon: "money",
    iconColor: "text-purple-500",
    delay: 0.8,
  },
];

const categories = ["All Courses", "Design", "Business", "Development"];

const Courses = () => {
  const [activeCategory, setActiveCategory] = useState("All Courses");

  const filteredCourses =
    activeCategory === "All Courses"
      ? coursesData
      : coursesData.filter(
          (course) =>
            course.category.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <div className="relative py-14 md:py-24 overflow-hidden">
      {/* Dark purple to blue gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900"></div>

      <div className="container relative z-10">
        {/* Header section */}
        <motion.div
          variants={SlideUp(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-purple-400/30 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
          >
            Top Class Courses
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={SlideUp(0.5)}
            initial="hidden"
            whileInView="visible"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            Explore Our World's Best Courses
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={SlideUp(0.7)}
            initial="hidden"
            whileInView="visible"
            className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto mb-8"
          >
            When known printer took a galley of type scrambl edmake
          </motion.p>

          {/* Category Filter Tabs */}
          <motion.div
            variants={SlideUp(0.9)}
            initial="hidden"
            whileInView="visible"
            className="flex flex-wrap justify-center items-center gap-4 md:gap-6 mb-12 relative"
          >
            {/* Horizontal line */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/20 -z-0"></div>

            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-lg font-semibold transition-all duration-300 z-10 ${
                  activeCategory === category
                    ? "bg-purple-600 text-white shadow-lg"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {category}
                {activeCategory === category && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 right-0 h-1 bg-white rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {filteredCourses.map((course) => (
            <motion.div
              key={course.id}
              variants={SlideLeft(course.delay)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              {/* Top Section with Image */}
              <div className="relative h-48 overflow-hidden">
                {/* Course Image - Full width and height */}
                <motion.img
                  initial={{ opacity: 0, scale: 1.1 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: course.delay + 0.2 }}
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />

                {/* Gradient overlay for better badge/icon visibility */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-20`}
                ></div>

                {/* Decorative wavy lines */}
                <div className="absolute inset-0 opacity-20">
                  <svg
                    className="w-full h-full"
                    viewBox="0 0 200 200"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,100 Q50,50 100,100 T200,100"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path
                      d="M0,120 Q50,70 100,120 T200,120"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </div>

                {/* Small x patterns */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 w-2 h-2 bg-white rotate-45"></div>
                  <div className="absolute top-8 right-8 w-2 h-2 bg-white rotate-45"></div>
                  <div className="absolute bottom-6 left-12 w-2 h-2 bg-white rotate-45"></div>
                  <div className="absolute bottom-4 right-4 w-2 h-2 bg-white rotate-45"></div>
                </div>

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                  {course.badges.map((badge, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: course.delay + idx * 0.1 }}
                      className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full font-semibold"
                    >
                      {badge}
                    </motion.span>
                  ))}
                </div>

                {/* Icon */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", delay: course.delay + 0.3 }}
                  className={`absolute top-2 right-2 ${course.iconColor} text-2xl`}
                >
                  {course.icon === "chair" && <GiOfficeChair />}
                  {course.icon === "ai" && <MdDesignServices />}
                  {course.icon === "megaphone" && <HiSpeakerphone />}
                  {course.icon === "money" && <MdAttachMoney />}
                </motion.div>
              </div>

              {/* Content Section */}
              <div className="p-5 space-y-3">
                {/* Price */}
                <div className="flex items-center gap-2">
                  {course.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      ${course.originalPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-xl font-bold text-secondary">
                    ${course.price.toFixed(2)}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-800 line-clamp-2">
                  {course.title}
                </h3>

                {/* Instructor Info */}
                <div className="flex items-center gap-3">
                  <img
                    src={course.instructor.avatar}
                    alt={course.instructor.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-700">
                      {course.instructor.name}
                    </span>
                    <div className="flex items-center gap-1">
                      <FaStar className="text-yellow-400 text-xs" />
                      <span className="text-xs text-gray-600">
                        {course.reviews} Reviews
                      </span>
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="flex items-center gap-4 pt-2 border-t border-gray-100">
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <FaBook className="text-secondary" />
                    <span>{course.lessons}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <FaClock className="text-secondary" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <FaUsers className="text-secondary" />
                    <span>{course.students}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* See All Courses Button */}
        <motion.div
          variants={SlideUp(1.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-secondary text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 mx-auto hover:bg-secondary/90 transition-colors duration-300 shadow-lg"
          >
            See All Courses
            <FaArrowRight />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Courses;

