import React from 'react';
import Gallery from './components/Gallery';
import './App.css';

function App() {
  return (
    <>
      {/* Premium Top Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo-section">
            <span className="logo-icon">✨</span>
            <span className="logo-text">AetherLens</span>
          </div>
          <div className="nav-links">
            <a href="#gallery" className="nav-link active">Gallery</a>
            <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="nav-link">React.js Docs</a>
            <span className="badge-tech">V5/React18</span>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main id="gallery" className="main-content">
        <Gallery />
      </main>

      {/* Footer */}
      <footer className="footer-bar">
        <div className="footer-container">
          <p>© 2026 AetherLens. Handcrafted with React & Vanilla CSS.</p>
          <div className="footer-socials">
            <span className="dev-tag">Developer Workspace</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
