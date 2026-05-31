import React from 'react';
import './AnimatedBackground.css';

const AnimatedBackground = ({ variant = 'sharp' }) => {
  return (
    <div className={`animated-bg-container ${variant}`}>
      {/* 100% width and height allows the pattern to repeat infinitely */}
      <svg className="vlsi-svg" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Micro Grid for the silicon base */}
          <pattern id="micro-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.1" />
            <circle cx="20" cy="20" r="1" fill="currentColor" opacity="0.2" />
          </pattern>

          {/* Glow Filter for the electrical pulses */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Reusable Memory Bank Component */}
          <g id="memory-bank">
            <rect x="0" y="0" width="60" height="100" fill="var(--bg-dark-solid)" stroke="currentColor" strokeWidth="1" opacity="0.8" />
            {/* Dense memory array lines */}
            <path d="M 5 5 L 55 5 M 5 15 L 55 15 M 5 25 L 55 25 M 5 35 L 55 35 M 5 45 L 55 45 M 5 55 L 55 55 M 5 65 L 55 65 M 5 75 L 55 75 M 5 85 L 55 85 M 5 95 L 55 95" stroke="currentColor" strokeWidth="2" opacity="0.2" strokeDasharray="2 2" />
            {/* Side connectors */}
            <path d="M -5 10 L 0 10 M -5 20 L 0 20 M -5 30 L 0 30 M -5 40 L 0 40 M -5 50 L 0 50 M -5 60 L 0 60 M -5 70 L 0 70 M -5 80 L 0 80 M -5 90 L 0 90" stroke="currentColor" strokeWidth="1.5" />
            <path d="M 60 10 L 65 10 M 60 20 L 65 20 M 60 30 L 65 30 M 60 40 L 65 40 M 60 50 L 65 50 M 60 60 L 65 60 M 60 70 L 65 70 M 60 80 L 65 80 M 60 90 L 65 90" stroke="currentColor" strokeWidth="1.5" />
          </g>

          {/* Reusable Processor Core Component */}
          <g id="processor-core">
            <rect x="-40" y="-40" width="80" height="80" fill="var(--bg-dark-solid)" stroke="currentColor" strokeWidth="1.5" />
            <rect x="-35" y="-35" width="70" height="70" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
            <rect x="-25" y="-25" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="1" />
            {/* Core logic etching */}
            <path d="M -15 -15 L 15 15 M -15 15 L 15 -15 M 0 -25 L 0 25 M -25 0 L 25 0" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
            {/* Internal nodes */}
            <circle cx="-15" cy="-15" r="2" fill="currentColor" />
            <circle cx="15" cy="-15" r="2" fill="currentColor" />
            <circle cx="-15" cy="15" r="2" fill="currentColor" />
            <circle cx="15" cy="15" r="2" fill="currentColor" />
            <circle cx="0" cy="0" r="4" fill="currentColor" opacity="0.8" />
          </g>

          {/* Reusable Via (connection between layers) */}
          <g id="via">
            <circle cx="0" cy="0" r="3" fill="var(--bg-dark-solid)" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="1" fill="currentColor" />
          </g>

          {/* The main repeating VLSI Pattern (400x400) */}
          <pattern id="vlsi-pattern" x="0" y="0" width="400" height="400" patternUnits="userSpaceOnUse">
            {/* Micro grid base */}
            <rect width="400" height="400" fill="url(#micro-grid)" />

            {/* Background Data Buses (Thick, faint traces) */}
            <path d="M 200 0 L 200 400 M 0 200 L 400 200 M 80 0 L 80 400 M 320 0 L 320 400" stroke="currentColor" strokeWidth="20" opacity="0.03" />

            {/* Intricate Static Routing (Orthogonal with 45-degree bends) */}
            <path d="
              M 0 40 L 40 40 L 60 60 L 60 160
              M 0 50 L 30 50 L 50 70 L 50 160
              M 0 60 L 20 60 L 40 80 L 40 160
              M 100 120 L 130 120 L 160 150 L 160 160
              M 100 130 L 120 130 L 150 160 L 150 160
              M 240 160 L 240 140 L 270 110 L 340 110
              M 240 150 L 260 150 L 290 120 L 340 120
              M 240 260 L 240 300 L 270 330 L 340 330
              M 240 250 L 260 250 L 290 280 L 340 280
              M 160 240 L 160 280 L 130 310 L 0 310
              M 150 240 L 150 270 L 120 300 L 0 300
              M 200 0 L 200 160 M 210 0 L 210 160 M 190 0 L 190 160
              M 200 240 L 200 400 M 210 240 L 210 400 M 190 240 L 190 400
              M 0 190 L 160 190 M 0 200 L 160 200 M 0 210 L 160 210
              M 240 190 L 400 190 M 240 200 L 400 200 M 240 210 L 400 210
              M 340 40 L 360 20 L 400 20
              M 340 50 L 370 20 M 340 60 L 380 20
              M 60 340 L 40 360 L 0 360
              M 60 350 L 30 380 M 60 360 L 20 400
            " fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />

            {/* Hardware Components */}
            <use href="#memory-bank" x="40" y="40" />
            <use href="#memory-bank" x="40" y="260" />
            <use href="#memory-bank" x="300" y="40" />
            <use href="#memory-bank" x="300" y="260" />
            
            {/* Central CPU */}
            <use href="#processor-core" x="200" y="200" />

            {/* Vias scattered at endpoints and intersections */}
            <use href="#via" x="60" y="60" />
            <use href="#via" x="50" y="70" />
            <use href="#via" x="40" y="80" />
            <use href="#via" x="130" y="120" />
            <use href="#via" x="120" y="130" />
            <use href="#via" x="270" y="110" />
            <use href="#via" x="290" y="120" />
            <use href="#via" x="270" y="330" />
            <use href="#via" x="290" y="280" />
            <use href="#via" x="130" y="310" />
            <use href="#via" x="120" y="300" />
            <use href="#via" x="360" y="20" />
            <use href="#via" x="40" y="360" />

            {/* 
              Animated Electrical Pulses!
              These paths lie exactly on top of static paths but are animated with strokeDashoffset.
            */}
            <path d="M 0 40 L 40 40 L 60 60 L 60 160" fill="none" stroke="currentColor" strokeWidth="2" className="pulse-trace trace-1" filter="url(#glow)" />
            <path d="M 240 160 L 240 140 L 270 110 L 340 110" fill="none" stroke="currentColor" strokeWidth="2" className="pulse-trace trace-2" filter="url(#glow)" />
            <path d="M 200 400 L 200 240" fill="none" stroke="currentColor" strokeWidth="2" className="pulse-trace trace-3" filter="url(#glow)" />
            <path d="M 160 280 L 130 310 L 0 310" fill="none" stroke="currentColor" strokeWidth="2" className="pulse-trace trace-4 reverse" filter="url(#glow)" />
            <path d="M 400 200 L 240 200" fill="none" stroke="currentColor" strokeWidth="2" className="pulse-trace trace-5 reverse" filter="url(#glow)" />
          </pattern>
        </defs>

        {/* Fill the entire screen with the repeating VLSI pattern */}
        <rect x="0" y="0" width="100%" height="100%" fill="url(#vlsi-pattern)" />
      </svg>
      {/* Overlay gradient to fade out edges slightly */}
      <div className="vignette-overlay"></div>
    </div>
  );
};

export default AnimatedBackground;
