import { motion } from 'framer-motion';
import { 
  Lightbulb, 
  Code, 
  Brain, 
  Megaphone, 
  Palette, 
  Smartphone,
  ArrowRight 
} from 'lucide-react';
import AutoScrollCarousel from './AutoScrollCarousel';

const Services = () => {
  const services = [
    {
      icon: Lightbulb,
      title: 'Tech Consulting',
      description: 'Strategic technology guidance and digital transformation roadmaps to help your business stay ahead of the curve.',
      features: ['Digital Strategy', 'Tech Stack', 'Process Optimization'],
      color: 'neon-cyan',
    },
    {
      icon: Code,
      title: 'Product Development',
      description: 'Custom software and applications built with cutting-edge technologies, designed for scalability and performance.',
      features: ['MVP Development', 'Scalable Architecture', 'Agile Process'],
      color: 'electric-blue',
    },
    {
      icon: Brain,
      title: 'AI & Automation',
      description: 'Intelligent systems that streamline operations and enhance decision-making through machine learning and automation.',
      features: ['Machine Learning', 'Process Automation', 'Predictive Analytics'],
      color: 'soft-purple',
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Data-driven campaigns that amplify your brand and drive growth through strategic SEO and performance marketing.',
      features: ['SEO', 'Content Strategy', 'Performance Marketing'],
      color: 'mint-green',
    },
    {
      icon: Palette,
      title: 'Brand Strategy',
      description: 'Cohesive brand identities that resonate with your target audience and create lasting impressions.',
      features: ['Brand Identity', 'Visual Design', 'Messaging'],
      color: 'coral-pink',
    },
    {
      icon: Smartphone,
      title: 'Web & Mobile Solutions',
      description: 'Responsive, high-performance applications for all platforms, ensuring seamless user experiences everywhere.',
      features: ['Responsive Design', 'Native Apps', 'Progressive Web Apps'],
      color: 'warm-orange',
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

  return (
    <section id="services" className="services-section section-padding relative z-[1]">
      {/* Background removed - using global background system */}

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="services-header text-center mb-16"
        >
          <span className="section-eyebrow">
            OUR SERVICES
          </span>
          <h2 className="section-heading text-heading-1 md:text-display-m mb-6">
            Complete Digital Solutions
          </h2>
          <p className="section-description text-body-l text-slate-300 max-w-3xl mx-auto">
            We offer comprehensive services to transform your business and drive innovation across all digital touchpoints.
          </p>
        </motion.div>

        {/* Desktop Grid View */}
        <div className="hidden lg:block">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="service-card glass-elevated rounded-3xl p-8 h-full min-h-[480px] flex flex-col cursor-pointer group"
                >
                  {/* Icon */}
                  <div className="mb-6 flex justify-center">
                    <div className="w-20 h-20 rounded-2xl glass flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className={`w-10 h-10 ${
                        service.color === 'neon-cyan' ? 'text-neon-cyan' :
                        service.color === 'electric-blue' ? 'text-electric-blue' :
                        service.color === 'soft-purple' ? 'text-soft-purple' :
                        service.color === 'mint-green' ? 'text-mint-green' :
                        service.color === 'coral-pink' ? 'text-coral-pink' :
                        'text-warm-orange'
                      }`} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-heading-3 mb-4 text-center">{service.title}</h3>

                  {/* Description */}
                  <p className="text-body-m text-slate-300 mb-6 text-center flex-grow">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 justify-center mb-6">
                    {service.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="glass-subtle rounded-full px-3 py-1 text-caption"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA Link */}
                  <motion.a
                    href="#contact"
                    whileHover={{ x: 5 }}
                    className={`flex items-center justify-center gap-2 text-sm font-medium group-hover:gap-3 transition-all ${
                      service.color === 'neon-cyan' ? 'text-neon-cyan' :
                      service.color === 'electric-blue' ? 'text-electric-blue' :
                      service.color === 'soft-purple' ? 'text-soft-purple' :
                      service.color === 'mint-green' ? 'text-mint-green' :
                      service.color === 'coral-pink' ? 'text-coral-pink' :
                      'text-warm-orange'
                    }`}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Mobile/Tablet AutoScroll Carousel */}
        <div className="lg:hidden">
          <AutoScrollCarousel speed={30} gap={24} pauseOnHover={true}>
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="service-card glass-elevated rounded-3xl p-8 w-[320px] min-h-[480px] flex flex-col cursor-pointer group"
                >
                  {/* Icon */}
                  <div className="mb-6 flex justify-center">
                    <div className="w-20 h-20 rounded-2xl glass flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className={`w-10 h-10 ${
                        service.color === 'neon-cyan' ? 'text-neon-cyan' :
                        service.color === 'electric-blue' ? 'text-electric-blue' :
                        service.color === 'soft-purple' ? 'text-soft-purple' :
                        service.color === 'mint-green' ? 'text-mint-green' :
                        service.color === 'coral-pink' ? 'text-coral-pink' :
                        'text-warm-orange'
                      }`} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-heading-3 mb-4 text-center">{service.title}</h3>

                  {/* Description */}
                  <p className="text-body-m text-slate-300 mb-6 text-center flex-grow">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 justify-center mb-6">
                    {service.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="glass-subtle rounded-full px-3 py-1 text-caption"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA Link */}
                  <motion.a
                    href="#contact"
                    whileHover={{ x: 5 }}
                    className={`flex items-center justify-center gap-2 text-sm font-medium group-hover:gap-3 transition-all ${
                      service.color === 'neon-cyan' ? 'text-neon-cyan' :
                      service.color === 'electric-blue' ? 'text-electric-blue' :
                      service.color === 'soft-purple' ? 'text-soft-purple' :
                      service.color === 'mint-green' ? 'text-mint-green' :
                      service.color === 'coral-pink' ? 'text-coral-pink' :
                      'text-warm-orange'
                    }`}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </motion.div>
              );
            })}
          </AutoScrollCarousel>
        </div>
      </div>
    </section>
  );
};

export default Services;
