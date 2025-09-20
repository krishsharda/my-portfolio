'use client';

import { motion, easeInOut, easeOut } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaPhoneAlt } from 'react-icons/fa';
import { useState } from 'react';

const contactMethods = [
  {
    icon: <FaEnvelope size={30} />,
    method: 'Email',
    value: 'krishsharda18@gmail.com',
    href: 'mailto:krishsharda18@gmail.com',
    color: 'hover:text-red-500',
  },
  {
    icon: <FaLinkedin size={30} />,
    method: 'LinkedIn',
    value: 'linkedin.com/in/krish-sharda',
    href: 'https://linkedin.com/in/krish-sharda',
    color: 'hover:text-blue-600',
  },
  {
    icon: <FaGithub size={30} />,
    method: 'GitHub',
    value: 'github.com/krishsharda',
    href: 'https://github.com/krishsharda',
    color: 'hover:text-gray-400',
  },
  {
    icon: <FaPhoneAlt size={30} />,
    method: 'Phone',
    value: '9982411178',
    href: '<tel:91>9982411178</tel:91>',
    color: 'hover:text-green-500',
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Form Submitted:', formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeInOut } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: easeOut } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
      className="py-12 relative overflow-hidden"
    >
      <motion.div variants={sectionVariants} className="text-center mb-16 relative z-10">
        <h1 className="text-5xl font-extrabold text-accent-1 mb-4 drop-shadow-md">Get In Touch</h1>
        <p className="text-xl text-text-light max-w-3xl mx-auto">
          I'm currently open to new opportunities, collaborations, and conversations. Don't hesitate to reach out!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto relative z-10 p-4">
        {/* Contact Methods Section (No changes here) */}
        <motion.div variants={sectionVariants} className="bg-secondary-bg p-8 rounded-xl shadow-2xl border border-primary-bg">
          <h2 className="text-3xl font-bold text-accent-1 mb-6">Connect With Me</h2>
          <div className="space-y-6">
            {contactMethods.map((contact, index) => (
              <motion.a
                key={index}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                whileHover={{ x: 10, scale: 1.02 }}
                className={`flex items-center gap-4 p-4 rounded-lg bg-primary-bg hover:bg-primary-bg/70 transition-all duration-300 group ${contact.color}`}
              >
                <div className="text-accent-1 group-hover:text-accent-2 transition-colors">{contact.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-text-light">{contact.method}</h3>
                  <p className="text-text-dark group-hover:text-text-light transition-colors">{contact.value}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* === EDITED SECTION STARTS HERE === */}
        <motion.div variants={sectionVariants} className="bg-secondary-bg p-8 rounded-xl shadow-2xl border border-primary-bg">
          {/* Centered the heading */}
          <h2 className="text-3xl font-bold text-accent-1 mb-6 text-center">Send Me a Message</h2>
          
          {/* Made the form narrower, centered it, and reduced spacing */}
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
            <div>
              {/* Made label text smaller */}
              <label htmlFor="name" className="block text-text-light text-sm font-medium mb-1">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                // Reduced padding to make the input shorter
                className="w-full p-2 bg-primary-bg border border-text-dark/30 rounded-md text-text-light focus:ring-accent-1 focus:border-accent-1 outline-none transition-all"
                required
              />
            </div>
            <div>
              {/* Made label text smaller */}
              <label htmlFor="email" className="block text-text-light text-sm font-medium mb-1">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                // Reduced padding to make the input shorter
                className="w-full p-2 bg-primary-bg border border-text-dark/30 rounded-md text-text-light focus:ring-accent-1 focus:border-accent-1 outline-none transition-all"
                required
              />
            </div>
            <div>
              {/* Made label text smaller */}
              <label htmlFor="message" className="block text-text-light text-sm font-medium mb-1">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4} // Reduced rows
                value={formData.message}
                onChange={handleChange}
                // Reduced padding to make the input shorter
                className="w-full p-2 bg-primary-bg border border-text-dark/30 rounded-md text-text-light focus:ring-accent-1 focus:border-accent-1 outline-none transition-all"
                required
              ></textarea>
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(56, 189, 248, 0.7)" }}
              whileTap={{ scale: 0.98 }}
              // Reduced padding to make the button shorter
              className="w-full bg-accent-1 text-white py-2 rounded-md font-semibold text-base hover:bg-accent-2 transition-all duration-300 flex items-center justify-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </>
              ) : 'Send Message'}
            </motion.button>

            {submitStatus === 'success' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-green-500 mt-4"
              >
                Message sent successfully! I'll get back to you soon.
              </motion.p>
            )}
            {submitStatus === 'error' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-red-500 mt-4"
              >
                Oops! Something went wrong. Please try again or contact me directly.
              </motion.p>
            )}
          </form>
        </motion.div>
        {/* === EDITED SECTION ENDS HERE === */}
      </div>
    </motion.div>
  );
};

export default ContactPage;
