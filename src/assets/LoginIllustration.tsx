import React from 'react';

// Two people carrying a big key illustration
const LoginIllustration: React.FC = () => (
  <svg viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true" style={{ maxWidth: '100%', height: 'auto' }}>

    {/* Big Key */}
    <circle cx="200" cy="155" r="62" fill="none" stroke="#029491" strokeWidth="22"/>
    <circle cx="200" cy="155" r="38" fill="none" stroke="#029491" strokeWidth="10"/>
    {/* Key shaft */}
    <rect x="248" y="148" width="170" height="22" rx="11" fill="#029491"/>
    {/* Key teeth */}
    <rect x="370" y="170" width="18" height="28" rx="6" fill="#029491"/>
    <rect x="338" y="170" width="18" height="22" rx="6" fill="#029491"/>
    <rect x="306" y="170" width="18" height="32" rx="6" fill="#029491"/>

    {/* Person 1 (left - shorter, holding key from left) */}
    {/* Head */}
    <circle cx="90" cy="145" r="24" fill="#FFD0A8"/>
    {/* Hair */}
    <path d="M68 140 Q68 118 90 116 Q112 118 112 140 Q108 128 90 126 Q72 128 68 140Z" fill="#1B1B1B"/>
    {/* Eyes */}
    <circle cx="83" cy="147" r="2.5" fill="#3D2B1F"/>
    <circle cx="97" cy="147" r="2.5" fill="#3D2B1F"/>
    {/* Body */}
    <path d="M68 172 Q66 210 72 230 Q85 236 105 230 Q112 210 110 172 Q98 165 90 164 Q80 165 68 172Z" fill="#3D4A9A"/>
    {/* Neck */}
    <rect x="82" y="162" width="16" height="14" rx="3" fill="#FFD0A8"/>
    {/* Arms */}
    <path d="M68 185 Q42 190 35 200" stroke="#FFD0A8" strokeWidth="10" strokeLinecap="round" fill="none"/>
    <path d="M110 185 Q135 185 148 165" stroke="#FFD0A8" strokeWidth="10" strokeLinecap="round" fill="none"/>
    {/* Legs */}
    <path d="M76 230 Q72 255 68 270" stroke="#3D4A9A" strokeWidth="12" strokeLinecap="round" fill="none"/>
    <path d="M102 230 Q104 255 108 270" stroke="#3D4A9A" strokeWidth="12" strokeLinecap="round" fill="none"/>
    <ellipse cx="64" cy="273" rx="14" ry="6" fill="#1B1B1B"/>
    <ellipse cx="110" cy="273" rx="14" ry="6" fill="#1B1B1B"/>

    {/* Person 2 (right - taller, holding key from right) */}
    {/* Head */}
    <circle cx="380" cy="125" r="26" fill="#FFD0A8"/>
    {/* Hair */}
    <path d="M356 120 Q356 96 380 94 Q404 96 404 120 Q400 107 380 105 Q360 107 356 120Z" fill="#8B4513"/>
    {/* Eyes */}
    <circle cx="372" cy="127" r="2.5" fill="#3D2B1F"/>
    <circle cx="388" cy="127" r="2.5" fill="#3D2B1F"/>
    {/* Smile */}
    <path d="M374 136 Q380 140 386 136" stroke="#3D2B1F" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    {/* Body */}
    <path d="M356 155 Q354 200 360 225 Q374 232 398 225 Q406 200 404 155 Q390 147 380 146 Q368 147 356 155Z" fill="#E8894A"/>
    {/* Neck */}
    <rect x="372" y="143" width="16" height="14" rx="3" fill="#FFD0A8"/>
    {/* Arms */}
    <path d="M356 170 Q330 165 318 160" stroke="#FFD0A8" strokeWidth="10" strokeLinecap="round" fill="none"/>
    <path d="M404 170 Q430 180 440 195" stroke="#FFD0A8" strokeWidth="10" strokeLinecap="round" fill="none"/>
    {/* Legs */}
    <path d="M364 225 Q360 252 356 268" stroke="#E8894A" strokeWidth="12" strokeLinecap="round" fill="none"/>
    <path d="M392 225 Q395 252 400 268" stroke="#E8894A" strokeWidth="12" strokeLinecap="round" fill="none"/>
    <ellipse cx="352" cy="271" rx="14" ry="6" fill="#1B1B1B"/>
    <ellipse cx="402" cy="271" rx="14" ry="6" fill="#1B1B1B"/>

    {/* Lock icon above */}
    <rect x="222" y="42" width="36" height="28" rx="6" fill="#029491" opacity="0.7"/>
    <path d="M230 42 Q230 26 240 26 Q250 26 250 42" fill="none" stroke="#029491" strokeWidth="5" strokeLinecap="round" opacity="0.7"/>
    <circle cx="240" cy="56" r="4" fill="#fff" opacity="0.8"/>
  </svg>
);

export default LoginIllustration;
