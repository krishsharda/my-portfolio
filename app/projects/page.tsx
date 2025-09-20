'use client';

import { motion } from 'framer-motion';
import ProjectCard from '@/components/ProjectCard';

const projects = [
  {
    title: 'Modern E-commerce Platform',
    description: 'A full-stack e-commerce solution with user authentication, product management, shopping cart, and secure payment processing.',
    tags: ['Next.js', 'React', 'TypeScript', 'Stripe', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: '#',
    repoUrl: '#',
    imageUrl: '/project-ecommerce.jpg', // Add your project image here
  },
  {
    title: 'AI Chatbot Integration',
    description: 'Developed an intelligent chatbot integrated with various APIs for dynamic responses, built for customer support and lead generation.',
    tags: ['Node.js', 'Express', 'OpenAI API', 'MongoDB', 'Socket.IO'],
    liveUrl: '#',
    repoUrl: '#',
    imageUrl: '/project-chatbot.jpg', // Add your project image here
  },
  {
    title: 'Personalized Dashboard App',
    description: 'A customizable user dashboard for managing tasks, tracking progress, and visualizing data with interactive charts.',
    tags: ['Vue.js', 'Firebase', 'Chart.js', 'SCSS', 'Vite'],
    liveUrl: '#',
    repoUrl: '#',
    imageUrl: '/project-dashboard.jpg', // Add your project image here
  },
  {
    title: 'Real-time Collaborative Whiteboard',
    description: 'An online whiteboard allowing multiple users to draw and interact simultaneously, featuring real-time synchronization.',
    tags: ['React', 'WebSockets', 'Canvas API', 'Konva.js'],
    liveUrl: '#',
    repoUrl: '#',
    imageUrl: '/project-whiteboard.jpg', // Add your project image here
  },
  {
    title: 'Decentralized Voting System',
    description: 'A blockchain-based secure and transparent voting application, ensuring immutability and verifiable results.',
    tags: ['Ethereum', 'Solidity', 'Web3.js', 'React'],
    liveUrl: '#',
    repoUrl: '#',
    imageUrl: '/project-blockchain.jpg', // Add your project image here
  },
  {
    title: 'Recipe & Meal Planner',
    description: 'An application to discover new recipes, plan meals for the week, and generate grocery lists.',
    tags: ['Next.js', 'GraphQL', 'Apollo Client', 'Nutritionix API'],
    liveUrl: '#',
    repoUrl: '#',
    imageUrl: '/project-recipe.jpg', // Add your project image here
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Smoother stagger for cards
      delayChildren: 0.2,
    },
  },
};

const ProjectsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="py-12"
    >
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-5xl font-extrabold text-accent-1 mb-4 drop-shadow-md">My Projects</h1>
        <p className="text-xl text-text-light max-w-3xl mx-auto">
          A showcase of my recent work, highlighting my skills and passion for development.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10"
      >
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default ProjectsPage;