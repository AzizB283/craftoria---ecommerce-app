
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/50 border-t border-border mt-32">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link to="/" className="text-xl font-semibold">Craftoria</Link>
            <p className="mt-4 text-muted-foreground text-sm">
              Premium quality products designed with simplicity and function in mind.
            </p>
            <div className="flex space-x-4 mt-6">
              <SocialLink Icon={Instagram} href="https://instagram.com" />
              <SocialLink Icon={Twitter} href="https://twitter.com" />
              <SocialLink Icon={Facebook} href="https://facebook.com" />
              <SocialLink Icon={Mail} href="mailto:contact@craftoria.com" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-medium mb-4">Shop</h3>
            <ul className="space-y-3">
              <FooterLink to="/products">All Products</FooterLink>
              <FooterLink to="/products?category=new">New Arrivals</FooterLink>
              <FooterLink to="/products?category=bestsellers">Bestsellers</FooterLink>
              <FooterLink to="/products?category=sale">Sale</FooterLink>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-medium mb-4">Company</h3>
            <ul className="space-y-3">
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </ul>
          </div>

          {/* Customer Service */}
          {/* <div>
            <h3 className="text-sm font-medium mb-4">Customer Service</h3>
            <ul className="space-y-3">
              <FooterLink to="/faq">FAQ</FooterLink>
              <FooterLink to="/shipping">Shipping & Returns</FooterLink>
              <FooterLink to="/warranty">Warranty</FooterLink>
              <FooterLink to="/care">Product Care</FooterLink>
            </ul>
          </div> */}
        </div>

        {/* Bottom Section */}
        <div className="pt-10 mt-10 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Craftoria. All rights reserved.
            </p>
            {/* <div className="flex space-x-6 mt-4 md:mt-0">
              <FooterLink to="/privacy">Privacy Policy</FooterLink>
              <FooterLink to="/terms">Terms of Service</FooterLink>
              <FooterLink to="/cookies">Cookie Policy</FooterLink>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink: React.FC<{ Icon: React.ElementType; href: string }> = ({ Icon, href }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-muted-foreground hover:text-primary transition-colors"
  >
    <Icon size={18} />
  </a>
);

const FooterLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <li>
    <Link to={to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
      {children}
    </Link>
  </li>
);

export default Footer;
