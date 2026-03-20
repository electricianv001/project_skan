import React from 'react';

const HeroIllustration: React.FC = () => (
  <svg viewBox="0 0 480 420" fill="none" xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true" style={{ maxWidth: '100%', height: 'auto' }}>

    {/* Purple/blue screen backdrop */}
    <rect x="180" y="30" width="260" height="280" rx="16" fill="#7B6CF6" opacity="0.85"/>
    <rect x="180" y="30" width="260" height="280" rx="16" fill="url(#screenGrad)" opacity="0.3"/>

    {/* Screen content - inner card */}
    <rect x="200" y="55" width="220" height="130" rx="10" fill="rgba(255,255,255,0.15)"/>
    {/* Person on screen */}
    <circle cx="230" cy="90" r="16" fill="#FFD0A8"/>
    <path d="M214 110 Q214 100 230 100 Q246 100 246 110 L250 140 L210 140Z" fill="#5B5FCF"/>
    <rect x="200" y="60" width="220" height="10" rx="5" fill="rgba(255,255,255,0.1)"/>
    {/* Dots on screen top */}
    <circle cx="210" cy="65" r="3" fill="#FF6B6B"/>
    <circle cx="220" cy="65" r="3" fill="#FFD93D"/>
    <circle cx="230" cy="65" r="3" fill="#6BCB77"/>

    {/* Small floating card top-right of screen */}
    <rect x="360" y="50" width="90" height="60" rx="8" fill="#fff" filter="url(#cardShadow)"/>
    <circle cx="375" cy="72" r="8" fill="#029491" opacity="0.3"/>
    <rect x="388" y="66" width="50" height="6" rx="3" fill="#e5e5e5"/>
    <rect x="388" y="76" width="38" height="4" rx="2" fill="#f0f0f0"/>
    <rect x="368" y="89" width="72" height="4" rx="2" fill="#f5f5f5"/>

    {/* Small floating card right-mid */}
    <rect x="400" y="160" width="70" height="50" rx="8" fill="#fff" filter="url(#cardShadow)"/>
    <rect x="410" y="173" width="50" height="5" rx="2.5" fill="#029491" opacity="0.5"/>
    <rect x="410" y="182" width="40" height="4" rx="2" fill="#e5e5e5"/>
    <rect x="410" y="191" width="45" height="4" rx="2" fill="#f0f0f0"/>

    {/* Main character - sitting on a yellow chair/blob */}
    {/* Yellow blob seat */}
    <ellipse cx="130" cy="330" rx="100" ry="45" fill="#F0B55C" opacity="0.9"/>
    {/* Legs */}
    <path d="M110 310 Q105 340 95 360" stroke="#1B1B1B" strokeWidth="12" strokeLinecap="round" fill="none"/>
    <path d="M150 310 Q155 340 165 360" stroke="#1B1B1B" strokeWidth="12" strokeLinecap="round" fill="none"/>
    {/* Shoes */}
    <ellipse cx="90" cy="362" rx="16" ry="7" fill="#1B1B1B"/>
    <ellipse cx="168" cy="362" rx="16" ry="7" fill="#1B1B1B"/>
    {/* Body */}
    <path d="M90 230 Q88 290 100 320 Q120 330 155 320 Q168 290 165 230 Q145 220 128 218 Q110 220 90 230Z" fill="#1B1B1B"/>
    {/* Shirt collar / neck */}
    <rect x="118" y="218" width="22" height="20" rx="4" fill="#FFD0A8"/>
    {/* Head */}
    <circle cx="130" cy="195" r="32" fill="#FFD0A8"/>
    {/* Hair */}
    <path d="M100 190 Q100 160 130 158 Q160 160 160 190 Q155 175 130 172 Q105 175 100 190Z" fill="#3D2B1F"/>
    {/* Face details */}
    <circle cx="120" cy="196" r="3" fill="#3D2B1F"/>
    <circle cx="140" cy="196" r="3" fill="#3D2B1F"/>
    <path d="M122 208 Q130 214 138 208" stroke="#3D2B1F" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    {/* Glasses */}
    <rect x="112" y="191" width="14" height="10" rx="5" fill="none" stroke="#3D2B1F" strokeWidth="1.5"/>
    <rect x="130" y="191" width="14" height="10" rx="5" fill="none" stroke="#3D2B1F" strokeWidth="1.5"/>
    <line x1="126" y1="196" x2="130" y2="196" stroke="#3D2B1F" strokeWidth="1.5"/>
    {/* Right arm - pointing at screen */}
    <path d="M160 250 Q200 230 215 240" stroke="#FFD0A8" strokeWidth="12" strokeLinecap="round" fill="none"/>
    {/* Left arm */}
    <path d="M100 250 Q70 270 60 290" stroke="#FFD0A8" strokeWidth="12" strokeLinecap="round" fill="none"/>
    {/* Coffee mug in left hand */}
    <rect x="45" y="285" width="22" height="26" rx="4" fill="#fff" stroke="#e5e5e5" strokeWidth="1.5"/>
    <path d="M67 292 Q78 292 78 302 Q78 312 67 312" fill="none" stroke="#e5e5e5" strokeWidth="2"/>
    <rect x="49" y="289" width="14" height="5" rx="2" fill="#029491" opacity="0.5"/>

    {/* Floating notification */}
    <rect x="230" y="340" width="130" height="36" rx="18" fill="#029491"/>
    <text x="295" y="363" textAnchor="middle" fill="#fff" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">Данные найдены ✓</text>

    {/* Small floating icon top-left */}
    <rect x="30" y="100" width="55" height="55" rx="12" fill="#fff" filter="url(#cardShadow)"/>
    <path d="M52 120 L57 130 L67 117" stroke="#029491" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="52" cy="120" r="13" fill="none" stroke="#029491" strokeWidth="2" opacity="0.3"/>
    <rect x="38" y="137" width="39" height="4" rx="2" fill="#e5e5e5"/>
    <rect x="42" y="144" width="28" height="3" rx="1.5" fill="#f0f0f0"/>

    <defs>
      <linearGradient id="screenGrad" x1="180" y1="30" x2="440" y2="310" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9B8BFF"/>
        <stop offset="1" stopColor="#6477D4"/>
      </linearGradient>
      <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="8" floodOpacity="0.12"/>
      </filter>
    </defs>
  </svg>
);

export default HeroIllustration;
