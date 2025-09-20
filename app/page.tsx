'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div className="relative flex flex-col items-center justify-center text-center py-20 min-h-[calc(100vh-14rem)] overflow-hidden">
      {/* Background Overlay for better text readability */}
      <div className="absolute inset-0 bg-primary-bg/70 z-0"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center justify-center max-w-4xl mx-auto px-4"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white leading-tight tracking-tight mb-4"
        >
          {"Hi, I'm "}
          <span className="text-accent-1 drop-shadow-lg">Krish Sharda</span>
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="mt-4 text-lg sm:text-2xl text-text-light max-w-3xl mx-auto font-light"
        >
          A passionate <span className="font-medium text-accent-1">Full-Stack Developer</span> specializing in building modern, responsive web applications with a focus on user experience and performance.
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="mt-2 text-md sm:text-xl text-text-dark max-w-3xl mx-auto"
        >
          Let's create something amazing together.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/projects"
            className="px-10 py-4 bg-accent-1 text-white font-semibold text-lg rounded-full shadow-lg hover:bg-accent-2 transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-accent-1/50"
          >
            View My Work
          </Link>
          <Link
            href="/contact"
            className="text-lg underline underline-offset-4"
          >
            Contact Me
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}