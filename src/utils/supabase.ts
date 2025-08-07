
import { createClient } from '@supabase/supabase-js';
import { toast } from 'sonner';
import { Product } from '../types';

// Configure Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://emnctqtqcyshzpyjhlop.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVtbmN0cXRxY3lzaHpweWpobG9wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDE3Nzc0MjUsImV4cCI6MjA1NzM1MzQyNX0.m9v22wDBsU-CXh-DfhE9SsySbqEioAcA3xvQtPrfMBw';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Authentication helpers
export const signUp = async (email: string, password: string, userData: any) => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData,
      },
    });

    if (error) throw error;

    // Check if email is already registered
    if (data?.user?.identities?.length === 0) {
      toast.error('This email is already registered. Please sign in instead.');
      throw new Error('Email already registered');
    }
    
    toast.success('Account created successfully! Please check your email to confirm your account.');
    return data;
  } catch (error: any) {
    toast.error(error.message || 'Failed to create account');
    throw error;
  }
};

export const signIn = async (email: string, password: string) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  } catch (error: any) {
    toast.error(error.message || 'Failed to sign in');
    throw error;
  }
};

export const signOut = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (error: any) {
    toast.error(error.message || 'Failed to sign out');
    throw error;
  }
};

// Database helpers
export const getProducts = async () => {
  try {
    
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      // console.error('Supabase error:', error);
      throw error;
    }
    
    // console.log('Products fetched:', data);
    return data;
  } catch (error: any) {
    // console.error('Error fetching products:', error);
    throw error;
  }
};

export const getFeaturedProducts = async () => {
  try {
    
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false });

    if (error) {
      // console.error('Supabase error:', error);
      throw error;
    }
    
    // console.log('Featured products fetched:', data);
    return data;
  } catch (error: any) {
    // console.error('Error fetching featured products:', error);
    throw error;
  }
};

export const getProductById = async (id: string) => {
  try {
    
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      // console.error('Supabase error:', error);
      throw error;
    }
    
    return data;
  } catch (error: any) {
    // console.error('Error fetching product:', error);
    throw error;
  }
};

export const createOrder = async (orderData: any) => {
  try {
    
    const { data, error } = await supabase
      .from('orders')
      .insert({
        user_id: orderData.user_id,
        payment_status: orderData.payment_status,
        status: orderData.status,
        shipping_address: orderData.shipping_address.line1,
        total: orderData.total
      })
      .select()
      .single();

    if (error) throw error;

    
    
    // Create order items
    const orderItems = orderData.items.map((item: any) => ({
      order_id: data.id,
      product_id: item.product.id,
      quantity: item.quantity,
      price: item.product.price
    }));
    
    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems);
      
    if (itemsError) throw itemsError;
    
    return data;
  } catch (error: any) {
    toast.error(error.message || 'Failed to create order');
    throw error;
  }
};

export const getOrdersByUser = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  } catch (error: any) {
    // console.error('Error fetching orders:', error);
    throw error;
  }
};
