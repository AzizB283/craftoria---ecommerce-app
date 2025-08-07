
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signOut, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const location = useLocation();

  // Check if scroll position has changed
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-semibold text-xl tracking-tight">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            CRAFTORIA
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        {/* Action Items */}
        <div className="flex items-center">
          {/* User Menu */}
          <div className="relative mr-6">
            {user ? (
              <div className="flex items-center">
                <Link 
                  to={isAdmin ? "/admin/dashboard" : "/account"} 
                  className="flex items-center hover:text-primary/80 transition-colors"
                >
                  <User size={20} className="mr-1" />
                  <span className="hidden sm:inline text-sm font-medium">
                    {isAdmin ? 'Admin' : 'Account'}
                  </span>
                </Link>
                <button 
                  onClick={() => signOut()} 
                  className="ml-4 text-sm font-medium text-muted-foreground hover:text-primary/80 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="flex items-center hover:text-primary/80 transition-colors"
              >
                <User size={20} className="mr-1" />
                <span className="hidden sm:inline text-sm font-medium">Sign In</span>
              </Link>
            )}
          </div>

          {/* Cart */}
          <Link 
            to="/cart" 
            className="relative flex items-center hover:text-primary/80 transition-colors"
          >
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full"
              >
                {itemCount}
              </motion.span>
            )}
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            className="ml-6 md:hidden"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t"
          >
            <div className="container-custom py-4 flex flex-col space-y-4">
              <MobileNavLink to="/">Home</MobileNavLink>
              <MobileNavLink to="/products">Products</MobileNavLink>
              <MobileNavLink to="/about">About</MobileNavLink>
              <MobileNavLink to="/contact">Contact</MobileNavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// Desktop Navigation Link Component
const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link 
      to={to} 
      className={`relative text-sm font-medium tracking-wide transition-colors ${
        isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary/80'
      }`}
    >
      {children}
      {isActive && (
        <motion.div
          layoutId="navbar-indicator"
          className="absolute left-0 right-0 h-0.5 bg-primary bottom-[-6px]"
        />
      )}
    </Link>
  );
};

// Mobile Navigation Link Component
const MobileNavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link 
      to={to} 
      className={`text-base font-medium py-2 ${
        isActive ? 'text-primary' : 'text-muted-foreground'
      }`}
    >
      {children}
    </Link>
  );
};

export default Navbar;
