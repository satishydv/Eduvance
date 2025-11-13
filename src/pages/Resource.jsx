import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideUp, SlideLeft } from "../utility/animation";
import { FaBook, FaClock, FaUsers, FaStar, FaChevronLeft, FaChevronRight, FaThumbsUp, FaHeart } from "react-icons/fa";
import { MdAccessibility, MdRocketLaunch, MdGroups } from "react-icons/md";
import { HiSparkles } from "react-icons/hi";

const coursesData = [
  {
    id: 1,
    title: "Full Stack Web Development Bootcamp",
    category: "Technology & Development",
    categoryColor: "bg-purple-100 text-purple-600",
    image: "/crsmain/1.jpg",
    price: 79,
    lessons: 60,
    duration: "60hrs",
    students: 75,
    rating: 5.0,
    delay: 0.1,
  },
  {
    id: 2,
    title: "Mindfulness & Stress Management",
    category: "Health & Wellness",
    categoryColor: "bg-pink-100 text-pink-600",
    image: "/crsmain/2.jpg",
    price: 29,
    lessons: 45,
    duration: "45hrs",
    students: 120,
    rating: 3.1,
    delay: 0.2,
  },
  {
    id: 3,
    title: "Business Analytics with Basic Excel",
    category: "Business & Entrepreneurship",
    categoryColor: "bg-blue-100 text-blue-600",
    image: "/crsmain/3.jpg",
    price: 39,
    lessons: 30,
    duration: "30hrs",
    students: 95,
    rating: 4.0,
    delay: 0.3,
  },
  {
    id: 4,
    title: "UX/UI Design Fundamentals",
    category: "Design & Creativity",
    categoryColor: "bg-purple-100 text-purple-600",
    image: "/crsmain/4.jpg",
    price: 42,
    lessons: 50,
    duration: "50hrs",
    students: 88,
    rating: 3.7,
    delay: 0.4,
  },
  {
    id: 5,
    title: "Nutrition & Healthy Living",
    category: "Health & Wellness",
    categoryColor: "bg-pink-100 text-pink-600",
    image: "/crsmain/5.jpg",
    price: 32,
    lessons: 35,
    duration: "35hrs",
    students: 110,
    rating: 3.2,
    delay: 0.5,
  },
  {
    id: 6,
    title: "Public Speaking Skills",
    category: "Language & Communication",
    categoryColor: "bg-purple-100 text-purple-600",
    image: "/crsmain/6.jpg",
    price: 29,
    lessons: 25,
    duration: "25hrs",
    students: 65,
    rating: 4.5,
    delay: 0.6,
  },
];

const categories = ["All Courses", "Technology", "Design", "Health", "Business"];

