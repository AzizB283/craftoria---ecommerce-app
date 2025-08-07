
import React from 'react';
import Layout from '../components/layout/Layout';
import Hero from '../components/home/Hero';
import Benefits from '../components/home/Benefits';
import FeaturedProducts from '../components/products/FeaturedProducts';
import ProductList from '../components/products/ProductList';
import { useQuery } from '@tanstack/react-query';
import { getFeaturedProducts, getProducts } from '../utils/supabase';

const Index: React.FC = () => {
  // Get featured products
  const { data: featuredProducts = [], isLoading: featuredLoading, error: featuredError } = useQuery({
    queryKey: ['featuredProducts'],
    queryFn: getFeaturedProducts,
  });

  // Get new arrivals (all products, limited to 4)
  const { data: allProducts = [], isLoading: newArrivalsLoading, error: newArrivalsError } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });
  
  // Get the 4 newest products for new arrivals section
  const newArrivals = [...allProducts].sort((a, b) => 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  ).slice(0, 4);

  return (
    <Layout>
      <Hero />
      <Benefits />
      
      {/* Featured Products Section */}
      {featuredLoading ? (
        <div className="py-24 bg-secondary/30">
          <div className="container-custom">
            <div className="flex flex-col items-center text-center mb-16">
              <span className="text-sm font-medium text-primary px-3 py-1 bg-primary/10 rounded-full mb-4">
                Featured Collection
              </span>
              <h2 className="text-3xl md:text-4xl font-medium mb-4">
                Designed for minimalists
              </h2>
              <div className="h-4 bg-secondary/30 animate-pulse rounded w-1/2 mx-auto"></div>
            </div>
          </div>
        </div>
      ) : featuredError ? (
        <div className="py-24 bg-secondary/10">
          <div className="container-custom text-center">
            <p className="text-destructive">Error loading featured products. Please try again later.</p>
          </div>
        </div>
      ) : (
        <FeaturedProducts products={featuredProducts} />
      )}
      
      {/* New Arrivals Section */}
      {newArrivalsLoading ? (
        <div className="container-custom py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-medium">New Arrivals</h2>
            <div className="h-4 bg-secondary/30 animate-pulse rounded w-1/2 mx-auto mt-3"></div>
          </div>
        </div>
      ) : newArrivalsError ? (
        <div className="container-custom py-16 text-center">
          <p className="text-destructive">Error loading new arrivals. Please try again later.</p>
        </div>
      ) : (
        <ProductList 
          products={newArrivals} 
          title="New Arrivals" 
          subtitle="The latest additions to our collection of premium products"
        />
      )}
    </Layout>
  );
};

export default Index;
