import React from 'react';
import Navbar from '../components/navbar';
import Footer from '../components/footer';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-soft-white text-dark-text">
      <Navbar />
      <main className="flex-1 w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;