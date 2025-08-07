import React from 'react';
import Layout from '../components/layout/Layout';
import { motion } from 'framer-motion';
import { Sparkles, Leaf, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <Layout>
      <div className="container-custom py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-semibold mb-8 text-center text-primary">About Us</h1>

          <div className="prose prose-lg max-w-none">
            <p className="mb-6">
              Welcome to <span className="font-medium">Craftoria</span>, where simplicity meets functionality. We believe that less is more, and that quality should never be compromised.
            </p>
          
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-medium mt-10 mb-4">Our Story</h2>
              <p className="mb-6">
                Founded in 2025, Craftoria was born from a passion for well-crafted, sustainable products that stand the test of time. Our journey began with a simple question: what if we could create products that are both beautiful and practical, without unnecessary frills?
              </p>
            </motion.div>

            <h2 className="text-2xl font-medium mt-10 mb-4">Our Mission</h2>
            <p className="mb-6">
              Our mission is to provide high-quality, ethically-made products that enhance your everyday life. We're committed to sustainability, transparency, and exceptional customer service at every step of the journey.
            </p>

            <h2 className="text-2xl font-medium mt-10 mb-4">Our Materials</h2>
            <p className="mb-6">
              We source only the finest materials from trusted suppliers who share our values of quality and sustainability. Each product is carefully designed and rigorously tested to ensure it meets our standards of excellence.
            </p>
          </div>

          <div className="mt-16 p-8 bg-secondary/10 rounded-lg">
            <h3 className="text-2xl font-semibold mb-6 text-center">Our Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                <Sparkles className="mx-auto mb-3 text-primary" size={32} />
                <h4 className="font-medium mb-2">Quality</h4>
                <p className="text-muted-foreground">We never compromise on the quality of our products.</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                <Leaf className="mx-auto mb-3 text-primary" size={32} />
                <h4 className="font-medium mb-2">Sustainability</h4>
                <p className="text-muted-foreground">We're committed to environmentally responsible practices.</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                <ShieldCheck className="mx-auto mb-3 text-primary" size={32} />
                <h4 className="font-medium mb-2">Transparency</h4>
                <p className="text-muted-foreground">We believe in honest communication and fair pricing.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default About;
