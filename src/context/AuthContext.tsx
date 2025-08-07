
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import { User } from '../types';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, userData: any) => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // Check auth state on mount and subscribe to changes
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (data.session) {
          await fetchAndSetUser();
        }
      } catch (error) {
        // console.error('Error checking auth session:', error);
      } finally {
        setLoading(false);
      }
    };
  
    const fetchAndSetUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        // console.error('Error fetching user:', error);
        return;
      }
  
      if (data.user) {
        const role = data.user.user_metadata?.role || 'customer';
        setUser({
          id: data.user.id,
          email: data.user.email || '',
          first_name: data.user.user_metadata?.first_name || '',
          last_name: data.user.user_metadata?.last_name || '',
          role: role,
        });
        setIsAdmin(role === 'admin');
      }
    };
  
    checkSession();
  
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        // console.log('Auth state changed:', event, session);
  
        if (session && event === 'SIGNED_IN') {
          // Small delay to ensure Supabase is ready
          setTimeout(fetchAndSetUser, 500);
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setIsAdmin(false);
        }
      }
    );
  
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);
  

  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
  
      if (error) throw error;
  
      // Force-fetch the updated user info after sign-in
      const { data: userData, error: userError } = await supabase.auth.getUser();
  
      if (userError) throw userError;
  
      if (userData?.user) {
        const role = userData.user.user_metadata?.role || 'customer';
        setUser({
          id: userData.user.id,
          email: userData.user.email || '',
          first_name: userData.user.user_metadata?.first_name || '',
          last_name: userData.user.user_metadata?.last_name || '',
          role: role,
        });
        setIsAdmin(role === 'admin');
        toast.success('Signed in successfully');
      }
    } catch (error: any) {
      // console.error('Sign in error:', error);
      toast.error(error.message || 'Failed to sign in');
      throw error;
    } finally {
      setLoading(false);
    }
  };
  

  const signUp = async (email: string, password: string, userData: any) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            ...userData,
            role: 'customer', // Ensure default role
          },
        },
      });
  
      if (error) throw error;
  
      if (data?.user?.identities?.length === 0) {
        toast.error('This email is already registered. Please sign in instead.');
        throw new Error('Email already registered');
      }
  
      toast.success('Account created successfully! Please check your email to confirm your account.');
    } catch (error: any) {
      // console.error('Sign up error:', error);
      toast.error(error.message || 'Failed to create account');
      throw error;
    } finally {
      setLoading(false);
    }
  };
  

  const signOut = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
      setIsAdmin(false);
      toast.success('Signed out successfully');
    } catch (error: any) {
      // console.error('Sign out error:', error);
      toast.error(error.message || 'Failed to sign out');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signUp,
        signOut,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
