import { motion } from "framer-motion";
import { rwPolygons, villageBoundaryPoints } from "../../data/villageMapData";

const PolygonLayer = ({ hoveredPolygon, selectedPolygon, onHover, onClick }) => {
  return (
    <g>
      <defs>
        {/* Glow Filters for Neons */}
        <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer Village Boundary Line (BATAS DESA) */}
      <polygon
        points={villageBoundaryPoints}
        fill="none"
        stroke="#00f2ff"
        strokeWidth="3.5"
        strokeDasharray="7 3"
        strokeOpacity="0.8"
        style={{ filter: "url(#glowCyan)" }}
      />
      <polygon
        points={villageBoundaryPoints}
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.4"
        strokeDasharray="7 3"
        strokeOpacity="0.95"
      />

      {/* 5 Seamless RW Polygons with Animations */}
      {rwPolygons.map((poly, idx) => {
        const isHovered = hoveredPolygon === poly.id;
        const isSelected = selectedPolygon === poly.id;
        const isActive = isHovered || isSelected;

        return (
          <g key={poly.id} className="cursor-pointer">
            {/* Outer Neon Aura Stroke */}
            <motion.polygon
              points={poly.points}
              fill="none"
              stroke={poly.color}
              strokeWidth={isActive ? 8 : 5}
              animate={{
                strokeOpacity: isActive ? [0.75, 1, 0.75] : [0.4, 0.7, 0.4],
              }}
              transition={{
                repeat: Infinity,
                duration: 2.2 + idx * 0.3,
                ease: "easeInOut",
              }}
              style={{ filter: "blur(3.5px)" }}
            />

            {/* Main Filled Polygon */}
            <motion.polygon
              points={poly.points}
              fill={poly.fillColor}
              animate={{
                fillOpacity: isActive ? 0.45 : [0.22, 0.32, 0.22],
                scale: isActive ? 1.015 : 1,
              }}
              transition={{
                fillOpacity: isActive
                  ? { duration: 0.2 }
                  : { repeat: Infinity, duration: 3.5 + idx * 0.4, ease: "easeInOut" },
                scale: { type: "spring", stiffness: 300, damping: 20 },
              }}
              stroke={poly.color}
              strokeWidth={isActive ? 3 : 2}
              strokeOpacity={1}
              onMouseEnter={() => onHover(poly.id)}
              onMouseLeave={() => onHover(null)}
              onClick={() => onClick(poly)}
            />

            {/* Inner Dashed Border Accent */}
            <polygon
              points={poly.points}
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="0.8"
              strokeDasharray="4 3"
              className="pointer-events-none"
            />

            {/* RW Title Label */}
            <motion.text
              x={poly.labelPos.x}
              y={poly.labelPos.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="11.5"
              fontWeight="900"
              fontFamily="system-ui, -apple-system, sans-serif"
              letterSpacing="1px"
              animate={{
                scale: isActive ? [1, 1.12, 1] : 1,
              }}
              transition={{
                repeat: isActive ? Infinity : 0,
                duration: 1.5,
              }}
              style={{
                textShadow:
                  "0 2px 10px rgba(0,0,0,0.95), 0 0 12px rgba(0,0,0,0.9), 0 0 4px " + poly.color,
              }}
              className="pointer-events-none select-none"
            >
              {poly.id}
            </motion.text>
          </g>
        );
      })}
    </g>
  );
};

export default PolygonLayer;
