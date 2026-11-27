import React from 'react';
import { Navbar } from './Navbar';

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-main">
        <div className="container">{children}</div>
      </main>
      <footer className="app-footer">
        <div className="container footer-inner">
          <span>SportSync — Cricket Tournament Management Through Modular Mathematics</span>
          <span>5 Mathematical Modules</span>
        </div>
      </footer>
    </div>
  );
};
