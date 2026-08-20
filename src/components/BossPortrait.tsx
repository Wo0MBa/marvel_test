import React from 'react';

interface BossPortraitProps {
  avatarId: 'loki' | 'ultron' | 'hela' | 'thanos' | 'cull_obsidian';
  themeColor: 'emerald' | 'crimson' | 'purple' | 'amber' | 'cyan';
  isDefeated?: boolean;
  isActive?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const BossPortrait: React.FC<BossPortraitProps> = ({
  avatarId,
  themeColor,
  isDefeated = false,
  isActive = false,
  size = 'md',
}) => {
  const getThemeHex = () => {
    switch (themeColor) {
      case 'crimson':
        return '#f43f5e';
      case 'purple':
        return '#c084fc';
      case 'amber':
        return '#fbbf24';
      case 'emerald':
        return '#34d399';
      case 'cyan':
      default:
        return '#38bdf8';
    }
  };

  const themeHex = getThemeHex();

  const sizeClasses = {
    sm: 'w-14 h-20',
    md: 'w-24 h-36 sm:w-28 sm:h-40',
    lg: 'w-36 h-52 sm:w-44 sm:h-64',
  }[size];

  return (
    <div
      className={`relative ${sizeClasses} rounded-lg overflow-hidden border transition-all duration-300 ${
        isActive
          ? `border-2 scale-105 shadow-2xl`
          : isDefeated
          ? 'border-slate-800 opacity-40 grayscale'
          : 'border-slate-700/60 opacity-85 hover:opacity-100 hover:border-slate-500'
      }`}
      style={{
        borderColor: isActive ? themeHex : undefined,
        boxShadow: isActive ? `0 0 25px ${themeHex}66, inset 0 0 15px ${themeHex}33` : undefined,
      }}
    >
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-black" />

      {/* SVG Character Art Rendering */}
      <svg
        viewBox="0 0 100 140"
        className="absolute inset-0 w-full h-full object-cover select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`glow-${avatarId}`} cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor={themeHex} stopOpacity="0.4" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`grad-${avatarId}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={themeHex} stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* Ambient Backlight */}
        <circle cx="50" cy="50" r="45" fill={`url(#glow-${avatarId})`} />

        {/* Loki */}
        {avatarId === 'loki' && (
          <g>
            {/* Horns */}
            <path
              d="M36,45 C28,25 15,10 10,18 C16,28 28,48 38,55 Z"
              fill="#fbbf24"
              stroke="#d97706"
              strokeWidth="1.5"
            />
            <path
              d="M64,45 C72,25 85,10 90,18 C84,28 72,48 62,55 Z"
              fill="#fbbf24"
              stroke="#d97706"
              strokeWidth="1.5"
            />
            {/* Crown base */}
            <polygon points="34,50 50,42 66,50 60,60 40,60" fill="#f59e0b" stroke="#78350f" strokeWidth="1" />
            {/* Head & Cape */}
            <path d="M25,80 Q10,105 5,140 L95,140 Q90,105 75,80 Z" fill="#064e3b" stroke="#047857" strokeWidth="1.5" />
            <ellipse cx="50" cy="70" rx="16" ry="20" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
            {/* Hair */}
            <path d="M32,55 C30,75 28,95 32,105 C38,85 36,65 38,55 Z" fill="#18181b" />
            <path d="M68,55 C70,75 72,95 68,105 C62,85 64,65 62,55 Z" fill="#18181b" />
            {/* Smirk & Eyes */}
            <ellipse cx="44" cy="68" rx="2" ry="1.5" fill="#10b981" filter="drop-shadow(0 0 2px #10b981)" />
            <ellipse cx="56" cy="68" rx="2" ry="1.5" fill="#10b981" filter="drop-shadow(0 0 2px #10b981)" />
            <path d="M44,78 Q50,83 58,77" stroke="#92400e" strokeWidth="1.5" fill="none" />
            {/* Scepter Glow */}
            <line x1="80" y1="50" x2="88" y2="130" stroke="#fbbf24" strokeWidth="2.5" />
            <circle cx="80" cy="50" r="5" fill="#38bdf8" filter="drop-shadow(0 0 5px #38bdf8)" />
          </g>
        )}

        {/* Ultron */}
        {avatarId === 'ultron' && (
          <g>
            {/* Metallic Head & Jaw */}
            <path d="M22,100 L10,140 L90,140 L78,100 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <polygon points="30,45 50,30 70,45 78,80 50,105 22,80" fill="#334155" stroke="#f43f5e" strokeWidth="1.5" />
            <polygon points="36,52 50,40 64,52 68,76 50,92 32,76" fill="#0f172a" />
            {/* Crimson glowing mouth slit */}
            <path
              d="M36,80 L44,88 L56,88 L64,80 L58,82 L50,90 L42,82 Z"
              fill="#f43f5e"
              filter="drop-shadow(0 0 6px #f43f5e)"
            />
            {/* Crimson evil optics */}
            <polygon points="38,58 46,62 45,67 36,63" fill="#f43f5e" filter="drop-shadow(0 0 4px #f43f5e)" />
            <polygon points="62,58 54,62 55,67 64,63" fill="#f43f5e" filter="drop-shadow(0 0 4px #f43f5e)" />
            {/* Ear horns/vents */}
            <polygon points="22,55 12,40 25,48" fill="#64748b" stroke="#f43f5e" strokeWidth="1" />
            <polygon points="78,55 88,40 75,48" fill="#64748b" stroke="#f43f5e" strokeWidth="1" />
          </g>
        )}

        {/* Hela */}
        {avatarId === 'hela' && (
          <g>
            {/* Antler Crown */}
            <path
              d="M50,45 Q20,10 5,25 Q15,40 40,55"
              fill="none"
              stroke="#052e16"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M50,45 Q80,10 95,25 Q85,40 60,55"
              fill="none"
              stroke="#052e16"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M30,35 Q10,18 2,5"
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M70,35 Q90,18 98,5"
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Dark Mask/Face */}
            <ellipse cx="50" cy="72" rx="14" ry="19" fill="#18181b" stroke="#059669" strokeWidth="1.5" />
            <ellipse cx="44" cy="70" rx="3" ry="1.5" fill="#34d399" filter="drop-shadow(0 0 4px #34d399)" />
            <ellipse cx="56" cy="70" rx="3" ry="1.5" fill="#34d399" filter="drop-shadow(0 0 4px #34d399)" />
            <path d="M46,82 Q50,85 54,82" stroke="#047857" strokeWidth="1.5" fill="none" />
            <path d="M22,95 L5,140 L95,140 L78,95 Z" fill="#022c22" stroke="#047857" strokeWidth="1.5" />
          </g>
        )}

        {/* Cull Obsidian / Black Order */}
        {avatarId === 'cull_obsidian' && (
          <g>
            {/* Heavy rocky beast head */}
            <path d="M15,95 L5,140 L95,140 L85,95 Z" fill="#451a03" stroke="#b45309" strokeWidth="1.5" />
            <polygon points="25,50 50,32 75,50 82,85 50,110 18,85" fill="#78350f" stroke="#d97706" strokeWidth="2" />
            {/* Rocky spikes */}
            <polygon points="20,40 10,25 28,35" fill="#451a03" />
            <polygon points="80,40 90,25 72,35" fill="#451a03" />
            <polygon points="50,28 50,12 55,25" fill="#451a03" />
            {/* Glowing Orange Eyes & Fangs */}
            <circle cx="38" cy="65" r="3.5" fill="#f59e0b" filter="drop-shadow(0 0 5px #f59e0b)" />
            <circle cx="62" cy="65" r="3.5" fill="#f59e0b" filter="drop-shadow(0 0 5px #f59e0b)" />
            <polygon points="40,82 45,95 50,85 55,95 60,82" fill="#fef3c7" stroke="#78350f" strokeWidth="1" />
          </g>
        )}

        {/* Thanos */}
        {avatarId === 'thanos' && (
          <g>
            {/* Golden Armor Shoulders */}
            <path d="M10,95 L0,140 L100,140 L90,95 Z" fill="#581c87" stroke="#fbbf24" strokeWidth="2" />
            <polygon points="12,95 30,85 50,92 70,85 88,95 50,120" fill="#ca8a04" stroke="#fef08a" strokeWidth="1.5" />
            {/* Purple Titan Head */}
            <path
              d="M30,50 Q28,30 50,30 Q72,30 70,50 Q75,75 66,95 Q50,105 34,95 Q25,75 30,50 Z"
              fill="#6b21a8"
              stroke="#a855f7"
              strokeWidth="2"
            />
            {/* Golden Helmet Crest */}
            <polygon points="34,42 50,24 66,42 50,35" fill="#eab308" stroke="#fef08a" strokeWidth="1" />
            {/* Chin Grooves */}
            <line x1="42" y1="84" x2="42" y2="98" stroke="#4c1d95" strokeWidth="2" />
            <line x1="47" y1="86" x2="47" y2="100" stroke="#4c1d95" strokeWidth="2" />
            <line x1="53" y1="86" x2="53" y2="100" stroke="#4c1d95" strokeWidth="2" />
            <line x1="58" y1="84" x2="58" y2="98" stroke="#4c1d95" strokeWidth="2" />
            {/* Piercing Eyes */}
            <ellipse cx="42" cy="58" rx="3" ry="1.5" fill="#38bdf8" filter="drop-shadow(0 0 4px #38bdf8)" />
            <ellipse cx="58" cy="58" rx="3" ry="1.5" fill="#38bdf8" filter="drop-shadow(0 0 4px #38bdf8)" />
          </g>
        )}
      </svg>

      {/* Cybernetic HUD Frame overlay */}
      <div className="absolute inset-0 border border-cyan-500/20 pointer-events-none" />
      <div className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-cyan-400" />
      <div className="absolute top-1 right-1 w-2 h-2 border-t-2 border-r-2 border-cyan-400" />
      <div className="absolute bottom-1 left-1 w-2 h-2 border-b-2 border-l-2 border-cyan-400" />
      <div className="absolute bottom-1 right-1 w-2 h-2 border-b-2 border-r-2 border-cyan-400" />

      {/* Defeated Overlay */}
      {isDefeated && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center p-1">
          <span className="text-red-500 font-hud font-bold text-xs uppercase tracking-wider bg-red-950/80 px-2 py-0.5 border border-red-500/40 rounded">
            НЕЙТРАЛИЗОВАН
          </span>
        </div>
      )}
    </div>
  );
};
