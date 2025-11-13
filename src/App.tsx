import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ActivityPage from './components/ActivityPage';
import ChillZone from './components/ChillZone';
import CardsSection from './components/CardsSection';
import FinalLetter from './components/FinalLetter';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const pages = [
    <LandingPage onEnter={() => goToPage(1)} />,
    <ActivityPage onNext={() => goToPage(2)} />,
    <ChillZone onNext={() => goToPage(3)} />,
    <CardsSection onNext={() => goToPage(4)} />,
    <FinalLetter onRestart={() => goToPage(0)} />
  ];

  const goToPage = (pageIndex: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(pageIndex);
      setIsTransitioning(false);
    }, 500);
  };

  return (
    <div className="app">
      {/* Single solid pastel background */}
      <div className="solid-bg" />

      {/* Animated decorative icons (background only) */}
      <div className="bg-icons" aria-hidden>
        {/* star */}
        <svg className="icon icon-star icon-1" viewBox="0 0 24 24" fill="#FFF7A1" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l2.39 4.84L19 8.1l-3.5 3.41.82 5.04L12 15.77 7.68 16.55l.82-5.04L5 8.1l4.61-1.26L12 2z" />
        </svg>

        {/* cloud */}
        <svg className="icon icon-cloud icon-2" viewBox="0 0 24 24" fill="#B0E0E6" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 17.58A4.42 4.42 0 0115.58 22H7.42A4.42 4.42 0 013 17.58 4.5 4.5 0 017.5 13H8a5 5 0 019.9-1.2A3.5 3.5 0 0120 17.58z" />
        </svg>

        {/* sparkle */}
        <svg className="icon icon-sparkle icon-3" viewBox="0 0 24 24" fill="#FFD1DC" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l1.5 3.5L17 7l-3.5 1L12 12l-1.5-4L7 7l3.5-1L12 2z" />
        </svg>

        {/* small star */}
        <svg className="icon icon-star icon-4" viewBox="0 0 24 24" fill="#CDB4DB" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l2.39 4.84L19 8.1l-3.5 3.41.82 5.04L12 15.77 7.68 16.55l.82-5.04L5 8.1l4.61-1.26L12 2z" />
        </svg>
      </div>

      <div className={`page-container ${isTransitioning ? 'transitioning' : ''}`}>
        {pages[currentPage]}
      </div>

      <style>{`
        .app {
          position: relative;
          width: 100%;
          min-height: 100vh;
          overflow: hidden;
          font-family: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        }

        /* single pastel color background that matches the site's vibe */
        .solid-bg {
          position: fixed;
          inset: 0;
          background-color: #FFF4F8; /* soft pastel pink-cream */
          z-index: 0;
        }

        /* background icons container (behind pages) */
        .bg-icons {
          position: fixed;
          inset: 0;
          pointer-events: none; /* never interactable */
          z-index: 1;
          overflow: hidden;
        }

        /* base icon style */
        .icon {
          position: absolute;
          opacity: 0.95;
          filter: drop-shadow(0 6px 15px rgba(16,10,15,0.06));
          transform-origin: center;
        }

        /* individual icon placements + animations */
        .icon-1 { width: 90px; height: 90px; left: 6%; top: 8%; animation: floatSlow 8s ease-in-out infinite; }
        .icon-2 { width: 120px; height: 120px; right: 8%; top: 14%; animation: floatReverse 10s ease-in-out infinite; }
        .icon-3 { width: 70px; height: 70px; left: 20%; bottom: 12%; animation: pulseTiny 6s ease-in-out infinite; transform-origin: center; }
        .icon-4 { width: 48px; height: 48px; right: 18%; bottom: 22%; animation: floatSlow 9s ease-in-out infinite; }

        /* gentle animations */
        @keyframes floatSlow {
          0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0.95; }
          50% { transform: translateY(-12px) rotate(6deg) scale(1.03); opacity: 0.98; }
          100% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0.95; }
        }
        @keyframes floatReverse {
          0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0.95; }
          50% { transform: translateY(10px) rotate(-6deg) scale(1.02); opacity: 0.98; }
          100% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0.95; }
        }
        @keyframes pulseTiny {
          0% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.12); opacity: 1; }
          100% { transform: scale(1); opacity: 0.9; }
        }

        /* Ensure the pages render above background icons */
        .page-container {
          position: relative;
          z-index: 5;
          transition: opacity 0.45s ease, transform 0.45s ease;
        }
        .page-container.transitioning {
          opacity: 0;
          transform: translateY(8px);
        }

        /* small responsive tweaks so icons don't crowd on tiny screens */
        @media (max-width: 640px) {
          .icon-1 { left: 4%; top: 4%; width: 64px; height: 64px; }
          .icon-2 { right: 6%; top: 10%; width: 88px; height: 88px; }
          .icon-3 { left: 12%; bottom: 8%; width: 56px; height: 56px; }
          .icon-4 { right: 12%; bottom: 18%; width: 40px; height: 40px; }
        }
      `}</style>
    </div>
  );
}

export default App;
