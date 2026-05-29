import { motion } from 'framer-motion';
import styles from './NekoSushiMascot.module.css';

/* ================================================================
   Variant 0: 橘猫 + 三文鱼 (Orange Tabby + Salmon)
   ================================================================ */
function OrangeTabbySalmon({ s }: { s: number }) {
  return (
    <svg viewBox="0 0 200 200" width={200 * s} height={200 * s} fill="none">
      {/* Plate */}
      <ellipse cx="100" cy="165" rx="70" ry="12" fill="#E8DCC8" stroke="#D4C8B0" strokeWidth="0.8" />
      <ellipse cx="100" cy="163" rx="58" ry="9" fill="#E8D5B7" opacity="0.5" />
      {/* Rice body */}
      <ellipse cx="100" cy="105" rx="48" ry="38" fill="#FFFBF5" />
      <ellipse cx="100" cy="102" rx="42" ry="33" fill="#FFFDFA" />
      {/* Rice texture dots */}
      {[[75,88],[92,82],[118,90],[86,100],[115,105],[78,110]].map(([x,y],i) => (
        <ellipse key={i} cx={x} cy={y} rx="1.8" ry="1.2" fill="#E8D5B7" opacity="0.5" />
      ))}
      {/* Nori belt */}
      <rect x="68" y="75" width="64" height="14" rx="2" fill="#1C1613" opacity="0.85" />
      {/* Salmon slice - left */}
      <path d="M35 85c-8-15-2-30 15-25 8 2 15 8 18 15l-8 22c-5-2-12-5-16-7z" fill="#FA8C6E" opacity="0.85" />
      <path d="M38 82c-4-8 0-18 10-15 6 2 10 6 12 10" stroke="#FDE0D5" strokeWidth="1.5" fill="none" opacity="0.5" />
      {/* Salmon slice - right */}
      <path d="M165 90c8-15 2-30-15-25-8 2-15 8-18 15l8 22c5-2 12-5 16-7z" fill="#FA8C6E" opacity="0.85" />
      <path d="M162 87c4-8 0-18-10-15-6 2-10 6-12 10" stroke="#FDE0D5" strokeWidth="1.5" fill="none" opacity="0.5" />
      {/* Cat head */}
      <ellipse cx="100" cy="62" rx="26" ry="22" fill="#F4A460" />
      {/* Ears */}
      <path d="M78 48l-9-16h16z" fill="#E8923F" />
      <path d="M74 42l-5-9h10z" fill="#F5C4C4" opacity="0.5" />
      <path d="M122 48l9-16h-16z" fill="#E8923F" />
      <path d="M126 42l5-9h-10z" fill="#F5C4C4" opacity="0.5" />
      {/* Tabby M */}
      <path d="M88 48l3-4 3 4 3-4 3 4" stroke="#C8742C" strokeWidth="0.8" fill="none" opacity="0.6" />
      {/* Eyes */}
      <ellipse cx="90" cy="58" rx="4.5" ry="5" fill="#FFF" />
      <ellipse cx="110" cy="58" rx="4.5" ry="5" fill="#FFF" />
      <circle cx="91" cy="59" r="2.5" fill="#2C5F2C" />
      <circle cx="111" cy="59" r="2.5" fill="#2C5F2C" />
      <circle cx="92" cy="57" r="1" fill="#FFF" opacity="0.8" />
      <circle cx="112" cy="57" r="1" fill="#FFF" opacity="0.8" />
      {/* Nose + mouth */}
      <ellipse cx="100" cy="67" rx="2.5" ry="1.8" fill="#E8A0A0" />
      <path d="M96 70c1 1.5 3.5 1.5 5 0" stroke="#C8742C" strokeWidth="0.6" fill="none" opacity="0.5" />
      <path d="M104 70c-1 1.5-3.5 1.5-5 0" stroke="#C8742C" strokeWidth="0.6" fill="none" opacity="0.5" />
      {/* Blush */}
      <ellipse cx="80" cy="65" rx="4" ry="2.5" fill="#F5C4C4" opacity="0.35" />
      <ellipse cx="120" cy="65" rx="4" ry="2.5" fill="#F5C4C4" opacity="0.35" />
      {/* Paws on rice */}
      <ellipse cx="82" cy="85" rx="8" ry="5" fill="#F4A460" stroke="#C8742C" strokeWidth="0.5" />
      <ellipse cx="118" cy="85" rx="8" ry="5" fill="#F4A460" stroke="#C8742C" strokeWidth="0.5" />
      {/* Cherry blossom decoration */}
      <g transform="translate(30,30) scale(0.6)" opacity="0.5">
        {[0,72,144,216,288].map(a => (
          <ellipse key={a} cx={Math.cos(a*Math.PI/180)*8} cy={Math.sin(a*Math.PI/180)*8} rx="4" ry="3" fill="#F5C4C4" transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="2" fill="#E8A0A0" />
      </g>
      {/* Small wave pattern */}
      <path d="M20 140c5-3 10 0 15-3s10 0 15-3" stroke="#A8C8D8" strokeWidth="0.8" fill="none" opacity="0.4" />
    </svg>
  );
}

/* ================================================================
   Variant 1: 黑白猫 + 鳗鱼 (Tuxedo Cat + Unagi)
   ================================================================ */
function TuxedoCatUnagi({ s }: { s: number }) {
  return (
    <svg viewBox="0 0 200 200" width={200 * s} height={200 * s} fill="none">
      <ellipse cx="100" cy="165" rx="70" ry="12" fill="#E8DCC8" stroke="#D4C8B0" strokeWidth="0.8" />
      <ellipse cx="100" cy="163" rx="58" ry="9" fill="#E8D5B7" opacity="0.5" />
      {/* Rice */}
      <ellipse cx="100" cy="105" rx="48" ry="38" fill="#FFFBF5" />
      <ellipse cx="100" cy="102" rx="42" ry="33" fill="#FFFDFA" />
      {[[75,88],[92,82],[118,90],[86,100],[115,105],[78,110]].map(([x,y],i) => (
        <ellipse key={i} cx={x} cy={y} rx="1.8" ry="1.2" fill="#E8D5B7" opacity="0.5" />
      ))}
      <rect x="68" y="75" width="64" height="14" rx="2" fill="#1C1613" opacity="0.85" />
      {/* Unagi slices */}
      <path d="M30 82c-5-12 0-28 12-22 8 4 14 12 16 20l-6 24c-6-3-12-7-16-12z" fill="#4A3020" opacity="0.9" />
      <path d="M32 80c-3-8 0-18 8-14 4 2 8 6 10 12" stroke="#8C6A4A" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M170 87c5-12 0-28-12-22-8 4-14 12-16 20l6 24c6-3 12-7 16-12z" fill="#4A3020" opacity="0.9" />
      <path d="M168 85c3-8 0-18-8-14-4 2-8 6-10 12" stroke="#8C6A4A" strokeWidth="1.5" fill="none" opacity="0.5" />
      {/* Unagi sauce glaze highlight */}
      <ellipse cx="50" cy="78" rx="8" ry="3" fill="#D4A853" opacity="0.3" />
      <ellipse cx="150" cy="78" rx="8" ry="3" fill="#D4A853" opacity="0.3" />
      {/* Cat head - tuxedo */}
      <ellipse cx="100" cy="62" rx="26" ry="22" fill="#1C1613" />
      {/* White face patch */}
      <ellipse cx="100" cy="68" rx="16" ry="14" fill="#FFFBF5" />
      {/* Ears */}
      <path d="M78 48l-9-16h16z" fill="#1C1613" />
      <path d="M122 48l9-16h-16z" fill="#1C1613" />
      <path d="M74 42l-5-9h10z" fill="#F5C4C4" opacity="0.4" />
      <path d="M126 42l5-9h-10z" fill="#F5C4C4" opacity="0.4" />
      {/* Eyes - yellow for tuxedo */}
      <ellipse cx="90" cy="58" rx="4.5" ry="5" fill="#FFF" />
      <ellipse cx="110" cy="58" rx="4.5" ry="5" fill="#FFF" />
      <circle cx="91" cy="59" r="2.5" fill="#D4A853" />
      <circle cx="111" cy="59" r="2.5" fill="#D4A853" />
      <circle cx="92" cy="57" r="1" fill="#FFF" opacity="0.8" />
      <circle cx="112" cy="57" r="1" fill="#FFF" opacity="0.8" />
      {/* Nose */}
      <ellipse cx="100" cy="67" rx="2.5" ry="1.8" fill="#E8A0A0" />
      <path d="M96 70c1 1.5 3.5 1.5 5 0" stroke="#666" strokeWidth="0.6" fill="none" opacity="0.5" />
      <path d="M104 70c-1 1.5-3.5 1.5-5 0" stroke="#666" strokeWidth="0.6" fill="none" opacity="0.5" />
      {/* Paws */}
      <ellipse cx="82" cy="85" rx="8" ry="5" fill="#1C1613" />
      <ellipse cx="118" cy="85" rx="8" ry="5" fill="#1C1613" />
      <ellipse cx="80" cy="84" rx="3.5" ry="2.5" fill="#FFFBF5" opacity="0.3" />
      <ellipse cx="116" cy="84" rx="3.5" ry="2.5" fill="#FFFBF5" opacity="0.3" />
      {/* Japanese lantern */}
      <g transform="translate(30,22)" opacity="0.5">
        <rect x="0" y="0" width="16" height="24" rx="8" fill="#C84B31" />
        <rect x="0" y="0" width="16" height="4" rx="2" fill="#A63C24" />
        <rect x="0" y="20" width="16" height="4" rx="2" fill="#A63C24" />
        <line x1="8" y1="24" x2="8" y2="28" stroke="#666" strokeWidth="0.6" />
      </g>
    </svg>
  );
}

/* ================================================================
   Variant 2: 白猫 + 鱼子酱 (White Cat + Ikura)
   ================================================================ */
function WhiteCatIkura({ s }: { s: number }) {
  return (
    <svg viewBox="0 0 200 200" width={200 * s} height={200 * s} fill="none">
      <ellipse cx="100" cy="165" rx="70" ry="12" fill="#E8DCC8" stroke="#D4C8B0" strokeWidth="0.8" />
      <ellipse cx="100" cy="163" rx="58" ry="9" fill="#E8D5B7" opacity="0.5" />
      {/* Rice */}
      <ellipse cx="100" cy="105" rx="48" ry="38" fill="#FFFBF5" />
      <ellipse cx="100" cy="102" rx="42" ry="33" fill="#FFFDFA" />
      <rect x="68" y="75" width="64" height="14" rx="2" fill="#1C1613" opacity="0.85" />
      {/* Nori wrap edges */}
      <rect x="48" y="68" width="8" height="24" rx="1" fill="#1C1613" opacity="0.8" />
      <rect x="144" y="68" width="8" height="24" rx="1" fill="#1C1613" opacity="0.8" />
      {/* Ikura roe - clusters of orange pearls */}
      {[[55,80],[62,76],[68,82],[58,88],[65,90],[72,85],[76,78],[82,75],
        [120,78],[128,74],[135,80],[125,86],[132,88],[138,82],[143,78],
        [50,90],[42,86],[38,82],[152,88],[158,84],[162,80],
        [80,90],[88,86],[95,91],[108,88],[115,90]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r={3 + Math.random()*0.5} fill="#F4843C" opacity="0.85" />
      ))}
      {[[60,78],[70,80],[75,88],[125,76],[130,84],[140,80],
        [52,86],[46,84],[156,84],[160,80]].map(([x,y],i) => (
        <circle key={'h'+i} cx={x} cy={y} r="2.5" fill="#FFF" opacity="0.3" />
      ))}
      {/* Cat head - white */}
      <ellipse cx="100" cy="62" rx="26" ry="22" fill="#FFFBF5" stroke="#E8DCC8" strokeWidth="0.6" />
      {/* Ears */}
      <path d="M78 48l-9-16h16z" fill="#FFFBF5" stroke="#E8DCC8" strokeWidth="0.5" />
      <path d="M74 42l-5-9h10z" fill="#F5C4C4" opacity="0.5" />
      <path d="M122 48l9-16h-16z" fill="#FFFBF5" stroke="#E8DCC8" strokeWidth="0.5" />
      <path d="M126 42l5-9h-10z" fill="#F5C4C4" opacity="0.5" />
      {/* Eyes - blue for white cat */}
      <ellipse cx="90" cy="58" rx="4.5" ry="5" fill="#FFF" />
      <ellipse cx="110" cy="58" rx="4.5" ry="5" fill="#FFF" />
      <circle cx="91" cy="59" r="2.5" fill="#4A90C4" />
      <circle cx="111" cy="59" r="2.5" fill="#4A90C4" />
      <circle cx="92" cy="57" r="1" fill="#FFF" opacity="0.8" />
      <circle cx="112" cy="57" r="1" fill="#FFF" opacity="0.8" />
      {/* Nose */}
      <ellipse cx="100" cy="67" rx="2.5" ry="1.8" fill="#F5C4C4" />
      <path d="M96 70c1 1.5 3.5 1.5 5 0" stroke="#D4C8B0" strokeWidth="0.6" fill="none" opacity="0.5" />
      <path d="M104 70c-1 1.5-3.5 1.5-5 0" stroke="#D4C8B0" strokeWidth="0.6" fill="none" opacity="0.5" />
      {/* Blush */}
      <ellipse cx="80" cy="65" rx="4" ry="2.5" fill="#F5C4C4" opacity="0.4" />
      <ellipse cx="120" cy="65" rx="4" ry="2.5" fill="#F5C4C4" opacity="0.4" />
      {/* Paws */}
      <ellipse cx="82" cy="85" rx="8" ry="5" fill="#FFFBF5" stroke="#E8DCC8" strokeWidth="0.4" />
      <ellipse cx="118" cy="85" rx="8" ry="5" fill="#FFFBF5" stroke="#E8DCC8" strokeWidth="0.4" />
      {/* Cherry blossom */}
      <g transform="translate(160,35) scale(0.7)" opacity="0.5">
        {[0,72,144,216,288].map(a => (
          <ellipse key={a} cx={Math.cos(a*Math.PI/180)*8} cy={Math.sin(a*Math.PI/180)*8} rx="4" ry="3" fill="#F5C4C4" transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="2" fill="#E8A0A0" />
      </g>
    </svg>
  );
}

/* ================================================================
   Variant 3: 三花猫 + 金枪鱼 (Calico Cat + Tuna Maguro)
   ================================================================ */
function CalicoCatTuna({ s }: { s: number }) {
  return (
    <svg viewBox="0 0 200 200" width={200 * s} height={200 * s} fill="none">
      <ellipse cx="100" cy="165" rx="70" ry="12" fill="#E8DCC8" stroke="#D4C8B0" strokeWidth="0.8" />
      <ellipse cx="100" cy="163" rx="58" ry="9" fill="#E8D5B7" opacity="0.5" />
      {/* Rice */}
      <ellipse cx="100" cy="105" rx="48" ry="38" fill="#FFFBF5" />
      <ellipse cx="100" cy="102" rx="42" ry="33" fill="#FFFDFA" />
      <rect x="68" y="75" width="64" height="14" rx="2" fill="#1C1613" opacity="0.85" />
      {/* Tuna slice - left */}
      <path d="M28 80c-6-14 0-30 14-24 8 3 14 10 17 18l-7 24c-6-3-13-7-17-12z" fill="#C84B31" opacity="0.9" />
      <path d="M30 78c-4-10 0-20 10-16 5 2 9 6 12 12" stroke="#E8734A" strokeWidth="1.2" fill="none" opacity="0.5" />
      {/* Tuna slice - right */}
      <path d="M172 85c6-14 0-30-14-24-8 3-14 10-17 18l7 24c6-3 13-7 17-12z" fill="#C84B31" opacity="0.9" />
      <path d="M170 83c4-10 0-20-10-16-5 2-9 6-12 12" stroke="#E8734A" strokeWidth="1.2" fill="none" opacity="0.5" />
      {/* Fat marbling lines */}
      <line x1="40" y1="78" x2="52" y2="72" stroke="#FDE8E0" strokeWidth="0.4" opacity="0.3" />
      <line x1="44" y1="84" x2="56" y2="78" stroke="#FDE8E0" strokeWidth="0.4" opacity="0.3" />
      <line x1="160" y1="78" x2="148" y2="72" stroke="#FDE8E0" strokeWidth="0.4" opacity="0.3" />
      <line x1="156" y1="84" x2="144" y2="78" stroke="#FDE8E0" strokeWidth="0.4" opacity="0.3" />
      {/* Cat head - calico (white + orange + black patches) */}
      <ellipse cx="100" cy="62" rx="26" ry="22" fill="#FFFBF5" />
      {/* Orange patch */}
      <ellipse cx="84" cy="54" rx="10" ry="9" fill="#F4A460" />
      {/* Black patch */}
      <ellipse cx="116" cy="55" rx="9" ry="8" fill="#1C1613" />
      {/* Ears */}
      <path d="M78 48l-9-16h16z" fill="#F4A460" />
      <path d="M122 48l9-16h-16z" fill="#1C1613" />
      <path d="M74 42l-5-9h10z" fill="#F5C4C4" opacity="0.5" />
      <path d="M126 42l5-9h-10z" fill="#F5C4C4" opacity="0.5" />
      {/* Eyes */}
      <ellipse cx="90" cy="58" rx="4.5" ry="5" fill="#FFF" />
      <ellipse cx="110" cy="58" rx="4.5" ry="5" fill="#FFF" />
      <circle cx="91" cy="59" r="2.5" fill="#2C5F2C" />
      <circle cx="111" cy="59" r="2.5" fill="#2C5F2C" />
      <circle cx="92" cy="57" r="1" fill="#FFF" opacity="0.8" />
      <circle cx="112" cy="57" r="1" fill="#FFF" opacity="0.8" />
      {/* Nose */}
      <ellipse cx="100" cy="67" rx="2.5" ry="1.8" fill="#E8A0A0" />
      <path d="M96 70c1 1.5 3.5 1.5 5 0" stroke="#888" strokeWidth="0.6" fill="none" opacity="0.5" />
      <path d="M104 70c-1 1.5-3.5 1.5-5 0" stroke="#888" strokeWidth="0.6" fill="none" opacity="0.5" />
      {/* Paws */}
      <ellipse cx="82" cy="85" rx="8" ry="5" fill="#FFFBF5" stroke="#D4C8B0" strokeWidth="0.4" />
      <ellipse cx="118" cy="85" rx="8" ry="5" fill="#1C1613" />
      {/* Wave decoration */}
      <path d="M160 140c3-2 6 0 9-2s6 0 9-2" stroke="#2C5F7C" strokeWidth="0.7" fill="none" opacity="0.35" />
      <path d="M165 148c3-2 6 0 9-2" stroke="#2C5F7C" strokeWidth="0.5" fill="none" opacity="0.25" />
    </svg>
  );
}

/* ================================================================
   Variant 4: 灰猫 + 甜虾 (Gray Cat + Sweet Shrimp)
   ================================================================ */
function GrayCatShrimp({ s }: { s: number }) {
  return (
    <svg viewBox="0 0 200 200" width={200 * s} height={200 * s} fill="none">
      <ellipse cx="100" cy="165" rx="70" ry="12" fill="#E8DCC8" stroke="#D4C8B0" strokeWidth="0.8" />
      <ellipse cx="100" cy="163" rx="58" ry="9" fill="#E8D5B7" opacity="0.5" />
      {/* Rice */}
      <ellipse cx="100" cy="105" rx="48" ry="38" fill="#FFFBF5" />
      <ellipse cx="100" cy="102" rx="42" ry="33" fill="#FFFDFA" />
      <rect x="68" y="75" width="64" height="14" rx="2" fill="#1C1613" opacity="0.85" />
      {/* Shrimp - left (pink with segments) */}
      <ellipse cx="48" cy="85" rx="16" ry="8" fill="#F5A0A0" opacity="0.85" />
      <path d="M36 85c0 3 6 6 12 6" stroke="#F5C4C4" strokeWidth="1.5" fill="none" opacity="0.5" />
      <line x1="36" y1="82" x2="40" y2="92" stroke="#FFF" strokeWidth="0.3" opacity="0.3" />
      <line x1="42" y1="80" x2="46" y2="92" stroke="#FFF" strokeWidth="0.3" opacity="0.3" />
      <line x1="48" y1="80" x2="52" y2="92" stroke="#FFF" strokeWidth="0.3" opacity="0.3" />
      {/* Shrimp tail - left */}
      <path d="M30 85l-6 2-9-4 5 6-3 4 8-2z" fill="#F5A0A0" opacity="0.8" />
      {/* Shrimp - right */}
      <ellipse cx="152" cy="85" rx="16" ry="8" fill="#F5A0A0" opacity="0.85" />
      <path d="M164 85c0 3-6 6-12 6" stroke="#F5C4C4" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M170 85l6 2 9-4-5 6 3 4-8-2z" fill="#F5A0A0" opacity="0.8" transform="scale(-1,1) translate(-340,0)" />
      {/* Cat head - gray (British Shorthair style) */}
      <ellipse cx="100" cy="62" rx="26" ry="22" fill="#8899AA" />
      <ellipse cx="100" cy="64" rx="22" ry="18" fill="#99AABB" opacity="0.5" />
      {/* Ears */}
      <path d="M78 48l-9-16h16z" fill="#8899AA" />
      <path d="M122 48l9-16h-16z" fill="#8899AA" />
      <path d="M74 42l-5-9h10z" fill="#F5C4C4" opacity="0.5" />
      <path d="M126 42l5-9h-10z" fill="#F5C4C4" opacity="0.5" />
      {/* Chubby cheeks */}
      <ellipse cx="82" cy="64" rx="6" ry="4" fill="#99AABB" opacity="0.4" />
      <ellipse cx="118" cy="64" rx="6" ry="4" fill="#99AABB" opacity="0.4" />
      {/* Eyes - copper */}
      <ellipse cx="90" cy="58" rx="4.5" ry="5" fill="#FFF" />
      <ellipse cx="110" cy="58" rx="4.5" ry="5" fill="#FFF" />
      <circle cx="91" cy="59" r="2.5" fill="#C8752C" />
      <circle cx="111" cy="59" r="2.5" fill="#C8752C" />
      <circle cx="92" cy="57" r="1" fill="#FFF" opacity="0.8" />
      <circle cx="112" cy="57" r="1" fill="#FFF" opacity="0.8" />
      {/* Nose */}
      <ellipse cx="100" cy="67" rx="2.5" ry="1.8" fill="#8888AA" />
      <path d="M96 70c1 1.5 3.5 1.5 5 0" stroke="#778" strokeWidth="0.6" fill="none" opacity="0.5" />
      <path d="M104 70c-1 1.5-3.5 1.5-5 0" stroke="#778" strokeWidth="0.6" fill="none" opacity="0.5" />
      {/* Blush */}
      <ellipse cx="80" cy="65" rx="4" ry="2.5" fill="#F5C4C4" opacity="0.35" />
      <ellipse cx="120" cy="65" rx="4" ry="2.5" fill="#F5C4C4" opacity="0.35" />
      {/* Paws */}
      <ellipse cx="82" cy="85" rx="8" ry="5" fill="#8899AA" />
      <ellipse cx="118" cy="85" rx="8" ry="5" fill="#8899AA" />
      {/* Bamboo decoration */}
      <g transform="translate(20,125) scale(0.5)" opacity="0.4">
        <rect x="0" y="0" width="3" height="40" rx="1.5" fill="#7A9A3A" />
        <ellipse cx="4" cy="8" rx="5" ry="2" fill="#7A9A3A" transform="rotate(-10,4,8)" />
        <ellipse cx="-1" cy="20" rx="5" ry="2" fill="#7A9A3A" transform="rotate(10,-1,20)" />
        <line x1="0" y1="15" x2="0" y2="25" stroke="#A8C870" strokeWidth="0.5" opacity="0.5" />
      </g>
    </svg>
  );
}

const variants = [
  OrangeTabbySalmon,
  TuxedoCatUnagi,
  WhiteCatIkura,
  CalicoCatTuna,
  GrayCatShrimp,
];

interface MascotProps {
  variant?: number;
  size?: number;
  className?: string;
}

export default function NekoSushiMascot({ variant = 0, size = 160, className = '' }: MascotProps) {
  const idx = ((variant % variants.length) + variants.length) % variants.length;
  const VariantComponent = variants[idx];
  const s = size / 200;

  return (
    <motion.div
      className={`${styles.mascot} ${className}`}
      style={{ width: size, height: size }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <VariantComponent s={s} />
    </motion.div>
  );
}

export { variants as MascotVariants };
