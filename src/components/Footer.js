import React from 'react';
export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>© {new Date().getFullYear()} Smart City Management</div>
        <div className="footer-links">
          <a href="#privacy">Privacy</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
