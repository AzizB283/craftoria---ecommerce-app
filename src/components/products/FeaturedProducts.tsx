
import React from 'react';
import { Product } from '../../types';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface FeaturedProductsProps {
  products: Product[];
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ products }) => {
  if (!products || products.length === 0) return null;
  
  // Get the first product for the showcase
  const showcaseProduct = products[0];
  // Get the rest of the products (up to 3 more)
  const otherProducts = products.slice(1, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container-custom">
        <motion.div 
          className="flex flex-col items-center text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-medium text-primary px-3 py-1 bg-primary/10 rounded-full mb-4">
            Featured Collection
          </span>
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Designed for minimalists
          </h2>
          <p className="text-muted-foreground max-w-xl">
            Our curated selection of premium products combines elegant design with exceptional functionality.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Showcase product */}
          <motion.div variants={itemVariants} className="relative">
            <Link to={`/products/${showcaseProduct.id}`} className="block group relative h-full">
              <div className="relative overflow-hidden rounded-lg aspect-[4/5] h-full bg-white">
                <img 
                  src={showcaseProduct.images[0]} 
                  alt={showcaseProduct.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <h3 className="text-xl font-medium mb-2">{showcaseProduct.name}</h3>
                  <div className="flex items-center">
                    <span className="text-white/90 mr-2">View product</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Product grid */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {otherProducts.map((product) => (
              <Link 
                key={product.id} 
                to={`/products/${product.id}`} 
                className="block group relative"
              >
                <div className="overflow-hidden rounded-lg aspect-square">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-medium text-base truncate">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mt-1">${product.price.toFixed(2)}</p>
                </div>
              </Link>
            ))}
            
            <Link 
              to="/products" 
              className="flex flex-col items-center justify-center rounded-lg aspect-square bg-primary/5 hover:bg-primary/10 transition-colors duration-300"
            >
              <span className="text-primary font-medium mb-2">View All</span>
              <ArrowRight size={20} className="text-primary" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
