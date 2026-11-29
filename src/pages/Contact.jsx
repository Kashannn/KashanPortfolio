import React, { useState } from 'react'
import { motion } from 'framer-motion'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    projectType: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        projectType: '',
      })
    }, 2000)
  }

  const contactMethods = [
    {
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Email',
      value: 'kashanashraf5544@gmail.com',
      action: 'mailto:kashanashraf5544@gmail.com',
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: 'Phone',
      value: '+92 305 4294420',
      action: 'tel:+923054294420',
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      title: 'LinkedIn',
      value: 'Kashan Ashraf',
      action: 'https://www.linkedin.com/in/kashan-ashraf-083233233/',
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
      title: 'GitHub',
      value: '@Kashannn',
      action: 'https://github.com/Kashannn',
    },
  ]

  const services = [
    {
      title: 'Flutter App Development',
      description: 'Cross-platform mobile applications with native performance',
      price: 'Starting from $1000',
    },
    {
      title: 'UI/UX Design & Development',
      description: 'Beautiful, user-friendly interfaces that engage users',
      price: 'Starting from $500',
    },
    {
      title: 'API Integration & Backend',
      description: 'Seamless integration with Firebase, REST APIs, and more',
      price: 'Starting from $800',
    },
    {
      title: 'App Maintenance & Updates',
      description: 'Ongoing support and feature enhancements',
      price: 'Starting from $300/month',
    },
  ]

  const inputClass =
    'w-full rounded-xl border border-line bg-white/80 px-4 py-3 text-ink placeholder:text-mute/60 transition duration-200 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20'

  return (
    <div className="min-h-screen">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="section-shell py-16 sm:py-20"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-3">Contact</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="display-title mb-6 text-4xl sm:text-5xl"
          >
            Let&apos;s Work Together
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg leading-relaxed text-mute sm:text-xl"
          >
            Ready to bring your Flutter app idea to life? I&apos;m here to help you create amazing mobile experiences.
            Let&apos;s discuss your project and make it happen!
          </motion.p>
        </div>
      </motion.section>

      <div className="section-shell pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="surface p-8"
          >
            <h2 className="display-title mb-6 text-2xl sm:text-3xl">Send Message</h2>

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft">
                  <svg className="h-8 w-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-ink">Message Sent!</h3>
                <p className="mt-2 text-mute">Thank you for reaching out. I&apos;ll get back to you within 24 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 font-semibold text-accent hover:text-accent-deep transition duration-300"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-ink">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className={inputClass}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-ink">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className={inputClass}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink">Project Type</label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    className={inputClass}
                  >
                    <option value="">Select a project type</option>
                    <option value="new-app">New Flutter App</option>
                    <option value="existing-app">Existing App Enhancement</option>
                    <option value="ui-design">UI/UX Design</option>
                    <option value="consultation">Consultation</option>
                    <option value="maintenance">App Maintenance</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={inputClass}
                    placeholder="Project discussion"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={inputClass}
                    placeholder="Tell me about your project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="btn-primary w-full disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="-ml-1 mr-3 h-5 w-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="space-y-8"
          >
            <div className="surface p-8">
              <h3 className="display-title mb-6 text-2xl">Get In Touch</h3>
              <div className="space-y-3">
                {contactMethods.map((method) => (
                  <motion.a
                    key={method.title}
                    href={method.action}
                    target={method.action.startsWith('http') ? '_blank' : '_self'}
                    rel={method.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.01 }}
                    className="flex items-center rounded-xl border border-line/80 p-4 transition duration-300 hover:border-accent hover:shadow-soft"
                  >
                    <div className="mr-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent-deep">
                      {method.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-ink">{method.title}</h4>
                      <p className="text-sm text-mute">{method.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="surface p-8">
              <h3 className="display-title mb-6 text-2xl">Services & Pricing</h3>
              <div className="space-y-4">
                {services.map((service) => (
                  <div key={service.title} className="border-l-2 border-accent pl-4 py-1">
                    <h4 className="font-semibold text-ink">{service.title}</h4>
                    <p className="mb-1 text-sm text-mute">{service.description}</p>
                    <p className="text-sm font-semibold text-accent">{service.price}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl bg-accent-soft/60 p-4">
                <p className="text-sm text-accent-deep">
                  <strong>Note:</strong> All projects include free consultation and 30 days of post-launch support.
                </p>
              </div>
            </div>

            <div className="surface border-accent/20 bg-accent-soft/30 p-8">
              <div className="mb-4 flex items-center">
                <div className="mr-3 h-2.5 w-2.5 animate-pulse rounded-full bg-accent" />
                <h3 className="font-display text-xl font-bold text-ink">Available for New Projects</h3>
              </div>
              <p className="mb-4 text-mute">
                I&apos;m currently accepting new Flutter development projects.
                Let&apos;s schedule a free consultation to discuss your requirements!
              </p>
              <p className="text-sm text-mute">Response time: Usually within 24 hours</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Contact
