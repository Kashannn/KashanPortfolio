import React from 'react'
import { motion } from 'framer-motion'

function Services() {
  const services = [
    {
      id: 1,
      title: "Flutter App Development",
      description: "Cross-platform mobile applications with native performance and beautiful UI",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      features: [
        "Cross-platform development (iOS & Android)",
        "Native performance and smooth animations",
        "Custom UI/UX design implementation",
        "State management (Provider, Bloc, GetX)",
        "API integration and backend connectivity",
        "App store deployment and optimization"
      ],
      technologies: ["Flutter", "Dart", "Firebase", "REST APIs"],
      startingPrice: "$1000",
      timeline: "2-8 weeks",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "AI Integration & Development",
      description: "Intelligent features powered by AI and machine learning technologies",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      features: [
        "OpenAI API integration (GPT models)",
        "Speech-to-text and text-to-speech",
        "Computer vision and image recognition",
        "Natural language processing",
        "Chatbot and virtual assistant development",
        "Machine learning model integration"
      ],
      technologies: ["OpenAI API", "TensorFlow", "ML Kit", "Python"],
      startingPrice: "$1500",
      timeline: "3-10 weeks",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: "Backend & API Development",
      description: "Robust backend solutions with secure APIs and real-time data management",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      ),
      features: [
        "Firebase backend setup and configuration",
        "RESTful API development",
        "Real-time database implementation",
        "User authentication and authorization",
        "Cloud storage and file management",
        "Payment gateway integration"
      ],
      technologies: ["Firebase", "Laravel", "Node.js", "MongoDB"],
      startingPrice: "$800",
      timeline: "1-6 weeks",
      color: "from-green-500 to-teal-500"
    },
    {
      id: 4,
      title: "UI/UX Design & Development",
      description: "Beautiful, user-friendly interfaces that provide exceptional user experiences",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
        </svg>
      ),
      features: [
        "Custom UI/UX design from scratch",
        "Responsive design for all screen sizes",
        "Interactive animations and transitions",
        "Design system and component library",
        "Accessibility and usability optimization",
        "Prototyping and user testing"
      ],
      technologies: ["Figma", "Adobe XD", "Flutter Widgets", "Material Design"],
      startingPrice: "$500",
      timeline: "1-4 weeks",
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      title: "App Maintenance & Support",
      description: "Ongoing support, updates, and feature enhancements for existing applications",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      features: [
        "Regular app updates and bug fixes",
        "Performance optimization",
        "Security updates and patches",
        "New feature development",
        "App store compliance and updates",
        "24/7 technical support"
      ],
      technologies: ["Flutter", "Firebase", "Git", "CI/CD"],
      startingPrice: "$300/month",
      timeline: "Ongoing",
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 6,
      title: "Consultation & Code Review",
      description: "Expert guidance on Flutter best practices, architecture, and code optimization",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      features: [
        "Code review and optimization",
        "Architecture consultation",
        "Performance analysis",
        "Best practices guidance",
        "Technology stack recommendations",
        "Project planning and estimation"
      ],
      technologies: ["Flutter", "Dart", "Architecture Patterns", "Best Practices"],
      startingPrice: "$100/hour",
      timeline: "1-2 weeks",
      color: "from-yellow-500 to-orange-500"
    }
  ]

  const process = [
    {
      step: "01",
      title: "Discovery & Planning",
      description: "We discuss your requirements, goals, and project scope to create a detailed plan."
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description: "Creating wireframes, UI designs, and interactive prototypes for your approval."
    },
    {
      step: "03",
      title: "Development",
      description: "Building your app with clean, maintainable code and regular progress updates."
    },
    {
      step: "04",
      title: "Testing & Optimization",
      description: "Thorough testing across devices and platforms to ensure quality and performance."
    },
    {
      step: "05",
      title: "Deployment & Support",
      description: "App store deployment and ongoing support to ensure your app's success."
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-20 px-4"
      >
        <div className="container mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-5xl font-bold text-gray-800 mb-6"
          >
            My Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Comprehensive Flutter development services to bring your mobile app ideas to life. 
            From concept to deployment, I provide end-to-end solutions tailored to your needs.
          </motion.p>
        </div>
      </motion.section>

      {/* Services Grid */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="pb-20 px-4"
      >
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                {/* Service Header */}
                <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{service.title}</h3>
                      <p className="text-sm opacity-90">Starting at {service.startingPrice}</p>
                    </div>
                  </div>
                  <p className="text-sm opacity-90 leading-relaxed">{service.description}</p>
                </div>

                <div className="p-6">
                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">What's Included:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-600">
                          <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Timeline & CTA */}
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">Timeline</p>
                      <p className="font-medium text-gray-800">{service.timeline}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-300"
                    >
                      Get Started
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Process Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-20 px-4 bg-white"
      >
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">My Development Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A streamlined approach to deliver high-quality Flutter applications on time and within budget.
            </p>
          </div>

          <div className="relative">
            {/* Process Timeline */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200 hidden lg:block"></div>
            
            <div className="space-y-12 lg:space-y-16">
              {process.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`flex flex-col lg:flex-row items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    <div className="bg-gray-50 rounded-2xl p-6 shadow-lg">
                      <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg my-6 lg:my-0 relative z-10">
                    {item.step}
                  </div>
                  
                  <div className="w-full lg:w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600"
      >
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss your requirements and create something amazing together. 
            Free consultation available for all new projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:kashanashraf5544@gmail.com"
              className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition duration-300"
            >
              Start Free Consultation
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+923054294420"
              className="border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition duration-300"
            >
              Call Now: +92 305 4294420
            </motion.a>
          </div>
        </div>
      </motion.section>
    </div>
  )
}

export default Services