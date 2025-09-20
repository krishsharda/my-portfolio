'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaAws, FaDocker } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiMongodb } from 'react-icons/si';

const skills = [
  { icon: <FaHtml5 />, name: 'HTML5' },
  { icon: <FaCss3Alt />, name: 'CSS3' },
  { icon: <FaJsSquare />, name: 'JavaScript' },
  { icon: <SiTypescript />, name: 'TypeScript' },
  { icon: <FaReact />, name: 'React.js' },
  { icon: <SiNextdotjs />, name: 'Next.js' },
  { icon: <SiTailwindcss />, name: 'Tailwind CSS' },
  { icon: <FaNodeJs />, name: 'Node.js' },
  { icon: <SiMongodb />, name: 'MongoDB' },
  { icon: <FaDatabase />, name: 'SQL' },
  { icon: <FaGitAlt />, name: 'Git' },
  { icon: <FaAws />, name: 'AWS' },
  { icon: <FaDocker />, name: 'Docker' },
];

const AboutPage = () => {
  // Parent variants for staggered children
  const parentVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  // Section animation configs
  const sectionInitial = { opacity: 0, y: 50 };
  const sectionAnimate = { opacity: 1, y: 0 };
  const sectionTransition = { duration: 0.7 };

  const skillItemInitial = { opacity: 0, scale: 0.8 };
  const skillItemAnimate = { opacity: 1, scale: 1 };
  const skillItemTransition = { duration: 0.4 };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={parentVariants}
      className="space-y-16 py-12 relative overflow-hidden"
    >
      {/* Decorative background elements */}
      <motion.div
        initial={{ rotate: 45, opacity: 0 }}
        animate={{ rotate: 0, opacity: 0.1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute top-10 left-[-100px] w-64 h-64 bg-accent-1 rounded-full mix-blend-multiply filter blur-xl opacity-30 z-0"
      ></motion.div>
      <motion.div
        initial={{ rotate: -30, opacity: 0 }}
        animate={{ rotate: 0, opacity: 0.1 }}
        transition={{ duration: 2, delay: 0.7 }}
        className="absolute bottom-10 right-[-100px] w-80 h-80 bg-accent-2 rounded-full mix-blend-multiply filter blur-xl opacity-30 z-0"
      ></motion.div>


      <motion.div
        initial={sectionInitial}
        animate={sectionAnimate}
        transition={sectionTransition}
        className="text-center relative z-10"
      >
        <h1 className="text-5xl font-extrabold text-accent-1 mb-4 drop-shadow-md">About Me</h1>
        <p className="text-xl text-text-light max-w-3xl mx-auto">
          Get to know my journey, passions, and the tools I use to bring ideas to life.
        </p>
      </motion.div>

      <motion.div
        initial={sectionInitial}
        animate={sectionAnimate}
        transition={sectionTransition}
        className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10 p-8 bg-secondary-bg rounded-xl shadow-2xl border border-primary-bg"
      >
        <div className="flex justify-center">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8, type: "spring", stiffness: 100 }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-xl border-4 border-accent-1"
          >
            <Image
              src="/profile.jpg"
              alt="Your Name"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>
        </div>
        <div className="space-y-6 text-text-light">
          <p className="text-lg leading-relaxed">
            Hello! I'm a <span className="text-accent-1 font-semibold">passionate and dedicated developer</span> with a strong foundation in modern web technologies. My journey in programming began with a fascination for intricate systems and problem-solving, evolving into a career where I craft intuitive and high-performance web applications.
          </p>
          <p className="text-lg leading-relaxed">
            I thrive in environments where innovation is key, constantly seeking to learn and implement the latest tools and best practices. My goal is to build impactful software that is not only functional but also offers an exceptional user experience. When I'm not immersed in code, you can find me [Your Hobby 1, e.g., exploring new hiking trails, playing guitar, reading sci-fi], and [Your Hobby 2, e.g., contributing to open-source projects, experimenting with smart home tech].
          </p>
          <p className="text-lg leading-relaxed">
            I'm always open to connecting with fellow enthusiasts and discussing new opportunities.
          </p>
        </div>
      </motion.div>

  <motion.div
    initial={sectionInitial}
    animate={sectionAnimate}
    transition={sectionTransition}
    className="space-y-8 relative z-10"
  >
        <h2 className="text-4xl font-bold text-center text-accent-1 mb-8">My Skillset</h2>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={parentVariants}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-6 text-center"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={skillItemInitial}
              animate={skillItemAnimate}
              transition={skillItemTransition}
              whileHover={{ scale: 1.1, y: -5, boxShadow: "0 0 15px rgba(56, 189, 248, 0.5)" }} // Accent-1 glow
              className="flex flex-col items-center justify-center p-6 bg-secondary-bg rounded-lg shadow-lg border border-primary-bg cursor-pointer group"
            >
              <div className="text-accent-1 mb-3 transition-transform group-hover:scale-110">
                {skill.icon && <span className="text-5xl">{skill.icon}</span>}
              </div>
              <p className="mt-2 font-semibold text-text-light group-hover:text-accent-1 transition-colors">{skill.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default AboutPage;