const Resource = () => {
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const totalPages = 10;

  const filteredCourses =
    activeCategory === "All Courses"
      ? coursesData
      : coursesData.filter((course) =>
          course.category.toLowerCase().includes(activeCategory.toLowerCase())
        );

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={`text-sm ${
          index < Math.floor(rating)
            ? "text-yellow-400"
            : "text-gray-300"
        }`}
      />
    ));
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const renderPagination = () => {
    const pages = [];
    
    // Always show first page
    pages.push(1);
    
    // Show current page and neighbors
    if (currentPage > 3) {
      pages.push("...");
    }
    
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }
    
    // Show last page
    if (currentPage < totalPages - 2) {
      pages.push("...");
    }
    
    if (!pages.includes(totalPages)) {
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 md:py-12">
      <div className="container">
        {/* Header Section */}
        <motion.div
          variants={SlideUp(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12 gap-4"
        >
          {/* Main Title */}
          <motion.h1
            variants={SlideUp(0.5)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800"
          >
            Discover All Courses
          </motion.h1>

          {/* Filter Tabs */}
          <motion.div
            variants={SlideUp(0.7)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 md:gap-3"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-purple-400 text-white shadow-md"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredCourses.map((course) => (
            <motion.div
              key={course.id}
              variants={SlideLeft(course.delay)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              {/* Top Image Section */}
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  initial={{ opacity: 0, scale: 1.1 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: course.delay + 0.1 }}
                  viewport={{ once: true }}
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bottom Detail Section */}
              <div className="p-5 space-y-4">
                {/* Category Tag */}
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: course.delay + 0.2 }}
                  viewport={{ once: true }}
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${course.categoryColor}`}
                >
                  {course.category}
                </motion.span>

                {/* Course Title */}
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: course.delay + 0.3 }}
                  viewport={{ once: true }}
                  className="text-lg font-bold text-gray-800 line-clamp-2"
                >
                  {course.title}
                </motion.h3>

                {/* Price */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: course.delay + 0.4, type: "spring" }}
                  viewport={{ once: true }}
                  className="text-3xl font-bold text-purple-600"
                >
                  ${course.price}
                </motion.div>

                {/* Course Statistics */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: course.delay + 0.5 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 text-sm text-gray-600"
                >
                  <div className="flex items-center gap-1">
                    <FaBook className="text-secondary" />
                    <span>{course.lessons} Lessons</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaClock className="text-secondary" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaUsers className="text-secondary" />
                    <span>{course.students} Students</span>
                  </div>
                </motion.div>

                {/* Rating */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: course.delay + 0.6 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2"
                >
                  <div className="flex items-center gap-1">
                    {renderStars(course.rating)}
                  </div>
                  <span className="text-sm text-gray-600">
                    ({course.rating})
                  </span>
                </motion.div>

                {/* View Courses Button */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: course.delay + 0.7 }}
                  viewport={{ once: true }}
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-300"
                  >
                    View Courses
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        <motion.div
          variants={SlideUp(0.9)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center items-center gap-2"
        >
          {/* Double Left Arrow */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
            className={`p-2 rounded-lg font-semibold transition-all duration-300 ${
              currentPage === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            <span className="text-sm">«</span>
          </motion.button>

          {/* Single Left Arrow */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`p-2 rounded-lg font-semibold transition-all duration-300 ${
              currentPage === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            <FaChevronLeft />
          </motion.button>

          {/* Page Numbers */}
          {renderPagination().map((page, index) => (
            <React.Fragment key={index}>
              {page === "..." ? (
                <span className="px-2 text-gray-500">...</span>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handlePageChange(page)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    currentPage === page
                      ? "bg-purple-600 text-white shadow-md"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {page}
                </motion.button>
              )}
            </React.Fragment>
          ))}

          {/* Single Right Arrow */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`p-2 rounded-lg font-semibold transition-all duration-300 ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            <FaChevronRight />
          </motion.button>

          {/* Double Right Arrow */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
            className={`p-2 rounded-lg font-semibold transition-all duration-300 ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            <span className="text-sm">»</span>
          </motion.button>
        </motion.div>

        {/* Why Choose Us / Our Value Section */}
        <motion.div
          variants={SlideUp(1.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-yellow-400 w-full rounded-md py-14 md:py-20 mt-12"
        >
          <div className="container">
            {/* Header Section */}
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
                viewport={{ once: true }}
                className="inline-block bg-gray-200 text-gray-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
              >
                Our Value
              </motion.div>

              {/* Main Title */}
              <motion.h2
                variants={SlideUp(0.5)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold"
              >
                <span className="text-gray-800">Built On </span>
                <span className="text-purple-600">Principles</span>
                <span className="text-gray-800"> That Matter</span>
              </motion.h2>
            </motion.div>

            {/* Value Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Accessibility */}
              <motion.div
                variants={SlideLeft(0.2)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <MdAccessibility className="text-4xl text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Accessibility
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Learning for everyone, anytime, anywhere — across devices
                      and borders.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Quality - Highlighted */}
              <motion.div
                variants={SlideLeft(0.4)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-purple-600 rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 md:scale-105"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <FaThumbsUp className="text-4xl text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Quality
                    </h3>
                    <p className="text-white/90 text-sm">
                      Learn from top-rated instructors through real-world tasks
                      and projects.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Flexibility */}
              <motion.div
                variants={SlideLeft(0.6)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <HiSparkles className="text-4xl text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Flexibility
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Self-paced, on-demand learning that fits your schedule
                      and lifestyle.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Growth */}
              <motion.div
                variants={SlideLeft(0.8)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <MdRocketLaunch className="text-4xl text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Growth
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Practical skills and certifications that open doors in
                      your career.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Community */}
              <motion.div
                variants={SlideLeft(1.0)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <MdGroups className="text-4xl text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Community
                    </h3>
                    <p className="text-gray-600 text-sm">
                      A vibrant global network of learners, mentors, and
                      industry professionals.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Support */}
              <motion.div
                variants={SlideLeft(1.2)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <FaHeart className="text-4xl text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Support
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Personalized guidance, live sessions, and active
                      discussion forums.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Resource;

