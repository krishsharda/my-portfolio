import { motion } from 'framer-motion';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  imageUrl?: string; // Optional image for the project
}

const ProjectCard = ({ title, description, tags, liveUrl, repoUrl, imageUrl }: ProjectCardProps) => {
  const cardInitial = { y: 50, opacity: 0 };
  const cardAnimate = { y: 0, opacity: 1 };
  const cardTransition = { duration: 0.6 };

  return (
    <motion.div
      initial={cardInitial}
      animate={cardAnimate}
      transition={cardTransition}
      whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05), 0 0 0 4px rgba(56, 189, 248, 0.5)" }} // Custom glow on hover
      className="bg-secondary-bg rounded-lg overflow-hidden shadow-xl border border-secondary-bg transition-all duration-300 ease-in-out cursor-pointer"
    >
      {imageUrl && (
        <div className="relative w-full h-48 bg-gray-700">
          <Image
            src={imageUrl}
            alt={`Screenshot of ${title}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
            className="rounded-t-lg"
          />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2 text-accent-1">{title}</h3>
        <p className="text-text-dark mb-4">{description}</p>
        <div className="flex flex-wrap gap-4 mb-4">
          {tags.map((tag) => (
            <span key={tag} className="text-gray-400">
              • {tag}
            </span>
          ))}
        </div>
        <div className="flex justify-start space-x-4 pt-2">
          <motion.a
            whileHover={{ y: -3 }}
            href={liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-accent-1 hover:text-accent-2 font-semibold transition-colors duration-300">
            Live Demo
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </motion.a>
          <motion.a
            whileHover={{ y: -3 }}
            href={repoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-accent-1 hover:text-accent-2 font-semibold transition-colors duration-300">
            GitHub
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;