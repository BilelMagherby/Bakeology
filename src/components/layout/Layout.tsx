import React from 'react';
import { Navbar } from '../navigation/Navbar';
import { Footer } from '../footer/Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-espresso">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};
