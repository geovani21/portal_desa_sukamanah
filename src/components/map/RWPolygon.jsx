import { motion } from "framer-motion";

const RWPolygon = ({ polygon, isHovered, isSelected, onMouseEnter, onMouseLeave, onClick }) => {
  const pointsArray = polygon.points
    .split(" ")
    .map((p) => p.split(",").map(Number));

  // Hitung centroid untuk label
  const centroidX = pointsArray.reduce((sum, p) => sum + p[0], 0) / pointsArray.length;
  const centroidY = pointsArray.reduce((sum, p) => sum + p[1], 0) / pointsArray.length;

  return (
    <g
      onMouseEnter={(e) => onMouseEnter?.(polygon, e)}
      onMouseLeave={onMouseLeave}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(polygon);
      }}
      className="cursor-pointer"
    >
      {/* Radial gradient fill overlay */}
      <defs>
        <radialGradient id={`gradient-${polygon.id}`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor={polygon.color} stopOpacity={isHovered || isSelected ? 0.25 : 0.12} />
          <stop offset="100%" stopColor={polygon.color} stopOpacity={isHovered || isSelected ? 0.08 : 0.02} />
        </radialGradient>
      </defs>

      {/* Polygon dengan radial gradient fill */}
      <motion.polygon
        points={polygon.points}
        fill={`url(#gradient-${polygon.id})`}
        stroke={polygon.color}
        strokeWidth={isHovered || isSelected ? 3 : polygon.strokeWidth}
        strokeOpacity={0.8}
        className="transition-all duration-300"
        animate={{
          scale: isHovered ? 1.015 : 1,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.8 }}
      />

      {/* Diagonal pattern overlay */}
      <motion.polygon
        points={polygon.points}
        fill="url(#rwPattern)"
        fillOpacity={isHovered || isSelected ? 0.12 : 0.06}
        stroke="none"
        animate={{ opacity: isHovered ? 1 : 0.4 }}
        transition={{ duration: 0.4 }}
      />

      {/* Garis tepi dengan efek glow lebih halus saat hover */}
      {(isHovered || isSelected) && (
        <>
          <polygon
            points={polygon.points}
            fill="none"
            stroke={polygon.color}
            strokeWidth={10}
            strokeOpacity={0.12}
            className="transition-all duration-300"
          />
          <polygon
            points={polygon.points}
            fill="none"
            stroke={polygon.color}
            strokeWidth={3}
            strokeOpacity={0.5}
            className="transition-all duration-300"
            style={{
              filter: `drop-shadow(0 0 4px ${polygon.color}40)`
            }}
          />
        </>
      )}

      {/* Label RW di centroid dengan glassmorphism */}
      <motion.g
        animate={{
          scale: isHovered || isSelected ? 1.15 : 1,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 12 }}
      >
        {/* Label background glassmorphism */}
        <rect
          x={centroidX - 24}
          y={centroidY - 10}
          width={48}
          height={20}
          rx={8}
          fill="rgba(255,255,255,0.85)"
          className="backdrop-blur-sm"
          stroke={polygon.color}
          strokeWidth={isHovered || isSelected ? 2 : 1.5}
          style={{
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)'
          }}
        />
        {/* Label text */}
        <text
          x={centroidX}
          y={centroidY + 4}
          textAnchor="middle"
          fill={polygon.color}
          fontSize="9"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
          letterSpacing="0.5"
        >
          {polygon.id}
        </text>
      </motion.g>

      {/* Tooltip info saat hover - glassmorphism modern */}
      {(isHovered || isSelected) && (
        <motion.g
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {/* Tooltip background with glassmorphism */}
          <rect
            x={centroidX - 60}
            y={centroidY - 42}
            width={120}
            height={28}
            rx={8}
            fill="rgba(31,41,55,0.9)"
            className="backdrop-blur-md"
            style={{
              filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.2)) drop-shadow(0 4px 8px rgba(0,0,0,0.1))',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)'
            }}
          />
          {/* Accent line */}
          <rect
            x={centroidX - 60}
            y={centroidY - 42}
            width={4}
            height={28}
            rx={2}
            fill={polygon.color}
            opacity={0.8}
          />
          {/* Title */}
          <text
            x={centroidX - 50}
            y={centroidY - 28}
            fill="white"
            fontSize="7"
            fontWeight="600"
            fontFamily="Inter, system-ui, sans-serif"
          >
            {polygon.name}
          </text>
          {/* Stats */}
          <text
            x={centroidX - 50}
            y={centroidY - 19}
            fill="#9ca3af"
            fontSize="6"
            fontFamily="Inter, system-ui, sans-serif"
          >
            {polygon.population} jiwa • {polygon.kepalaKeluarga} KK
          </text>
          {/* Ketua RW */}
          <text
            x={centroidX - 50}
            y={centroidY - 14}
            fill={polygon.color}
            fontSize="5.5"
            fontWeight="500"
            fontFamily="Inter, system-ui, sans-serif"
          >
            Ketua: {polygon.ketuaRW}
          </text>
        </motion.g>
      )}

      {/* SVG Defs for pattern */}
      <defs>
        <pattern
          id="rwPattern"
          x="0"
          y="0"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke={polygon.color} strokeWidth="0.8" opacity="0.3" />
        </pattern>
      </defs>
    </g>
  );
};

export default RWPolygon;
