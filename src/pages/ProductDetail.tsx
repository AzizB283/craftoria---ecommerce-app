
import React from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useQuery } from '@tanstack/react-query';
import { getProductById } from '../utils/supabase';
import { useCart } from '../context/CartContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Minus, Plus, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const ProductDetail: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const [quantity, setQuantity] = React.useState(1);
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const { addToCart } = useCart();

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => getProductById(productId || ''),
    enabled: !!productId,
  });

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      toast.success(`Added ${quantity} ${product.name} to your cart`);
    }
  };

  const incrementQuantity = () => {
    if (product && quantity < product.inventory) {
      setQuantity(prev => prev + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container-custom py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="aspect-square bg-secondary/30 animate-pulse rounded-lg"></div>
            <div className="space-y-4">
              <div className="h-8 bg-secondary/30 animate-pulse rounded w-3/4"></div>
              <div className="h-6 bg-secondary/30 animate-pulse rounded w-1/4"></div>
              <div className="h-4 bg-secondary/30 animate-pulse rounded w-full mt-6"></div>
              <div className="h-4 bg-secondary/30 animate-pulse rounded w-full"></div>
              <div className="h-4 bg-secondary/30 animate-pulse rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="container-custom py-12 text-center">
          <h2 className="text-2xl font-medium mb-4">Product Not Found</h2>
          <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/products">
            <Button>Return to Products</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-custom py-12">
        <Link to="/products" className="flex items-center text-muted-foreground hover:text-foreground transition-colors mb-8 mt-8">
          <ArrowLeft size={16} className="mr-2" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="overflow-hidden rounded-lg bg-secondary/20">
              <img 
                src={product.images[activeImageIndex]} 
                alt={product.name}
                className="w-full h-auto object-cover aspect-square"
              />
            </div>
            
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4 mt-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`rounded-md overflow-hidden border-2 ${
                      index === activeImageIndex ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-auto aspect-square object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-3xl font-medium mb-2">{product.name}</h1>
              <p className="text-2xl">${product.price.toFixed(2)}</p>
            </div>

            <div>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            <div className="pt-4">
              <p className="text-sm text-muted-foreground mb-2">Quantity</p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border rounded-md">
                  <button 
                    onClick={decrementQuantity} 
                    className="px-3 py-2 hover:bg-secondary/50 transition-colors"
                    disabled={quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 py-2 min-w-[40px] text-center">{quantity}</span>
                  <button 
                    onClick={incrementQuantity} 
                    className="px-3 py-2 hover:bg-secondary/50 transition-colors"
                    disabled={product.inventory <= quantity}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">
                  {product.inventory > 0 ? `${product.inventory} in stock` : 'Out of stock'}
                </p>
              </div>
            </div>

            <Button 
              onClick={handleAddToCart} 
              className="w-full mt-6 py-6" 
              disabled={product.inventory <= 0}
            >
              <ShoppingCart size={16} className="mr-2" />
              Add to Cart
            </Button>

            <div className="border-t pt-6 mt-6">
              <p className="text-sm text-muted-foreground">
                Category: <span className="text-foreground">{product.category}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
