import React from 'react'
import { motion } from 'framer-motion'

function Services() {
  const services = [
    {
      id: 1,
      title: 'Flutter App Development',
      description: 'Cross-platform mobile applications with native performance and beautiful UI',
      icon: (
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      features: [
        'Cross-platform development (iOS & Android)',
        'Native performance and smooth animations',
        'Custom UI/UX design implementation',
        'State management (Provider, Bloc, GetX)',
        'API integration and backend connectivity',
        'App store deployment and optimization',
      ],
      technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
      startingPrice: '$1000',
      timeline: '2-8 weeks',
    },
    {
      id: 2,
      title: 'AI Integration & Development',
      description: 'Intelligent features powered by AI and machine learning technologies',
      icon: (
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      features: [
        'OpenAI API integration (GPT models)',
        'Speech-to-text and text-to-speech',
        'Computer vision and image recognition',
        'Natural language processing',
        'Chatbot and virtual assistant development',
        'Machine learning model integration',
      ],
      technologies: ['OpenAI API', 'TensorFlow', 'ML Kit', 'Python'],
      startingPrice: '$1500',
      timeline: '3-10 weeks',
    },
    {
      id: 3,
      title: 'Backend & API Development',
      description: 'Robust backend solutions with secure APIs and real-time data management',
      icon: (
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      ),
      features: [
        'Firebase backend setup and configuration',
        'RESTful API development',
        'Real-time database implementation',
        'User authentication and authorization',
        'Cloud storage and file management',
        'Payment gateway integration',
      ],
      technologies: ['Firebase', 'Laravel', 'Node.js', 'MongoDB'],
      startingPrice: '$800',
      timeline: '1-6 weeks',
    },
    {
      id: 4,
      title: 'UI/UX Design & Development',
      description: 'Beautiful, user-friendly interfaces that provide exceptional user experiences',
      icon: (
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
        </svg>
      ),
      features: [
        'Custom UI/UX design from scratch',
        'Responsive design for all screen sizes',
        'Interactive animations and transitions',
        'Design system and component library',
        'Accessibility and usability optimization',
        'Prototyping and user testing',
      ],
      technologies: ['Figma', 'Adobe XD', 'Flutter Widgets', 'Material Design'],
      startingPrice: '$500',
      timeline: '1-4 weeks',
    },
    {
      id: 5,
      title: 'App Maintenance & Support',
      description: 'Ongoing support, updates, and feature enhancements for existing applications',
      icon: (
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      features: [
        'Regular app updates and bug fixes',
        'Performance optimization',
        'Security updates and patches',
        'New feature development',
        'App store compliance and updates',
        '24/7 technical support',
      ],
      technologies: ['Flutter', 'Firebase', 'Git', 'CI/CD'],
      startingPrice: '$300/month',
      timeline: 'Ongoing',
    },
    {
      id: 6,
      title: 'Consultation & Code Review',
      description: 'Expert guidance on Flutter best practices, architecture, and code optimization',
      icon: (
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      features: [
        'Code review and optimization',
        'Architecture consultation',
        'Performance analysis',
        'Best practices guidance',
        'Technology stack recommendations',
        'Project planning and estimation',
      ],
      technologies: ['Flutter', 'Dart', 'Architecture Patterns', 'Best Practices'],
      startingPrice: '$100/hour',
      timeline: '1-2 weeks',
    },
  ]

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We discuss your requirements, goals, and project scope to create a detailed plan.',
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Creating wireframes, UI designs, and interactive prototypes for your approval.',
    },
    {
      step: '03',
      title: 'Development',
      description: 'Building your app with clean, maintainable code and regular progress updates.',
    },
    {
      step: '04',
      title: 'Testing & Optimization',
      description: 'Thorough testing across devices and platforms to ensure quality and performance.',
    },
    {
      step: '05',
      title: 'Deployment & Support',
      description: "App store deployment and ongoing support to ensure your app's success.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
  }

  return (
    <div className="min-h-screen">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="section-shell py-16 sm:py-20"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-3">What I Offer</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="display-title mb-6 text-4xl sm:text-5xl"
          >
            My Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg leading-relaxed text-mute sm:text-xl"
          >
            Comprehensive Flutter development services to bring your mobile app ideas to life.
            From concept to deployment, I provide end-to-end solutions tailored to your needs.
          </motion.p>
        </div>
      </motion.section>

      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="section-shell pb-20"
      >
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <motion.article
              key={service.id}
              variants={itemVariants}
              className="surface flex flex-col overflow-hidden transition duration-300 hover:border-accent/40 hover:shadow-lift"
            >
              <div className="border-b border-line/80 p-6">
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-deep">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">{service.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-accent">Starting at {service.startingPrice}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-mute">{service.description}</p>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-6">
                  <h4 className="mb-3 font-semibold text-ink">What&apos;s Included:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start text-sm text-mute">
                        <svg className="mr-2 mt-0.5 h-4 w-4 flex-shrink-0 text-accent" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="mb-3 font-semibold text-ink">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-line/80 pt-4">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-mute">Timeline</p>
                    <p className="font-semibold text-ink">{service.timeline}</p>
                  </div>
                  <a href="mailto:kashanashraf5544@gmail.com" className="btn-primary py-2 px-4 text-sm">
                    Get Started
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="border-y border-line/80 bg-white/50 py-20"
      >
        <div className="section-shell">
          <div className="mb-16 text-center">
            <p className="eyebrow mb-3">Process</p>
            <h2 className="display-title mb-4 text-3xl">My Development Process</h2>
            <p className="mx-auto max-w-3xl text-lg text-mute">
              A streamlined approach to deliver high-quality Flutter applications on time and within budget.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 hidden h-full w-px -translate-x-1/2 bg-line lg:block" />

            <div className="space-y-10 lg:space-y-14">
              {process.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`flex flex-col items-center lg:flex-row ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-10' : 'lg:pl-10'}`}>
                    <div className="surface p-6">
                      <h3 className="font-display text-xl font-bold text-ink">{item.title}</h3>
                      <p className="mt-2 leading-relaxed text-mute">{item.description}</p>
                    </div>
                  </div>

                  <div className="relative z-10 my-5 flex h-14 w-14 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-white lg:my-0">
                    {item.step}
                  </div>

                  <div className="hidden w-full lg:block lg:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="section-shell py-20"
      >
        <div className="surface mx-auto max-w-3xl border-accent/20 bg-accent-soft/20 p-8 text-center sm:p-10">
          <h2 className="display-title mb-4 text-3xl">Ready to Start Your Project?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-mute">
            Let&apos;s discuss your requirements and create something amazing together.
            Free consultation available for all new projects.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a href="mailto:kashanashraf5544@gmail.com" className="btn-primary">
              Start Free Consultation
            </a>
            <a href="tel:+923054294420" className="btn-secondary">
              Call Now: +92 305 4294420
            </a>
          </div>
        </div>
      </motion.section>
    </div>
  )
}

export default Services
