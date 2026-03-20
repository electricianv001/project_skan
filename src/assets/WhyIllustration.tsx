import React from 'react';

const WhyIllustration: React.FC = () => (
  <svg viewBox="0 0 500 300" fill="none" xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true" style={{ maxWidth: '100%', height: 'auto' }}>

    {/* Blue blobs */}
    <ellipse cx="120" cy="200" rx="130" ry="90" fill="#4A6CF7" opacity="0.8"/>
    <ellipse cx="380" cy="220" rx="90" ry="65" fill="#5B7FFF" opacity="0.6"/>
    <ellipse cx="90" cy="230" rx="70" ry="50" fill="#6B8FFF" opacity="0.5"/>

    {/* Person sitting - legs/feet */}
    <path d="M215 260 Q210 280 200 295" stroke="#1B1B1B" strokeWidth="11" strokeLinecap="round" fill="none"/>
    <path d="M245 260 Q248 280 258 295" stroke="#1B1B1B" strokeWidth="11" strokeLinecap="round" fill="none"/>
    <ellipse cx="196" cy="297" rx="15" ry="6" fill="#1B1B1B"/>
    <ellipse cx="260" cy="297" rx="15" ry="6" fill="#1B1B1B"/>

    {/* Sitting on blob naturally */}
    {/* Body */}
    <path d="M195 190 Q192 235 200 265 Q218 272 248 265 Q256 235 252 190 Q236 182 228 180 Q216 182 195 190Z" fill="#1B1B1B"/>
    {/* Neck */}
    <rect x="219" y="178" width="18" height="18" rx="3" fill="#FFD0A8"/>
    {/* Head */}
    <circle cx="228" cy="155" r="28" fill="#FFD0A8"/>
    {/* Hair */}
    <path d="M202 150 Q202 124 228 122 Q254 124 254 150 Q250 136 228 134 Q206 136 202 150Z" fill="#3D2B1F"/>
    {/* Eyes */}
    <circle cx="219" cy="156" r="3" fill="#3D2B1F"/>
    <circle cx="237" cy="156" r="3" fill="#3D2B1F"/>
    {/* Smile */}
    <path d="M221 167 Q228 173 235 167" stroke="#3D2B1F" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

    {/* Right arm raised holding checkmark badge */}
    <path d="M248 210 Q270 185 275 165" stroke="#FFD0A8" strokeWidth="11" strokeLinecap="round" fill="none"/>
    {/* Checkmark badge */}
    <circle cx="285" cy="152" r="28" fill="#fff" stroke="#e5e5e5" strokeWidth="2"/>
    <circle cx="285" cy="152" r="22" fill="#029491" opacity="0.15"/>
    <path d="M273 152 L281 160 L297 142" stroke="#029491" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>

    {/* Left arm resting */}
    <path d="M200 215 Q175 225 165 240" stroke="#FFD0A8" strokeWidth="11" strokeLinecap="round" fill="none"/>

    {/* Floating elements */}
    <rect x="330" y="120" width="60" height="44" rx="8" fill="#fff" opacity="0.9"/>
    <rect x="340" y="132" width="40" height="5" rx="2.5" fill="#029491" opacity="0.5"/>
    <rect x="340" y="141" width="30" height="4" rx="2" fill="#e5e5e5"/>
    <rect x="340" y="149" width="35" height="4" rx="2" fill="#f0f0f0"/>

    <rect x="20" y="110" width="50" height="38" rx="8" fill="#fff" opacity="0.9"/>
    <rect x="30" y="120" width="30" height="4" rx="2" fill="#F0B55C" opacity="0.7"/>
    <rect x="30" y="128" width="22" height="3" rx="1.5" fill="#e5e5e5"/>
    <rect x="30" y="135" width="26" height="3" rx="1.5" fill="#f0f0f0"/>
  </svg>
);

export default WhyIllustration;
