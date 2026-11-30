import React from 'react';

/* Small editing-themed SVG illustrations used beside portrait videos.
   Colors come from the portfolio palette (#a68aff / #73b7ff). */

function TimelineArt() {
  return (
    <svg viewBox="0 0 360 230" className="art-svg" role="img" aria-label="Video editing timeline on a computer">
      <defs>
        <linearGradient id="art-g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a68aff" />
          <stop offset="1" stopColor="#73b7ff" />
        </linearGradient>
      </defs>
      {/* monitor */}
      <rect x="30" y="8" width="300" height="172" rx="12" className="art-body" />
      <rect x="40" y="18" width="280" height="152" rx="7" className="art-screen" />
      {/* preview window */}
      <rect x="52" y="30" width="64" height="86" rx="5" className="art-line" />
      <path d="M77 62 L95 73 L77 84 Z" fill="url(#art-g1)" />
      {/* effects panel */}
      <rect x="128" y="30" width="44" height="40" rx="4" className="art-line" />
      <rect x="178" y="30" width="44" height="40" rx="4" className="art-line" />
      <rect x="128" y="76" width="44" height="40" rx="4" className="art-line" />
      <rect x="178" y="76" width="44" height="40" rx="4" className="art-line" />
      <circle cx="150" cy="50" r="8" fill="none" stroke="#a68aff" strokeWidth="1.5" />
      <path d="M186 62 L200 38 L214 62 Z" fill="none" stroke="#73b7ff" strokeWidth="1.5" />
      <rect x="138" y="86" width="24" height="20" rx="3" fill="none" stroke="#73b7ff" strokeWidth="1.5" />
      <path d="M186 106 Q200 80 214 106" fill="none" stroke="#a68aff" strokeWidth="1.5" />
      {/* inspector sliders */}
      {[34, 50, 66, 82, 98].map((y, i) => (
        <g key={y}>
          <rect x="234" y={y} width="72" height="4" rx="2" className="art-dim" />
          <circle cx={244 + ((i * 17) % 52)} cy={y + 2} r="4" fill="#a68aff" />
        </g>
      ))}
      {/* timeline tracks */}
      <rect x="52" y="124" width="256" height="40" rx="4" className="art-track" />
      <rect x="56" y="127" width="70" height="10" rx="2" fill="#a68aff" opacity=".85" />
      <rect x="130" y="127" width="52" height="10" rx="2" fill="#73b7ff" opacity=".85" />
      <rect x="186" y="127" width="84" height="10" rx="2" fill="#a68aff" opacity=".55" />
      <rect x="64" y="139" width="90" height="10" rx="2" fill="#73b7ff" opacity=".55" />
      <rect x="160" y="139" width="60" height="10" rx="2" fill="#a68aff" opacity=".85" />
      <rect x="56" y="151" width="150" height="9" rx="2" fill="#ffffff22" />
      <rect x="212" y="151" width="70" height="9" rx="2" fill="#ffffff2e" />
      <g className="art-playhead">
        <line x1="0" y1="122" x2="0" y2="166" stroke="#fff" strokeWidth="1.5" />
        <path d="M-5 118 h10 l-5 7 z" fill="#fff" />
      </g>
      {/* stand */}
      <path d="M166 180 h28 l6 30 h-40 z" className="art-body" />
      <rect x="140" y="208" width="80" height="8" rx="4" className="art-body" />
      {/* sparkles */}
      <path d="M338 30 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#a68aff" className="art-twinkle" />
      <path d="M14 118 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="#73b7ff" className="art-twinkle t2" />
    </svg>
  );
}

function PhoneArt() {
  return (
    <svg viewBox="0 0 360 230" className="art-svg" role="img" aria-label="Short-form promo on a phone with growth chart">
      <defs>
        <linearGradient id="art-g2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a68aff" stopOpacity=".55" />
          <stop offset="1" stopColor="#73b7ff" stopOpacity=".15" />
        </linearGradient>
      </defs>
      {/* phone */}
      <g className="art-float">
        <rect x="120" y="8" width="104" height="214" rx="16" className="art-body" />
        <rect x="128" y="22" width="88" height="186" rx="8" fill="url(#art-g2)" />
        <rect x="156" y="13" width="32" height="5" rx="2.5" className="art-dim" />
        <circle cx="172" cy="112" r="17" fill="none" stroke="#fff" strokeWidth="1.5" />
        <path d="M167 103 L181 112 L167 121 Z" fill="#fff" />
        <rect x="136" y="186" width="72" height="3" rx="1.5" fill="#ffffff33" />
        <rect x="136" y="186" width="34" height="3" rx="1.5" fill="#fff" />
        <circle cx="205" cy="148" r="5" fill="none" stroke="#fff" strokeWidth="1.3" />
        <circle cx="205" cy="162" r="5" fill="none" stroke="#fff" strokeWidth="1.3" />
        <rect x="136" y="170" width="46" height="4" rx="2" fill="#fff" opacity=".8" />
        <rect x="136" y="178" width="30" height="3" rx="1.5" fill="#fff" opacity=".45" />
      </g>
      {/* growth chart */}
      <g>
        <rect x="244" y="104" width="100" height="84" rx="10" className="art-screen art-stroke" />
        <rect x="256" y="152" width="10" height="26" rx="2" fill="#a68aff" opacity=".7" />
        <rect x="272" y="138" width="10" height="40" rx="2" fill="#73b7ff" opacity=".8" />
        <rect x="288" y="124" width="10" height="54" rx="2" fill="#a68aff" opacity=".9" />
        <rect x="304" y="112" width="10" height="66" rx="2" fill="#73b7ff" />
        <path d="M254 142 L274 128 L292 116 L324 106" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 3" />
      </g>
      {/* like + play chips */}
      <g className="art-float f2">
        <rect x="24" y="52" width="74" height="34" rx="17" className="art-screen art-stroke" />
        <path d="M46 66 c-3 -5 -10 -1 -6 5 l6 6 6 -6 c4 -6 -3 -10 -6 -5 z" fill="#ec4899" />
        <rect x="62" y="63" width="26" height="4" rx="2" className="art-dim" />
        <rect x="62" y="71" width="16" height="3" rx="1.5" className="art-dim" />
      </g>
      <g className="art-float f3">
        <rect x="30" y="132" width="64" height="32" rx="16" className="art-screen art-stroke" />
        <path d="M50 142 L62 148 L50 154 Z" fill="#a68aff" />
        <rect x="68" y="145" width="18" height="4" rx="2" className="art-dim" />
      </g>
      <path d="M326 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#a68aff" className="art-twinkle" />
    </svg>
  );
}

