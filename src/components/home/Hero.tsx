
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-medium text-primary px-3 py-1 bg-primary/10 rounded-full mb-6">
              Purposeful Design
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Elegant essentials designed for <span className="relative">modern living<span className="absolute bottom-0 left-0 w-full h-1 bg-primary/20"></span></span>
          </motion.h1>
          
          <motion.p 
            className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover our collection of beautifully crafted products that combine form and function for a simpler, more elegant lifestyle.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to="/products" className="btn-primary py-3 px-8">
              Shop Collection
            </Link>
            <Link to="/about" className="inline-flex items-center font-medium text-sm text-primary hover:text-primary/80 transition-colors">
              Learn our story <ArrowRight size={16} className="ml-2" />
            </Link>
          </motion.div>
        </div>
      </div>
      
      {/* Background Elements */}
      <motion.div 
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-secondary/20 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
