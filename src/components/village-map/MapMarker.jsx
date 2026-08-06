import { motion } from "framer-motion";
import {
  Building2,
  GraduationCap,
  Users,
  Camera,
  Shield,
  TreePine,
  Lightbulb,
  Moon
} from "lucide-react";

// Icon Renderer
const renderIcon = (iconName, assetType) => {
  if (assetType === "Masjid" || iconName === "Mosque") {
    return <Moon className="w-3 h-3 text-white fill-white" />;
  }
  switch (iconName) {
    case "Building2":
      return <Building2 className="w-3.5 h-3.5 text-white" />;
    case "GraduationCap":
      return <GraduationCap className="w-3.5 h-3.5 text-white" />;
    case "Users":
      return <Users className="w-3.5 h-3.5 text-white" />;
    case "Camera":
      return <Camera className="w-3.5 h-3.5 text-white" />;
    case "Shield":
      return <Shield className="w-3.5 h-3.5 text-white" />;
    case "TreePine":
      return <TreePine className="w-3.5 h-3.5 text-white" />;
    case "Lightbulb":
      return <Lightbulb className="w-3.5 h-3.5 text-white" />;
    default:
      return <Building2 className="w-3.5 h-3.5 text-white" />;
  }
};

const MapMarker = ({ marker, onHover, onClick }) => {
  const radius = 6.5;

  if (!marker || marker.x === undefined || marker.y === undefined || isNaN(marker.x) || isNaN(marker.y)) {
    return null;
  }

  return (
    <g
      onMouseEnter={(e) => onHover(marker, e)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(marker)}
      className="cursor-pointer group"
    >
      {/* Expanding Ripple Ring */}
      <motion.circle
        cx={marker.x}
        cy={marker.y}
        r={radius}
        fill="none"
        stroke={marker.color}
        strokeWidth={1.5}
        animate={{
          r: [radius, radius + 7, radius],
          opacity: [0.6, 0, 0.6],
        }}
        transition={{
          repeat: Infinity,
          duration: 2.2,
          ease: "easeInOut",
        }}
      />

      {/* Main Marker Circle with Bobbing Animation */}
      <motion.circle
        cx={marker.x}
        cy={marker.y}
        r={radius}
        fill={marker.color}
        stroke="#ffffff"
        strokeWidth={1.2}
        animate={{
          cy: [marker.y, marker.y - 2, marker.y],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.3 }}
        style={{
          filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.6))",
        }}
      />

      {/* Icon Inside Circle */}
      <foreignObject
        x={marker.x - radius}
        y={marker.y - radius}
        width={radius * 2}
        height={radius * 2}
        className="pointer-events-none"
      >
        <div className="w-full h-full flex items-center justify-center">
          {renderIcon(marker.icon, marker.assetType)}
        </div>
      </foreignObject>

      {/* Text Label Underneath Marker */}
      {marker.name && marker.category !== "CCTV" && (
        <text
          x={marker.x}
          y={marker.y + radius + 7}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="4"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          style={{
            textShadow: "0 1.5px 3px rgba(0,0,0,0.95), 0 0 5px rgba(0,0,0,0.9)",
          }}
          className="pointer-events-none select-none"
        >
          {marker.name}
        </text>
      )}
    </g>
  );
};

export default MapMarker;
