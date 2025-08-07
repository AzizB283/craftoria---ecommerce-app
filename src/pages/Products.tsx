
import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import ProductList from '../components/products/ProductList';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../utils/supabase';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const { data: products = [], isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  // Filter products based on search term
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="py-24 bg-secondary/20">
        <div className="container-custom">
          <h1 className="text-3xl font-medium text-center mb-4">All Products</h1>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-8">
            Browse our complete collection of premium products designed for modern living
          </p>

          {/* Search bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
            <Input
              type="text"
              placeholder="Search products..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="container-custom py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="space-y-4">
                <div className="aspect-square bg-secondary/30 animate-pulse rounded-lg"></div>
                <div className="h-4 bg-secondary/30 animate-pulse rounded w-3/4"></div>
                <div className="h-4 bg-secondary/30 animate-pulse rounded w-1/4"></div>
              </div>
            ))}
          </div>
        </div>
      ) : error ? (
        <div className="container-custom py-16 text-center">
          <p className="text-destructive">Error loading products. Please try again later.</p>
        </div>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </Layout>
  );
};

export default Products;
