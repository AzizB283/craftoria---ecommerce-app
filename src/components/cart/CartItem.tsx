
import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem as CartItemType } from '../../types';
import { Minus, Plus, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion } from 'framer-motion';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1) {
      updateQuantity(product.id, newQuantity);
    }
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="flex border-b border-border py-6"
    >
      {/* Product Image */}
      <Link to={`/products/${product.id}`} className="relative w-20 h-20 sm:w-24 sm:h-24 bg-secondary/30 rounded-md overflow-hidden">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
      </Link>
      
      {/* Product Info */}
      <div className="flex-1 ml-4 flex flex-col justify-between">
        <div className="flex justify-between">
          <div>
            <Link to={`/products/${product.id}`} className="text-base font-medium hover:underline">
              {product.name}
            </Link>
            <p className="text-sm text-muted-foreground mt-1">${product.price.toFixed(2)}</p>
          </div>
          
          <button 
            onClick={() => removeFromCart(product.id)}
            className="text-muted-foreground hover:text-destructive transition-colors"
            aria-label="Remove item"
          >
            <X size={18} />
          </button>
        </div>
        
        {/* Quantity Control */}
        <div className="flex items-center mt-4">
          <div className="flex items-center border border-border rounded-md">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            
            <span className="w-10 text-center text-sm">{quantity}</span>
            
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>
          
          <div className="ml-auto font-medium">
            ${(product.price * quantity).toFixed(2)}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CartItem;
