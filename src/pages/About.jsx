import React from "react";
import { motion } from "framer-motion";
import { SlideUp, SlideLeft, SlideRight } from "../utility/animation";
import { FaGraduationCap, FaUsers, FaAward, FaBook } from "react-icons/fa";
import { HiAcademicCap, HiLightBulb } from "react-icons/hi";

const About = () => {
  const stats = [
    { icon: <FaUsers />, number: "10K+", label: "Active Students" },
    { icon: <FaGraduationCap />, number: "500+", label: "Expert Tutors" },
    { icon: <FaBook />, number: "1000+", label: "Online Courses" },
    { icon: <FaAward />, number: "50+", label: "Awards Won" },
  ];

  const features = [
    {
      icon: <HiAcademicCap />,
      title: "Expert Instructors",
      description:
        "Learn from industry professionals with years of real-world experience.",
    },
    {
      icon: <HiLightBulb />,
      title: "Innovative Learning",
      description:
        "Cutting-edge teaching methods and interactive learning experiences.",
    },
    {
      icon: <FaUsers />,
      title: "Community Support",
      description:
        "Join a vibrant community of learners and get support when you need it.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-gray-50">
      {/* Hero Section with Image */}
      <div className="relative bg-white py-12 md:py-20 overflow-hidden">
        {/* Abstract Background Shapes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl opacity-30 -z-0"
        ></motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl opacity-20 -z-0"
        ></motion.div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Image */}
            <motion.div
              variants={SlideRight(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative"
            >
              {/* Decorative shapes behind image */}
              <motion.div
                initial={{ opacity: 0, x: -50, y: -50 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="absolute -top-10 -left-10 w-64 h-64 bg-primary rounded-full blur-2xl opacity-40 -z-10"
              ></motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50, y: 50 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
                className="absolute -bottom-10 -right-10 w-64 h-64 bg-secondary rounded-full blur-2xl opacity-30 -z-10"
              ></motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="relative z-10"
              >
                <img
                  src="/Best Computer Education Institute in Laxmi Nagar.jpg"
                  alt="About Us"
                  className="w-full h-auto rounded-2xl shadow-2xl object-cover"
                />
              </motion.div>
            </motion.div>

            {/* Right Side - Content */}
            <motion.div
              variants={SlideLeft(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              <motion.div
                variants={SlideUp(0.5)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="inline-block bg-purple-100 text-purple-600 px-4 py-1.5 rounded-full text-sm font-semibold"
              >
                About Us
              </motion.div>

              <motion.h1
                variants={SlideUp(0.7)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800"
              >
                Empowering Learners Through{" "}
                <span className="text-secondary">Quality Education</span>
              </motion.h1>

              <motion.p
                variants={SlideUp(0.9)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-gray-600 text-lg leading-relaxed"
              >
                We are committed to providing exceptional online education that
                transforms lives and opens doors to new opportunities. Our
                platform connects passionate learners with expert instructors
                from around the world.
              </motion.p>

              <motion.p
                variants={SlideUp(1.1)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-gray-600 text-lg leading-relaxed"
              >
                With a focus on accessibility, quality, and innovation, we've
                built a learning ecosystem that adapts to your needs and helps
                you achieve your goals, whether you're starting a new career or
                advancing in your current field.
              </motion.p>

              <motion.div
                variants={SlideUp(1.3)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex gap-4 pt-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-secondary text-white px-8 py-3 rounded-full font-semibold hover:bg-secondary/90 transition-colors duration-300"
                >
                  Get Started
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-secondary text-secondary px-8 py-3 rounded-full font-semibold hover:bg-secondary/10 transition-colors duration-300"
                >
                  Learn More
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-secondary text-white py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-block mb-4 text-4xl"
                >
                  {stat.icon}
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-4xl font-bold mb-2"
                >
                  {stat.number}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.4 }}
                  viewport={{ once: true }}
                  className="text-white/90"
                >
                  {stat.label}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-14 md:py-20">
        <div className="container">
          <motion.div
            variants={SlideUp(0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-block bg-purple-100 text-purple-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            >
              Why Choose Us
            </motion.div>
            <motion.h2
              variants={SlideUp(0.5)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800"
            >
              What Makes Us <span className="text-secondary">Different</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={SlideLeft(0.2 + index * 0.2)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6 text-secondary text-3xl"
                >
                  {feature.icon}
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-xl font-bold text-gray-800 mb-3"
                >
                  {feature.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-gray-600"
                >
                  {feature.description}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="bg-gray-100 py-14 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission */}
            <motion.div
              variants={SlideRight(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl p-8 shadow-md"
            >
              <motion.h3
                variants={SlideUp(0.5)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-2xl font-bold text-gray-800 mb-4"
              >
                Our Mission
              </motion.h3>
              <motion.p
                variants={SlideUp(0.7)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-gray-600 leading-relaxed"
              >
                To democratize education by making high-quality learning
                accessible to everyone, regardless of their location, background,
                or circumstances. We believe that education is a fundamental
                right and a powerful tool for personal and professional growth.
              </motion.p>
            </motion.div>

            {/* Vision */}
            <motion.div
              variants={SlideLeft(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl p-8 shadow-md"
            >
              <motion.h3
                variants={SlideUp(0.5)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-2xl font-bold text-gray-800 mb-4"
              >
                Our Vision
              </motion.h3>
              <motion.p
                variants={SlideUp(0.7)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-gray-600 leading-relaxed"
              >
                To become the world's leading online learning platform,
                empowering millions of learners to achieve their dreams through
                innovative education solutions, expert guidance, and a
                supportive community that fosters continuous growth and success.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Promotional Banner Section */}
      <div className="bg-gray-50 py-14 md:py-20 px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-purple-600 to-purple-800 rounded-md overflow-hidden p-8 md:p-12 lg:p-16 w-full max-w-full"
        >
            {/* Decorative Elements */}
            {/* Green asterisk top-left */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="absolute top-4 left-4 md:top-8 md:left-8 w-12 h-12 md:w-16 md:h-16"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path
                  d="M50,20 L50,80 M20,50 L80,50 M35,35 L65,65 M65,35 L35,65"
                  stroke="#10b981"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Yellow curved lines bottom-left */}
            <motion.div
              initial={{ opacity: 0, x: -50, y: 50 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute bottom-4 left-4 md:bottom-8 md:left-8 w-16 h-16 md:w-24 md:h-24"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path
                  d="M0,50 Q25,30 50,50 T100,50"
                  stroke="#ffcf3a"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M0,60 Q25,40 50,60 T100,60"
                  stroke="#ffcf3a"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Yellow curved lines top-right */}
            <motion.div
              initial={{ opacity: 0, x: 50, y: -50 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute top-4 right-4 md:top-8 md:right-8 w-16 h-16 md:w-24 md:h-24"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path
                  d="M100,50 Q75,30 50,50 T0,50"
                  stroke="#ffcf3a"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M100,60 Q75,40 50,60 T0,60"
                  stroke="#ffcf3a"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Pink squares bottom-right */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -45 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 45 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="absolute bottom-4 right-4 md:bottom-8 md:right-8 w-12 h-12 md:w-16 md:h-16"
            >
              <div className="grid grid-cols-2 gap-1">
                <div className="w-full h-full bg-pink-400 rounded-sm"></div>
                <div className="w-full h-full bg-pink-400 rounded-sm"></div>
                <div className="w-full h-full bg-pink-400 rounded-sm"></div>
                <div className="w-full h-full bg-pink-400 rounded-sm"></div>
              </div>
            </motion.div>

            {/* Content */}
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="inline-block bg-white text-gray-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
              >
                Best Learning Platform
              </motion.div>

              {/* Main Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight"
              >
                <span className="text-primary">Ready</span>{" "}
                <span className="text-white">To Level Up Your</span>{" "}
                <span className="text-primary">Skills?</span>
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-white text-base md:text-lg mb-8 leading-relaxed"
              >
                Join thousands of learners and take the next step in your
                personal or professional journey with one of our expert-led
                courses.
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors duration-300 shadow-lg"
                >
                  Enroll Now
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
      </div>
    </div>
  );
};

export default About;

