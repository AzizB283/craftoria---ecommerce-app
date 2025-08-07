import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import Layout from "../layout/Layout";

const Cart: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="py-20 text-center">
          <div className="w-16 h-16 mx-auto mb-6 bg-secondary/50 rounded-full flex items-center justify-center">
            <ShoppingBag className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-medium mb-3">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link to="/products" className="btn-primary">
            Browse Products
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-custom">
        <div className="flex justify-between py-20 items-center border-b border-border pb-4 mb-6">
          <h2 className="text-xl font-medium">Shopping Cart ({cart.length})</h2>
          <button
            onClick={clearCart}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Clear Cart
          </button>
        </div>

        <div className="space-y-0">
          <AnimatePresence>
            {cart.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </AnimatePresence>
        </div>

        <motion.div layout className="mt-8 bg-secondary/30 rounded-lg p-6">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="border-t border-border my-4"></div>
            <div className="flex justify-between font-medium">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-6">
            <Link
              to="/checkout"
              className="w-full btn-primary py-3 text-center block"
            >
              Proceed to Checkout
            </Link>
            <Link
              to="/products"
              className="w-full mt-3 text-sm text-center block text-muted-foreground hover:text-primary transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Cart;
