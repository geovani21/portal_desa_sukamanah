import { useRef, useState, useCallback } from "react";

const StaticMap = ({ children }) => {
  const containerRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredControl, setHoveredControl] = useState(null);

  const handleMouseDown = useCallback((e) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  }, [position]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  }, [isDragging, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoom((prev) => Math.max(0.5, Math.min(3, prev + delta)));
  }, []);

  const handleZoomIn = useCallback(() => setZoom((prev) => Math.min(3, prev + 0.2)), []);
  const handleZoomOut = useCallback(() => setZoom((prev) => Math.max(0.5, prev - 0.2)), []);
  const handleReset = useCallback(() => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full map-container rounded-2xl overflow-hidden shadow-2xl border-[3px] border-white/80 cursor-grab active:cursor-grabbing select-none group"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* Glass overlay gradient - lebih halus */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/3 via-transparent to-black/3 pointer-events-none z-10" />
      {/* Subtle vignette effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/5 pointer-events-none z-10 opacity-50" />

      {/* SVG Static Map Background - Desa Sukamanah */}
      <div
        className="absolute inset-0 transition-transform duration-200 ease-out"
        style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
          transformOrigin: "center center",
        }}
      >
        {/* Main SVG Map */}
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Terrain gradients */}
            <radialGradient id="terrainBase" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#e8f5e9" />
              <stop offset="40%" stopColor="#c8e6c9" />
              <stop offset="70%" stopColor="#a5d6a7" />
              <stop offset="100%" stopColor="#81c784" />
            </radialGradient>
            
            <radialGradient id="terrainHighlight" cx="45%" cy="40%" r="40%">
              <stop offset="0%" stopColor="#f1f8e9" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#c8e6c9" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="terrainShadow" cx="60%" cy="55%" r="35%">
              <stop offset="0%" stopColor="#66bb6a" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#81c784" stopOpacity="0" />
            </radialGradient>

            {/* River gradient */}
            <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4fc3f7" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#29b6f6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#0288d1" stopOpacity="0.6" />
            </linearGradient>

            <linearGradient id="riverShimmer" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="50%" stopColor="white" stopOpacity="0.3" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>

            {/* Road gradients */}
            <linearGradient id="roadGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f5f5f5" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e0e0e0" />
            </linearGradient>

            {/* Mountain gradient */}
            <linearGradient id="mountainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4caf50" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2e7d32" stopOpacity="0.1" />
            </linearGradient>

            {/* Forest pattern */}
            <pattern id="forestPattern" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.8" fill="#2e7d32" opacity="0.3" />
            </pattern>

            {/* Rice field pattern */}
            <pattern id="riceField" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill="#c8e6c9" opacity="0.3" />
              <line x1="0" y1="3" x2="6" y2="3" stroke="#81c784" strokeWidth="0.3" opacity="0.5" />
              <line x1="3" y1="0" x2="3" y2="6" stroke="#81c784" strokeWidth="0.3" opacity="0.5" />
            </pattern>

            {/* Glow filter */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="1" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="softGlow">
              <feGaussianBlur stdDeviation="0.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Drop shadow for roads */}
            <filter id="roadShadow">
              <feDropShadow dx="0.3" dy="0.3" stdDeviation="0.3" floodColor="#000" floodOpacity="0.15" />
            </filter>
          </defs>

          {/* ===== BASE TERRAIN ===== */}
          <rect width="100" height="100" fill="url(#terrainBase)" />
          <rect width="100" height="100" fill="url(#terrainHighlight)" />
          <rect width="100" height="100" fill="url(#terrainShadow)" />

          {/* ===== ELEVATION CONTOURS ===== */}
          <g opacity="0.15">
            <ellipse cx="50" cy="45" rx="42" ry="37" fill="none" stroke="#4caf50" strokeWidth="0.5" />
            <ellipse cx="48" cy="48" rx="38" ry="33" fill="none" stroke="#4caf50" strokeWidth="0.4" />
            <ellipse cx="45" cy="50" rx="34" ry="29" fill="none" stroke="#4caf50" strokeWidth="0.3" />
            <ellipse cx="52" cy="42" rx="30" ry="25" fill="none" stroke="#4caf50" strokeWidth="0.3" />
            <ellipse cx="55" cy="40" rx="26" ry="21" fill="none" stroke="#4caf50" strokeWidth="0.2" />
          </g>

          {/* ===== MOUNTAIN/HILL SILHOUETTES ===== */}
          <g opacity="0.12">
            {/* North hills */}
            <path d="M 5 25 Q 15 10 25 20 Q 30 15 40 22 Q 45 18 50 25" fill="url(#mountainGrad)" />
            <path d="M 60 20 Q 70 8 80 18 Q 85 12 95 20" fill="url(#mountainGrad)" />
            {/* South hills */}
            <path d="M 5 75 Q 15 65 25 72 Q 30 68 40 75" fill="url(#mountainGrad)" />
            <path d="M 55 80 Q 65 70 75 78 Q 80 72 95 80" fill="url(#mountainGrad)" />
          </g>

          {/* ===== RICE FIELDS (North Area) ===== */}
          <g opacity="0.2">
            <path d="M 8 5 L 35 5 L 32 25 L 10 22 Z" fill="url(#riceField)" />
            <path d="M 38 3 L 65 5 L 62 22 L 40 20 Z" fill="url(#riceField)" />
            <path d="M 68 4 L 92 6 L 90 20 L 65 18 Z" fill="url(#riceField)" />
          </g>

          {/* Rice field terrace lines */}
          <g opacity="0.12">
            {[8, 12, 16, 20].map((y) => (
              <path key={`terrace-${y}`} d={`M 8 ${y} Q 20 ${y+1} 35 ${y}`} fill="none" stroke="#2e7d32" strokeWidth="0.4" />
            ))}
            {[8, 12, 16, 20].map((y) => (
              <path key={`terrace2-${y}`} d={`M 38 ${y} Q 50 ${y+1} 65 ${y}`} fill="none" stroke="#2e7d32" strokeWidth="0.4" />
            ))}
          </g>

          {/* ===== RIVER SYSTEM ===== */}
          {/* River shadow */}
          <path
            d="M 75 0 Q 70 15 65 25 Q 55 40 60 50 Q 65 60 55 75 Q 50 85 45 100"
            fill="none"
            stroke="#000"
            strokeWidth="3.5"
            opacity="0.08"
            transform="translate(0.5, 0.5)"
          />
          {/* Main river body */}
          <path
            d="M 75 0 Q 70 15 65 25 Q 55 40 60 50 Q 65 60 55 75 Q 50 85 45 100"
            fill="none"
            stroke="url(#riverGrad)"
            strokeWidth="3"
            opacity="0.7"
          />
          {/* River shimmer with animation */}
          <path
            d="M 75 0 Q 70 15 65 25 Q 55 40 60 50 Q 65 60 55 75 Q 50 85 45 100"
            fill="none"
            stroke="url(#riverShimmer)"
            strokeWidth="1.5"
            opacity="0.4"
            className="animate-river-flow"
          />
          {/* River center line */}
          <path
            d="M 75 0 Q 70 15 65 25 Q 55 40 60 50 Q 65 60 55 75 Q 50 85 45 100"
            fill="none"
            stroke="#4fc3f7"
            strokeWidth="0.5"
            opacity="0.3"
          />

          {/* River branch */}
          <path
            d="M 60 50 Q 50 55 40 52 Q 30 48 20 55"
            fill="none"
            stroke="url(#riverGrad)"
            strokeWidth="1.8"
            opacity="0.5"
          />
          <path
            d="M 60 50 Q 50 55 40 52 Q 30 48 20 55"
            fill="none"
            stroke="url(#riverShimmer)"
            strokeWidth="0.8"
            opacity="0.3"
            className="animate-river-flow"
            style={{ animationDelay: "0.5s", animationDuration: "4s" }}
          />

          {/* ===== PONDS/LAKES ===== */}
          <g opacity="0.4">
            <ellipse cx="75" cy="55" rx="4" ry="2.5" fill="#bbdefb" />
            <ellipse cx="75" cy="55" rx="3" ry="1.8" fill="#90caf9" opacity="0.5" />
            <ellipse cx="74.5" cy="54.5" rx="1.5" ry="0.8" fill="white" opacity="0.3" />
            
            <ellipse cx="20" cy="45" rx="2.5" ry="1.5" fill="#bbdefb" />
            <ellipse cx="20" cy="45" rx="1.8" ry="1" fill="#90caf9" opacity="0.5" />
          </g>

          {/* ===== MAIN ROADS ===== */}
          {/* Main road shadow */}
          <path
            d="M 10 30 Q 30 28 50 35 Q 70 42 90 40"
            fill="none"
            stroke="#000"
            strokeWidth="3.5"
            opacity="0.1"
            transform="translate(0.5, 0.5)"
          />
          {/* Main road body */}
          <path
            d="M 10 30 Q 30 28 50 35 Q 70 42 90 40"
            fill="none"
            stroke="url(#roadGrad)"
            strokeWidth="3"
            opacity="0.85"
            filter="url(#roadShadow)"
          />
          {/* Main road border */}
          <path
            d="M 10 30 Q 30 28 50 35 Q 70 42 90 40"
            fill="none"
            stroke="#e0e0e0"
            strokeWidth="0.5"
            opacity="0.6"
          />
          {/* Main road center line */}
          <path
            d="M 10 30 Q 30 28 50 35 Q 70 42 90 40"
            fill="none"
            stroke="#ffeb3b"
            strokeWidth="0.3"
            opacity="0.4"
            strokeDasharray="1,1.5"
          />

          {/* ===== SECONDARY ROADS ===== */}
          {[
            { d: "M 30 10 L 28 30 L 25 50 L 30 70 L 35 90", w: 2.2 },
            { d: "M 50 5 L 50 20 L 48 35 L 45 55 L 50 80 L 55 95", w: 2.2 },
            { d: "M 70 10 L 68 30 L 65 50 L 70 70 L 75 90", w: 2.2 },
          ].map((road, i) => (
            <g key={`sec-road-${i}`}>
              <path d={road.d} fill="none" stroke="#000" strokeWidth={road.w + 1} opacity="0.08" transform="translate(0.3, 0.3)" />
              <path d={road.d} fill="none" stroke="url(#roadGrad)" strokeWidth={road.w} opacity="0.7" filter="url(#roadShadow)" />
              <path d={road.d} fill="none" stroke="#e0e0e0" strokeWidth="0.4" opacity="0.4" />
            </g>
          ))}

          {/* ===== VILLAGE ROAD NETWORK ===== */}
          {[
            { d: "M 28 30 L 40 32 L 50 35", w: 1.5 },
            { d: "M 48 35 L 60 38 L 68 30", w: 1.5 },
            { d: "M 25 50 L 40 48 L 45 55", w: 1.5 },
            { d: "M 65 50 L 70 70", w: 1.5 },
            { d: "M 35 68 L 45 65 L 55 65", w: 1.2 },
            { d: "M 20 60 L 25 50", w: 1.2 },
            { d: "M 60 38 L 65 50", w: 1.2 },
          ].map((road, i) => (
            <g key={`village-road-${i}`}>
              <path d={road.d} fill="none" stroke="#000" strokeWidth={road.w + 0.8} opacity="0.06" transform="translate(0.2, 0.2)" />
              <path d={road.d} fill="none" stroke="#fff" strokeWidth={road.w} opacity="0.55" filter="url(#softGlow)" />
              <path d={road.d} fill="none" stroke="#e0e0e0" strokeWidth="0.3" opacity="0.3" />
            </g>
          ))}

          {/* ===== VILLAGE BOUNDARY ===== */}
          <path
            d="M 5 10 Q 25 5 50 8 Q 75 5 95 10 Q 98 30 95 50 Q 98 70 95 90 Q 75 98 50 95 Q 25 98 5 90 Q 2 70 5 50 Q 2 30 5 10 Z"
            fill="none"
            stroke="#4caf50"
            strokeWidth="1.2"
            opacity="0.5"
            strokeDasharray="3,3"
            filter="url(#glow)"
          />
          {/* Boundary glow */}
          <path
            d="M 5 10 Q 25 5 50 8 Q 75 5 95 10 Q 98 30 95 50 Q 98 70 95 90 Q 75 98 50 95 Q 25 98 5 90 Q 2 70 5 50 Q 2 30 5 10 Z"
            fill="none"
            stroke="#81c784"
            strokeWidth="2.5"
            opacity="0.15"
          />

          {/* ===== FOREST/TREE CLUSTERS ===== */}
          <g opacity="0.15">
            {/* North forest */}
            <circle cx="15" cy="15" r="5" fill="#1b5e20" />
            <circle cx="20" cy="12" r="4" fill="#2e7d32" />
            <circle cx="12" cy="18" r="4.5" fill="#1b5e20" />
            <circle cx="18" cy="17" r="3" fill="#388e3c" />
            <circle cx="14" cy="13" r="2.5" fill="#4caf50" />
            
            {/* East forest */}
            <circle cx="80" cy="15" r="5" fill="#1b5e20" />
            <circle cx="85" cy="12" r="4" fill="#2e7d32" />
            <circle cx="78" cy="20" r="4.5" fill="#1b5e20" />
            <circle cx="83" cy="18" r="3" fill="#388e3c" />
            <circle cx="82" cy="14" r="2.5" fill="#4caf50" />
            
            {/* South forest */}
            <circle cx="10" cy="80" r="4.5" fill="#1b5e20" />
            <circle cx="15" cy="85" r="4" fill="#2e7d32" />
            <circle cx="8" cy="83" r="3" fill="#388e3c" />
            <circle cx="12" cy="78" r="2.5" fill="#4caf50" />
            
            {/* Southeast forest */}
            <circle cx="85" cy="82" r="4.5" fill="#1b5e20" />
            <circle cx="90" cy="78" r="4" fill="#2e7d32" />
            <circle cx="88" cy="85" r="3" fill="#388e3c" />
            <circle cx="83" cy="80" r="2.5" fill="#4caf50" />
          </g>

          {/* ===== SETTLEMENT/BUILDING CLUSTERS ===== */}
          <g opacity="0.08">
            {/* Settlement area 1 - center */}
            {[28, 30, 32, 34, 36].map((x, i) => (
              <rect key={`bldg-1-${i}`} x={x} y={32} width="0.8" height="0.8" rx="0.1" fill="#795548" />
            ))}
            {[29, 31, 33, 35].map((x, i) => (
              <rect key={`bldg-2-${i}`} x={x} y={34} width="0.8" height="0.8" rx="0.1" fill="#795548" />
            ))}
            
            {/* Settlement area 2 - east */}
            {[58, 60, 62, 64].map((x, i) => (
              <rect key={`bldg-3-${i}`} x={x} y={22} width="0.8" height="0.8" rx="0.1" fill="#795548" />
            ))}
            {[59, 61, 63].map((x, i) => (
              <rect key={`bldg-4-${i}`} x={x} y={24} width="0.8" height="0.8" rx="0.1" fill="#795548" />
            ))}
            
            {/* Settlement area 3 - south */}
            {[25, 27, 29, 31, 33].map((x, i) => (
              <rect key={`bldg-5-${i}`} x={x} y={62} width="0.8" height="0.8" rx="0.1" fill="#795548" />
            ))}
            {[26, 28, 30, 32].map((x, i) => (
              <rect key={`bldg-6-${i}`} x={x} y={64} width="0.8" height="0.8" rx="0.1" fill="#795548" />
            ))}
          </g>

          {/* ===== SUBTLE GRID OVERLAY ===== */}
          <g opacity="0.015">
            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((x) => (
              <line key={`g-${x}`} x1={x} y1="0" x2={x} y2="100" stroke="#000" strokeWidth="0.3" />
            ))}
            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((y) => (
              <line key={`g-h-${y}`} x1="0" y1={y} x2="100" y2={y} stroke="#000" strokeWidth="0.3" />
            ))}
          </g>

          {/* ===== COMPASS ROSE ===== */}
          <g transform="translate(8, 8)" opacity="0.3">
            <circle cx="0" cy="0" r="3" fill="none" stroke="#4caf50" strokeWidth="0.3" />
            <polygon points="0,-2.5 0.6,-0.5 0,0 0.6,0.5 0,2.5 -0.6,0.5 0,0 -0.6,-0.5" fill="#4caf50" />
            <text x="0" y="-3.5" textAnchor="middle" fill="#4caf50" fontSize="2" fontWeight="bold" fontFamily="Inter, sans-serif">U</text>
          </g>

          {/* ===== SCALE BAR ===== */}
          <g transform="translate(8, 92)" opacity="0.3">
            <line x1="0" y1="0" x2="15" y2="0" stroke="#4caf50" strokeWidth="0.5" />
            <line x1="0" y1="-1" x2="0" y2="1" stroke="#4caf50" strokeWidth="0.5" />
            <line x1="15" y1="-1" x2="15" y2="1" stroke="#4caf50" strokeWidth="0.5" />
            <text x="7.5" y="2.5" textAnchor="middle" fill="#4caf50" fontSize="1.8" fontFamily="Inter, sans-serif">500 m</text>
          </g>

          {/* Children (polygons and markers) rendered on top */}
          {children}
        </svg>
      </div>

      {/* Zoom Controls */}
      <div
        className="absolute bottom-4 right-4 flex flex-col gap-1.5 z-20"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {[
          { label: "Perbesar", icon: "M12 4v16m8-8H4", action: handleZoomIn, id: "zoom-in" },
          { label: "Perkecil", icon: "M20 12H4", action: handleZoomOut, id: "zoom-out" },
          { label: "Reset", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15", action: handleReset, id: "reset" },
        ].map((ctrl) => (
          <div key={ctrl.id} className="relative group/ctrl">
            <button
              onClick={ctrl.action}
              onMouseEnter={() => setHoveredControl(ctrl.id)}
              onMouseLeave={() => setHoveredControl(null)}
              className="bg-white/80 backdrop-blur-md p-2.5 rounded-xl shadow-lg hover:bg-white hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 border border-white/50 group-hover/ctrl:border-green-200 group-hover/ctrl:shadow-green-200/50 hover:glow-green"
              aria-label={ctrl.label}
            >
              <svg className="w-4 h-4 text-gray-600 group-hover/ctrl:text-green-600 transition-colors duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d={ctrl.icon} />
              </svg>
            </button>
            {/* Tooltip */}
            <div className={`absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-gray-900/90 backdrop-blur-sm text-white text-[10px] font-medium rounded-lg whitespace-nowrap opacity-0 group-hover/ctrl:opacity-100 transition-opacity duration-200 pointer-events-none`}>
              {ctrl.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaticMap;
