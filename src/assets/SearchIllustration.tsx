import React from 'react';

const SearchIllustration: React.FC = () => (
  <svg viewBox="0 0 220 380" fill="none" xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true" style={{ maxWidth: '100%', height: 'auto' }}>

    {/* Floating document cards */}
    <g transform="rotate(-15, 60, 60)">
      <rect x="20" y="20" width="80" height="100" rx="8" fill="#029491" opacity="0.85"/>
      <rect x="30" y="36" width="50" height="6" rx="3" fill="rgba(255,255,255,0.6)"/>
      <rect x="30" y="48" width="40" height="4" rx="2" fill="rgba(255,255,255,0.4)"/>
      <rect x="30" y="57" width="45" height="4" rx="2" fill="rgba(255,255,255,0.4)"/>
      <rect x="30" y="66" width="35" height="4" rx="2" fill="rgba(255,255,255,0.3)"/>
    </g>

    <g transform="rotate(10, 140, 50)">
      <rect x="120" y="10" width="70" height="88" rx="8" fill="#6477D4" opacity="0.8"/>
      <rect x="130" y="24" width="45" height="5" rx="2.5" fill="rgba(255,255,255,0.6)"/>
      <rect x="130" y="34" width="35" height="4" rx="2" fill="rgba(255,255,255,0.4)"/>
      <rect x="130" y="43" width="40" height="4" rx="2" fill="rgba(255,255,255,0.35)"/>
      <rect x="130" y="52" width="30" height="4" rx="2" fill="rgba(255,255,255,0.3)"/>
    </g>

    {/* Person */}
    {/* Head */}
    <circle cx="110" cy="195" r="28" fill="#FFD0A8"/>
    {/* Hair */}
    <path d="M84 188 Q84 164 110 162 Q136 164 136 188 Q131 172 110 170 Q89 172 84 188Z" fill="#F0B55C"/>
    {/* Eyes */}
    <circle cx="101" cy="196" r="3" fill="#3D2B1F"/>
    <circle cx="119" cy="196" r="3" fill="#3D2B1F"/>
    {/* Smile */}
    <path d="M103 207 Q110 212 117 207" stroke="#3D2B1F" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

    {/* Body */}
    <path d="M82 228 Q80 268 86 288 Q100 294 124 288 Q130 268 128 228 Q116 220 110 219 Q100 220 82 228Z" fill="#F0B55C"/>
    {/* Neck */}
    <rect x="102" y="217" width="16" height="14" rx="3" fill="#FFD0A8"/>

    {/* Left arm - pointing/searching */}
    <path d="M86 245 Q65 250 55 265" stroke="#FFD0A8" strokeWidth="10" strokeLinecap="round" fill="none"/>
    {/* Magnifying glass */}
    <circle cx="46" cy="274" r="16" fill="none" stroke="#fff" strokeWidth="4"/>
    <line x1="57" y1="285" x2="66" y2="294" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>

    {/* Right arm */}
    <path d="M124 245 Q148 242 158 250" stroke="#FFD0A8" strokeWidth="10" strokeLinecap="round" fill="none"/>

    {/* Legs */}
    <path d="M92 288 Q88 315 84 332" stroke="#F0B55C" strokeWidth="12" strokeLinecap="round" fill="none"/>
    <path d="M118 288 Q120 315 124 332" stroke="#F0B55C" strokeWidth="12" strokeLinecap="round" fill="none"/>
    <ellipse cx="80" cy="335" rx="14" ry="6" fill="#1B1B1B"/>
    <ellipse cx="126" cy="335" rx="14" ry="6" fill="#1B1B1B"/>

    {/* Rocket launching top-right */}
    <g transform="translate(150, 110) rotate(-30)">
      <ellipse cx="20" cy="40" rx="12" ry="20" fill="#fff" opacity="0.9"/>
      <polygon points="20,0 8,20 32,20" fill="#029491" opacity="0.9"/>
      <circle cx="20" cy="38" r="6" fill="#353840" opacity="0.7"/>
      <ellipse cx="20" cy="60" rx="14" ry="8" fill="#F0B55C" opacity="0.7"/>
    </g>

    {/* Small stars/sparkles */}
    <text x="168" y="85" fill="#F0B55C" fontSize="14">✦</text>
    <text x="10" y="160" fill="#029491" fontSize="10" opacity="0.7">✦</text>
    <text x="185" y="200" fill="#6477D4" fontSize="12" opacity="0.6">✦</text>
  </svg>
);

export default SearchIllustration;
