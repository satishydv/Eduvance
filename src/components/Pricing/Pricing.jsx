import React from "react";
import { motion } from "framer-motion";
import { SlideUp, SlideLeft } from "../../utility/animation";
import { FaCheck, FaTimes, FaRocket } from "react-icons/fa";

const pricingPlans = [
  {
    id: 1,
    name: "Free Plan",
    description: "Perfect for individuals beginning their learning journey or exploring our platform.",
    price: 0,
    period: "/month",
    features: [
      { text: "Access to Free Courses", included: true },
      { text: "Access to All Premium Courses", included: true },
      { text: "Community Forum Access", included: true },
      { text: "Downloadable Certificates", included: false },
      { text: "Offline Viewing", included: false },
    ],
    buttonText: "Get Started Today",
    highlighted: false,
    delay: 0.2,
  },
  {
    id: 2,
    name: "Starter Plan",
    description: "Best for consistent learners and professionals seeking more value",
    price: 29,
    period: "/month",
    features: [
      { text: "Access to Free Courses", included: true },
      { text: "Access to All Premium Courses", included: true },
      { text: "Community Forum Access", included: true },
      { text: "Downloadable Certificates", included: true },
      { text: "Offline Viewing", included: false },
    ],
    buttonText: "Get Started Today",
    highlighted: true,
    badge: "Best Choice",
    delay: 0.4,
  },
  {
    id: 3,
    name: "Pro Plan",
    description: "Unlock full potential with advanced features.",
    price: 59,
    period: "/month",
    features: [
      { text: "Access to Free Courses", included: true },
      { text: "Access to All Premium Courses", included: true },
      { text: "Community Forum Access", included: true },
      { text: "Downloadable Certificates", included: true },
      { text: "Offline Viewing", included: true },
    ],
    buttonText: "Get Started Today",
    highlighted: false,
    delay: 0.6,
  },
];

const Pricing = () => {
  return (
    <div className="bg-[#f9fafc] py-14 md:py-24">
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
            className="inline-block bg-purple-200 text-purple-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
          >
            Pricing
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={SlideUp(0.5)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          >
            <span className="text-purple-600">Choose</span>{" "}
            <span className="text-gray-700">What Works For</span>{" "}
            <span className="text-purple-600">You</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={SlideUp(0.7)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto"
          >
            Find a plan that fits your learning goals, schedule, and budget.
          </motion.p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={SlideLeft(plan.delay)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${
                plan.highlighted
                  ? "bg-gradient-to-br from-purple-600 to-purple-800 text-white md:scale-105"
                  : "bg-white"
              }`}
            >
              {/* Best Choice Badge */}
              {plan.highlighted && plan.badge && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: plan.delay + 0.2 }}
                  viewport={{ once: true }}
                  className="absolute top-4 right-4 bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                >
                  <FaRocket className="text-xs" />
                  {plan.badge}
                </motion.div>
              )}

              <div className="p-6 md:p-8">
                {/* Plan Name */}
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: plan.delay + 0.1 }}
                  viewport={{ once: true }}
                  className={`text-2xl font-bold mb-2 ${
                    plan.highlighted ? "text-white" : "text-gray-800"
                  }`}
                >
                  {plan.name}
                </motion.h3>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: plan.delay + 0.2 }}
                  viewport={{ once: true }}
                  className={`text-sm mb-6 ${
                    plan.highlighted ? "text-white/90" : "text-gray-600"
                  }`}
                >
                  {plan.description}
                </motion.p>

                {/* Price */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: plan.delay + 0.3, type: "spring" }}
                  viewport={{ once: true }}
                  className="mb-6"
                >
                  <span
                    className={`text-4xl md:text-5xl font-bold ${
                      plan.highlighted ? "text-white" : "text-gray-800"
                    }`}
                  >
                    ${plan.price}
                  </span>
                  <span
                    className={`text-lg ml-2 ${
                      plan.highlighted ? "text-white/80" : "text-gray-600"
                    }`}
                  >
                    {plan.period}
                  </span>
                </motion.div>

                {/* Features List */}
                <motion.ul
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: plan.delay + 0.4 }}
                  viewport={{ once: true }}
                  className="space-y-4 mb-8"
                >
                  {plan.features.map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: plan.delay + 0.5 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3"
                    >
                      {feature.included ? (
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <FaCheck className="text-white text-xs" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                          <FaTimes className="text-white text-xs" />
                        </div>
                      )}
                      <span
                        className={`text-sm ${
                          plan.highlighted ? "text-white/90" : "text-gray-700"
                        }`}
                      >
                        {feature.text}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: plan.delay + 0.8 }}
                  viewport={{ once: true }}
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                      plan.highlighted
                        ? "bg-white text-purple-600 hover:bg-gray-100"
                        : "bg-white border-2 border-gray-300 text-gray-800 hover:border-secondary hover:text-secondary"
                    }`}
                  >
                    {plan.buttonText}
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;

