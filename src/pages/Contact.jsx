import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideUp, SlideLeft, SlideRight } from "../utility/animation";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "John Doe",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Header Section with Purple Background */}
      <div className="relative bg-gradient-to-br from-purple-600 to-purple-800 py-20 md:py-28 overflow-hidden">
        {/* Decorative Elements */}
        {/* Yellow curved arrow top-left */}
        <motion.div
          initial={{ opacity: 0, x: -50, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute top-10 left-10 w-20 h-20"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M20,50 Q30,30 50,50 T80,50"
              stroke="#ffcf3a"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M75,45 L80,50 L75,55"
              stroke="#ffcf3a"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* Pink and white radial burst bottom-left */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute bottom-10 left-10 w-24 h-24"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#ec4899" strokeWidth="2" opacity="0.3" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="2" opacity="0.5" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="#ec4899" strokeWidth="2" opacity="0.3" />
            <circle cx="50" cy="50" r="10" fill="white" opacity="0.5" />
          </svg>
        </motion.div>

        {/* Green and white squares top-right */}
        <motion.div
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="absolute top-10 right-10 flex gap-2"
        >
          <div className="w-4 h-4 bg-green-400"></div>
          <div className="w-4 h-4 bg-white"></div>
          <div className="w-4 h-4 bg-green-400"></div>
          <div className="w-4 h-4 bg-white"></div>
        </motion.div>

        {/* Yellow curved arrow bottom-right */}
        <motion.div
          initial={{ opacity: 0, x: 50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-10 right-10 w-20 h-20"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M80,50 Q70,30 50,50 T20,50"
              stroke="#ffcf3a"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M25,45 L20,50 L25,55"
              stroke="#ffcf3a"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* Header Content */}
        <div className="container relative z-10">
          <motion.div
            variants={SlideUp(0.3)}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="text-white">Get In Touch With </span>
              <span className="text-primary">Us</span>
            </h1>
            <motion.p
              variants={SlideUp(0.5)}
              initial="hidden"
              animate="visible"
              className="text-white text-lg md:text-xl max-w-2xl mx-auto"
            >
              Have questions, need support, or just want to say hello? We're
              here to help.
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="bg-gray-100 py-14 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column - Contact Information */}
            <motion.div
              variants={SlideRight(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Heading */}
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                  Have Questions? We're Here To Help!
                </h2>
                <p className="text-gray-600 text-base md:text-lg">
                  We're here to help. Submit your inquiry through the form, and
                  our team will respond within 24-48 hours.
                </p>
              </div>

              {/* Contact Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  viewport={{ once: true }}
                  className="space-y-2"
                >
                  <label className="text-sm font-semibold text-gray-500 uppercase">
                    Email
                  </label>
                  <div className="flex items-center gap-2 text-gray-800">
                    <FaEnvelope className="text-secondary" />
                    <a
                      href="mailto:info@viewlightstudio.com"
                      className="hover:text-secondary transition-colors"
                    >
                      info@viewlightstudio.com
                    </a>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  viewport={{ once: true }}
                  className="space-y-2"
                >
                  <label className="text-sm font-semibold text-gray-500 uppercase">
                    Phone
                  </label>
                  <div className="flex items-center gap-2 text-gray-800">
                    <FaPhone className="text-secondary" />
                    <a
                      href="tel:+18002349876"
                      className="hover:text-secondary transition-colors"
                    >
                      +1(800) 234-9876
                    </a>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  viewport={{ once: true }}
                  className="space-y-2 md:col-span-2"
                >
                  <label className="text-sm font-semibold text-gray-500 uppercase">
                    Location
                  </label>
                  <div className="flex items-start gap-2 text-gray-800">
                    <FaMapMarkerAlt className="text-secondary mt-1" />
                    <span>
                      Eduvance HQ - 28 Sunrise Ave, San Francisco, CA 94104,
                      USA
                    </span>
                  </div>
                </motion.div>

                {/* Hours Operation */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  viewport={{ once: true }}
                  className="space-y-2 md:col-span-2"
                >
                  <label className="text-sm font-semibold text-gray-500 uppercase">
                    Hours Operation
                  </label>
                  <div className="flex items-center gap-2 text-gray-800">
                    <FaClock className="text-secondary" />
                    <span>Monday - Friday: 9:00 AM - 6:00 PM (PST)</span>
                  </div>
                </motion.div>
              </div>

              {/* Follow Us Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <label className="text-sm font-semibold text-gray-500 uppercase">
                  Follow Us
                </label>
                <div className="flex items-center gap-4">
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-white hover:bg-yellow-500 transition-colors"
                  >
                    <FaTwitter className="text-xl" />
                  </motion.a>
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white hover:bg-orange-600 transition-colors"
                  >
                    <FaFacebook className="text-xl" />
                  </motion.a>
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white hover:bg-orange-600 transition-colors"
                  >
                    <FaInstagram className="text-xl" />
                  </motion.a>
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-white hover:bg-yellow-500 transition-colors"
                  >
                    <FaLinkedin className="text-xl" />
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Contact Form */}
            <motion.div
              variants={SlideLeft(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <label className="text-sm font-semibold text-gray-700">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all"
                    />
                  </motion.div>

                  {/* Email Address */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <label className="text-sm font-semibold text-gray-700">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all"
                    />
                  </motion.div>

                  {/* Subject */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <label className="text-sm font-semibold text-gray-700">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Enter your subject"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all"
                    />
                  </motion.div>

                  {/* Message */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <label className="text-sm font-semibold text-gray-700">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Type your message"
                      required
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all resize-none"
                    />
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    viewport={{ once: true }}
                  >
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-secondary text-white py-4 rounded-lg font-semibold text-lg hover:bg-secondary/90 transition-colors shadow-lg"
                    >
                      Get In Touch
                    </motion.button>
                  </motion.div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