function KeyframesArt() {
  const curve = 'M44 168 C 96 168, 96 52, 150 52 S 232 150, 284 84 S 318 40, 330 40';
  return (
    <svg viewBox="0 0 360 230" className="art-svg" role="img" aria-label="Motion graphics keyframe curve">
      <rect x="10" y="10" width="340" height="200" rx="12" className="art-screen art-stroke" />
      {/* grid */}
      {[50, 90, 130, 170].map((y) => (
        <line key={y} x1="28" y1={y} x2="336" y2={y} className="art-grid" />
      ))}
      {[80, 140, 200, 260, 320].map((x) => (
        <line key={x} x1={x} y1="30" x2={x} y2="186" className="art-grid" />
      ))}
      <path d="M28 30 V186 H336" fill="none" stroke="#ffffff40" strokeWidth="1.5" />
      {/* curve */}
      <path d={curve} fill="none" stroke="#a68aff" strokeWidth="3" strokeLinecap="round" className="art-draw" />
      {/* bezier handles */}
      <line x1="44" y1="168" x2="96" y2="168" className="art-handle" />
      <line x1="96" y1="52" x2="150" y2="52" className="art-handle" />
      <line x1="232" y1="150" x2="284" y2="84" className="art-handle" />
      <circle cx="96" cy="168" r="3" fill="#73b7ff" />
      <circle cx="96" cy="52" r="3" fill="#73b7ff" />
      <circle cx="232" cy="150" r="3" fill="#73b7ff" />
      {/* keyframe diamonds */}
      {[[44, 168], [150, 52], [284, 84], [330, 40]].map(([x, y]) => (
        <rect key={x} x={x - 6} y={y - 6} width="12" height="12" transform={`rotate(45 ${x} ${y})`} fill="#0b0b12" stroke="#fff" strokeWidth="1.8" />
      ))}
      {/* moving dot */}
      <circle r="6" fill="#73b7ff">
        <animateMotion dur="4s" repeatCount="indefinite" path={curve} />
      </circle>
      {/* layer chips */}
      <rect x="28" y="192" width="46" height="10" rx="3" fill="#a68aff" opacity=".8" />
      <rect x="80" y="192" width="70" height="10" rx="3" fill="#73b7ff" opacity=".7" />
      <rect x="156" y="192" width="38" height="10" rx="3" fill="#ec4899" opacity=".7" />
      <text x="336" y="200" textAnchor="end" className="art-text">EASE IN / OUT</text>
    </svg>
  );
}

function CubeArt() {
  return (
    <svg viewBox="0 0 360 230" className="art-svg" role="img" aria-label="3D cube with orbit">
      <ellipse cx="180" cy="118" rx="140" ry="44" fill="none" stroke="#a68aff" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="4 6" className="art-spin" />
      <g className="art-float">
        <path d="M180 40 L240 72 L180 104 L120 72 Z" fill="#a68aff" opacity=".85" />
        <path d="M120 72 L180 104 L180 176 L120 144 Z" fill="#73b7ff" opacity=".6" />
        <path d="M240 72 L180 104 L180 176 L240 144 Z" fill="#a68aff" opacity=".35" />
        <path d="M180 40 L240 72 L240 144 L180 176 L120 144 L120 72 Z" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
      </g>
      <circle cx="320" cy="118" r="6" fill="#73b7ff" />
      <path d="M40 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#a68aff" className="art-twinkle" />
    </svg>
  );
}

export default function EditorArt({ variant = 'timeline' }) {
  if (variant === 'phone') return <PhoneArt />;
  if (variant === 'keyframes') return <KeyframesArt />;
  if (variant === 'cube') return <CubeArt />;
  return <TimelineArt />;
}