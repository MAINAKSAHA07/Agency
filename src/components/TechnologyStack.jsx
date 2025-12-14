import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const TechnologyStack = () => {
  const svgRef = useRef(null);

  const technologies = [
    { name: 'React', category: 'Frontend', level: 95 },
    { name: 'Node.js', category: 'Backend', level: 90 },
    { name: 'TypeScript', category: 'Language', level: 92 },
    { name: 'Python', category: 'Language', level: 88 },
    { name: 'AWS', category: 'Cloud', level: 85 },
    { name: 'Docker', category: 'DevOps', level: 87 },
    { name: 'TensorFlow', category: 'AI', level: 80 },
    { name: 'MongoDB', category: 'Database', level: 83 },
  ];

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 800;
    const height = 600;
    svg.attr('width', width).attr('height', height);

    // Create a force simulation
    const simulation = d3
      .forceSimulation(technologies)
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(60));

    // Create nodes
    const nodes = svg
      .selectAll('g')
      .data(technologies)
      .enter()
      .append('g')
      .attr('class', 'node');

    // Add circles for nodes
    nodes
      .append('circle')
      .attr('r', (d) => 20 + d.level / 5)
      .attr('fill', (d, i) => {
        const colors = ['#06b6d4', '#3b82f6', '#a78bfa', '#34d399', '#fb7185', '#fb923c'];
        return colors[i % colors.length];
      })
      .attr('opacity', 0.8)
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .style('filter', 'drop-shadow(0 0 8px currentColor)');

    // Add labels
    nodes
      .append('text')
      .text((d) => d.name)
      .attr('text-anchor', 'middle')
      .attr('dy', 40)
      .attr('fill', '#f8fafc')
      .attr('font-size', '12px')
      .attr('font-weight', '500');

    // Update positions on tick
    simulation.on('tick', () => {
      nodes.attr('transform', (d) => `translate(${d.x},${d.y})`);
    });
  }, []);

  const categories = ['Frontend', 'Backend', 'Language', 'Cloud', 'DevOps', 'AI', 'Database'];

  return (
    <section className="section-padding relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-electric-blue rounded-full opacity-10 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-mint-green rounded-full opacity-10 blur-3xl" />
      </div>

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
            Technology Stack
          </p>
          <h2 className="text-heading-1 md:text-display-m mb-6">
            Powered by Industry-Leading Technologies
          </h2>
          <p className="text-body-l text-slate-300 max-w-3xl mx-auto">
            We leverage the best tools and frameworks to build robust, scalable, and innovative solutions.
          </p>
        </motion.div>

        {/* D3 Visualization Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-elevated rounded-3xl p-8 mb-12 overflow-hidden"
        >
          <div className="flex justify-center">
            <svg
              ref={svgRef}
              className="w-full max-w-4xl h-auto"
              style={{ minHeight: '600px' }}
            />
          </div>
        </motion.div>

        {/* Technology Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="glass-elevated rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer group"
            >
              <div className="w-16 h-16 rounded-xl glass flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold gradient-text">{tech.name[0]}</span>
              </div>
              <div className="text-body-s font-semibold mb-2">{tech.name}</div>
              <div className="text-caption text-slate-400">{tech.category}</div>
              <div className="mt-3 w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tech.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className="h-full bg-gradient-to-r from-neon-cyan to-soft-purple rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Category Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {categories.map((category, index) => (
            <motion.span
              key={index}
              whileHover={{ scale: 1.05 }}
              className="glass-subtle rounded-full px-4 py-2 text-body-s text-slate-300"
            >
              {category}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologyStack;

