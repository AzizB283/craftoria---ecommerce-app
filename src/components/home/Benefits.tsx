
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Package, RefreshCw, Shield } from 'lucide-react';

const benefits = [
  {
    icon: CheckCircle,
    title: 'Quality Materials',
    description: 'Every product is crafted from premium materials that are built to last.'
  },
  {
    icon: Package,
    title: 'Free Shipping',
    description: 'Enjoy free standard shipping on all orders over $50.'
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: '30-day hassle-free returns if you\'re not completely satisfied.'
  },
  {
    icon: Shield,
    title: 'Secure Checkout',
    description: 'Shop with confidence using our secure encryption technology.'
  }
];

const Benefits: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center text-center p-6"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                <benefit.icon className="text-primary w-6 h-6" />
              </div>
              <h3 className="font-medium text-lg mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
