import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import AutoScrollCarousel from './AutoScrollCarousel';

const Portfolio = () => {
  const projects = [
    {
      title: 'Quantum Computing Interface',
      category: 'Research & Development',
      description: 'Advanced visualization platform for quantum computing research',
      metrics: ['+200% Efficiency', '6-Month Timeline'],
      gradient: 'from-purple-500 to-pink-500',
      size: 'large',
    },
    {
      title: 'Smart City Dashboard',
      category: 'Urban Planning',
      description: 'Real-time data visualization for city infrastructure management',
      metrics: ['+150% Growth', '4-Month Timeline'],
      gradient: 'from-blue-500 to-cyan-500',
      size: 'medium',
    },
    {
      title: 'AI Algorithm Visualizer',
      category: 'Machine Learning',
      description: 'Interactive tool for visualizing and understanding ML algorithms',
      metrics: ['+180% Insights', '5-Month Timeline'],
      gradient: 'from-green-500 to-emerald-500',
      size: 'medium',
    },
    {
      title: 'Autonomous Vehicle UX',
      category: 'Automotive Design',
      description: 'Next-generation user interface for autonomous vehicle systems',
      metrics: ['+120% Engagement', '8-Month Timeline'],
      gradient: 'from-orange-500 to-red-500',
      size: 'medium',
    },
    {
      title: 'Biotech Genome Editor',
      category: 'Genetics & Bioinformatics',
      description: 'Cutting-edge platform for genome editing and analysis',
      metrics: ['+250% Accuracy', '10-Month Timeline'],
      gradient: 'from-teal-500 to-blue-500',
      size: 'large',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const ProjectCard = ({ project, index }) => (
    <motion.div
      key={index}
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass-elevated rounded-3xl overflow-hidden cursor-pointer group relative h-full min-h-[500px] flex flex-col"
    >
      {/* Image/Background */}
      <div className={`h-64 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm group-hover:bg-black/20 transition-all duration-300" />
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
            <ExternalLink className="w-12 h-12 text-white" />
          </div>
        </motion.div>
      </div>

      {/* Content Overlay */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <span className="glass-subtle rounded-full px-3 py-1 text-caption text-neon-cyan">
            {project.category}
          </span>
        </div>
        <h3 className="text-heading-3 mb-3">{project.title}</h3>
        <p className="text-body-s text-slate-300 mb-4">{project.description}</p>
        
        {/* Metrics */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.metrics.map((metric, idx) => (
            <span
              key={idx}
              className="glass-subtle rounded-full px-3 py-1 text-caption text-slate-400"
            >
              {metric}
            </span>
          ))}
        </div>

        {/* CTA */}
        <motion.a
          href="#"
          whileHover={{ x: 5 }}
          className="flex items-center gap-2 text-neon-cyan text-sm font-medium group-hover:gap-3 transition-all"
        >
          View Project
          <ArrowRight className="w-4 h-4" />
        </motion.a>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 rounded-3xl border-2 border-neon-cyan/50 blur-xl" />
      </div>
    </motion.div>
  );

  return (
    <section id="portfolio" className="section-padding relative z-[1]">
      {/* Background removed - using global background system */}

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-label uppercase tracking-wider text-neon-cyan mb-4">
            Featured Projects
          </p>
          <h2 className="text-heading-1 md:text-display-m mb-6">
            Our Latest Work
          </h2>
          <p className="text-body-l text-slate-300 max-w-3xl mx-auto">
            Explore our portfolio of innovative projects that have transformed businesses and industries.
          </p>
        </motion.div>

        {/* Filter Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {['All', 'Web Apps', 'Mobile', 'AI Solutions', 'Branding'].map((tag, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                index === 0
                  ? 'glass-elevated text-neon-cyan'
                  : 'glass text-slate-300 hover:text-white'
              }`}
            >
              {tag}
            </motion.button>
          ))}
        </motion.div>

        {/* Desktop Grid View */}
        <div className="hidden lg:block">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="portfolio-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </motion.div>
        </div>

        {/* Mobile/Tablet AutoScroll Carousel */}
        <div className="lg:hidden">
          <AutoScrollCarousel speed={35} gap={24} pauseOnHover={true}>
            {projects.map((project, index) => (
              <div key={index} className="w-[380px]">
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </AutoScrollCarousel>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
