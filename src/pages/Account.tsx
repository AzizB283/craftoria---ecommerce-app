import React from 'react';
import Layout from '@/components/layout/Layout';
import { useAuth } from '@/context/AuthContext';
import { BadgeCheck } from 'lucide-react';

const Account: React.FC = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="py-24 bg-secondary/20">
        <div className="container-custom">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-sm font-medium text-primary px-3 py-1 bg-primary/10 rounded-full mb-4">
              My Account
            </span>
            <h2 className="text-3xl md:text-4xl font-medium mb-4">
              Welcome, {user?.first_name || 'User'}!
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Here you can view and manage your account details.
            </p>
          </div>

          <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-xl space-y-6">
            <div className="flex items-center space-x-4">
              <div>
                <p className="text-muted-foreground text-sm">First Name</p>
                <p className="text-lg font-medium">{user?.first_name || '-'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div>
                <p className="text-muted-foreground text-sm">Last Name</p>
                <p className="text-lg font-medium">{user?.last_name || '-'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div>
                <p className="text-muted-foreground text-sm">Email</p>
                <p className="text-lg font-medium">{user?.email || '-'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div>
                <p className="text-muted-foreground text-sm">Role</p>
                <p className="text-lg font-medium capitalize">{user?.role || '-'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Account;
