import { motion } from "framer-motion";

// Peta ikon Lucide ke SVG inline (untuk performa, tanpa perlu import)
const markerIcons = {
  Building2: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  Mosque: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3.09 3.09a4 4 0 01.91 2.63V9h2a2 2 0 012 2v2a2 2 0 01-2 2h-2v6H9v-6H7a2 2 0 01-2-2v-2a2 2 0 012-2h2V7.72a4 4 0 01.91-2.63L12 2z" />
    </svg>
  ),
  Stethoscope: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
  BookOpen: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  Trophy: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9H4.5a2.5 2.5 0 010-5H6m12 0h1.5a2.5 2.5 0 010 5H18M6 9v6a3 3 0 003 3h6a3 3 0 003-3V9M6 9h12" />
    </svg>
  ),
  Heart: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  Store: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  Shield: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  TrendingUp: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Cross: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  ),
  MapPin: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

const Marker = ({ marker, isSelected, isHovered, onClick, onMouseEnter, onMouseLeave }) => {
  const IconSVG = markerIcons[marker.icon] || markerIcons.MapPin;

  // Lighten the color for glow effects
  const hexToRgba = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };

  return (
    <g
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(marker);
      }}
      onMouseEnter={(e) => onMouseEnter?.(marker, e)}
      onMouseLeave={onMouseLeave}
      className="cursor-pointer"
      style={{ cursor: "pointer" }}
    >
      {/* Shadow dengan gradient - lebih natural */}
      <ellipse
        cx={marker.x}
        cy={marker.y + (isSelected || isHovered ? 6 : 4)}
        rx={isSelected || isHovered ? 7 : 4.5}
        ry={isSelected || isHovered ? 3 : 2}
        fill="url(#markerShadow)"
        className="transition-all duration-300"
        opacity={isSelected ? 0.5 : 0.35}
      />

      {/* Pulse ring animation untuk selected - lebih halus */}
      {isSelected && (
        <motion.circle
          cx={marker.x}
          cy={marker.y}
          r={12}
          fill="none"
          stroke={hexToRgba(marker.color, 0.4)}
          strokeWidth={2.5}
          initial={{ r: 12, opacity: 0.6 }}
          animate={{ r: 22, opacity: 0 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        />
      )}

      {/* Pin marker dengan bounce lebih natural */}
      <motion.g
        animate={{
          y: isSelected || isHovered ? -6 : 0,
          scale: isSelected ? 1.3 : isHovered ? 1.18 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 12, mass: 0.5 }}
      >
        {/* Outer glow ring - lebih halus dengan blur */}
        {isSelected && (
          <motion.circle
            cx={marker.x}
            cy={marker.y}
            r={12}
            fill={hexToRgba(marker.color, 0.12)}
            className="animate-scale-pulse"
          />
        )}

        {/* Inner glow untuk hover */}
        {(isHovered && !isSelected) && (
          <motion.circle
            cx={marker.x}
            cy={marker.y}
            r={9}
            fill={hexToRgba(marker.color, 0.08)}
            initial={{ r: 7, opacity: 0 }}
            animate={{ r: 10, opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Badge lingkaran dengan gradient lebih vibrant */}
        <circle
          cx={marker.x}
          cy={marker.y}
          r={isSelected || isHovered ? 10 : 7.5}
          fill={hexToRgba(marker.color, isSelected ? 0.15 : 0)}
          stroke={marker.color}
          strokeWidth={isSelected ? 3 : 2.5}
          className="transition-all duration-300"
          opacity={isSelected ? 1 : 0.9}
        />
        <circle
          cx={marker.x}
          cy={marker.y}
          r={isSelected || isHovered ? 9 : 7}
          fill="white"
          stroke="none"
          className="transition-all duration-300"
          style={{
            filter: isSelected ? `drop-shadow(0 2px 4px ${hexToRgba(marker.color, 0.3)})` : 'drop-shadow(0 1px 2px rgba(0,0,0,0.15))'
          }}
        />

        {/* Icon dengan warna lebih vibrant */}
        <foreignObject
          x={marker.x - (isSelected || isHovered ? 5.5 : 4.5)}
          y={marker.y - (isSelected || isHovered ? 5.5 : 4.5)}
          width={isSelected || isHovered ? 11 : 9}
          height={isSelected || isHovered ? 11 : 9}
          className="pointer-events-none"
        >
          <div
            className={`flex items-center justify-center w-full h-full ${
              isSelected || isHovered ? "scale-110" : ""
            } transition-transform duration-300`}
            style={{ 
              color: marker.color,
              filter: isSelected ? `drop-shadow(0 1px 2px ${hexToRgba(marker.color, 0.3)})` : 'none'
            }}
          >
            {IconSVG}
          </div>
        </foreignObject>
      </motion.g>

      {/* Label dengan glassmorphism effect */}
      {(isSelected || isHovered) && (
        <motion.g
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {/* Glassmorphism background label */}
          <rect
            x={marker.x - 42}
            y={marker.y - 25}
            width={84}
            height={16}
            rx={6}
            fill="rgba(255,255,255,0.85)"
            className="backdrop-blur-sm"
            style={{
              filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1)) drop-shadow(0 2px 4px rgba(0,0,0,0.06))',
              border: `0.5px solid ${hexToRgba(marker.color, 0.2)}`
            }}
          />
          {/* Text label */}
          <text
            x={marker.x}
            y={marker.y - 14}
            textAnchor="middle"
            fill={marker.color}
            fontSize="8"
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
          >
            {marker.name.length > 20 ? marker.name.substring(0, 18) + "..." : marker.name}
          </text>
          {/* Kategori text */}
          <text
            x={marker.x}
            y={marker.y - 10.5}
            textAnchor="middle"
            fill="#9ca3af"
            fontSize="5.5"
            fontWeight="500"
            fontFamily="Inter, system-ui, sans-serif"
          >
            {marker.category}
          </text>
          {/* Arrow pointer dengan glass effect */}
          <polygon
            points={`${marker.x - 4},${marker.y - 9} ${marker.x},${marker.y - 6} ${marker.x + 4},${marker.y - 9}`}
            fill="rgba(255,255,255,0.85)"
          />
        </motion.g>
      )}

      {/* SVG Defs untuk shadow gradient */}
      <defs>
        <radialGradient id="markerShadow">
          <stop offset="0%" stopColor="rgba(0,0,0,0.25)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>
    </g>
  );
};

export default Marker;
