"use client";
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="bg-secondary-bg text-text-light py-6 shadow-inner mt-12"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-sm text-text-dark">&copy; {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 sm:mt-0">
          <motion.a
            whileHover={{ scale: 1.2, color: '#38BDF8' }} // accent-1
            whileTap={{ scale: 0.9 }}
            href="https://github.com/your-username" target="_blank" rel="noopener noreferrer" className="text-text-dark hover:text-accent-1 transition-colors duration-300">
            <FaGithub size={24} />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: '#0077B5' }} // LinkedIn blue
            whileTap={{ scale: 0.9 }}
            href="https://linkedin.com/in/your-username" target="_blank" rel="noopener noreferrer" className="text-text-dark hover:text-blue-500 transition-colors duration-300">
            <FaLinkedin size={24} />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: '#1DA1F2' }} // Twitter blue
            whileTap={{ scale: 0.9 }}
            href="https://twitter.com/your-username" target="_blank" rel="noopener noreferrer" className="text-text-dark hover:text-blue-400 transition-colors duration-300">
            <FaTwitter size={24} />
          </motion.a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;