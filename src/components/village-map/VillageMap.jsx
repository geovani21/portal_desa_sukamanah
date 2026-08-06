import { useState, useCallback, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import SidebarMap from "./SidebarMap";
import MapOverlay from "./MapOverlay";
import PolygonLayer from "./PolygonLayer";
import MapMarker from "./MapMarker";
import EmergencyPanel from "./EmergencyPanel";
import TooltipMap from "./Tooltip";
import PopupMap from "./Popup";
import { mapMarkers, alarmPoints } from "../../data/villageMapData";

const VillageMap = () => {
  const location = useLocation();
  const isAdminMode = location.pathname.startsWith("/admin");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mapTheme, setMapTheme] = useState("dark"); // "dark" | "light"
  const [layers, setLayers] = useState({
    rw: true,
    aset: true,
    perangkat: true,
    alarm: true,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("all");
  const [zoomLevel, setZoomLevel] = useState(1);

  // Dynamic Emergency Alarm States
  const [alarmStatuses, setAlarmStatuses] = useState(() => {
    const stored = localStorage.getItem("sukamanah_alarms");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        // fallback
      }
    }
    return {
      "alarm-01": "AKTIF",
      "alarm-02": "AKTIF",
      "alarm-03": "AKTIF",
      "alarm-04": "AKTIF",
      "alarm-05": "AKTIF",
      "alarm-06": "AKTIF",
    };
  });

  useEffect(() => {
    localStorage.setItem("sukamanah_alarms", JSON.stringify(alarmStatuses));
  }, [alarmStatuses]);

  const [hoveredPolygon, setHoveredPolygon] = useState(null);
  const [selectedPolygon, setSelectedPolygon] = useState(null);
  const [hoveredMarker, setHoveredMarker] = useState(null);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [tooltipData, setTooltipData] = useState(null);
  const [tooltipPos, setTooltipPos] = useState(null);
  const [tooltipType, setTooltipType] = useState("fasilitas");
  const [popupData, setPopupData] = useState(null);
  const [popupType, setPopupType] = useState("fasilitas");
  const [showPopup, setShowPopup] = useState(false);

  // Toggle Single Alarm Status
  const handleToggleAlarm = useCallback((alarmId) => {
    setAlarmStatuses((prev) => {
      const current = prev[alarmId] || "AKTIF";
      const next = current === "AKTIF" ? "NONAKTIF" : "AKTIF";
      return { ...prev, [alarmId]: next };
    });
  }, []);

  // Bulk Alarm Handlers
  const handleActivateAllAlarms = useCallback(() => {
    setAlarmStatuses({
      "alarm-01": "AKTIF",
      "alarm-02": "AKTIF",
      "alarm-03": "AKTIF",
      "alarm-04": "AKTIF",
      "alarm-05": "AKTIF",
      "alarm-06": "AKTIF",
    });
  }, []);

  const handleDeactivateAllAlarms = useCallback(() => {
    setAlarmStatuses({
      "alarm-01": "NONAKTIF",
      "alarm-02": "NONAKTIF",
      "alarm-03": "NONAKTIF",
      "alarm-04": "NONAKTIF",
      "alarm-05": "NONAKTIF",
      "alarm-06": "NONAKTIF",
    });
  }, []);

  // Theme Toggle
  const handleToggleTheme = useCallback(() => {
    setMapTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  // Layer Toggles
  const handleLayerToggle = useCallback((id) => {
    setLayers((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  // Zoom Handlers
  const handleZoomIn = useCallback(() => {
    setZoomLevel((prev) => Math.min(prev + 0.2, 2));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomLevel((prev) => Math.max(prev - 0.2, 0.8));
  }, []);

  const handleResetZoom = useCallback(() => {
    setZoomLevel(1);
  }, []);

  // Hover & Click Handlers
  const handlePolygonHover = useCallback((id) => {
    setHoveredPolygon(id);
  }, []);

  const handlePolygonClick = useCallback((poly) => {
    setSelectedPolygon(poly.id);
    setSelectedMarker(null);
    setPopupData(poly);
    setPopupType("polygon");
    setShowPopup(true);
  }, []);

  const handleMarkerHover = useCallback((marker, event) => {
    setHoveredMarker(marker);
    if (event && event.clientX) {
      setTooltipData(marker);
      setTooltipPos({ x: event.clientX, y: event.clientY });
      setTooltipType("fasilitas");
    } else {
      setTooltipData(null);
      setTooltipPos(null);
    }
  }, []);

  const handleMarkerClick = useCallback((marker) => {
    setSelectedMarker(marker);
    setSelectedPolygon(null);
    setPopupData(marker);
    setPopupType("fasilitas");
    setShowPopup(true);
  }, []);

  const handleAlarmHover = useCallback((alarm, event) => {
    if (event && event.clientX) {
      const dynamicStatus = alarmStatuses[alarm.id] || "AKTIF";
      setTooltipData({ ...alarm, status: dynamicStatus });
      setTooltipPos({ x: event.clientX, y: event.clientY });
      setTooltipType("alarm");
    } else {
      setTooltipData(null);
      setTooltipPos(null);
    }
  }, [alarmStatuses]);

  const handleAlarmClick = useCallback((alarm) => {
    const dynamicStatus = alarmStatuses[alarm.id] || "AKTIF";
    setPopupData({ ...alarm, status: dynamicStatus });
    setPopupType("alarm");
    setShowPopup(true);
  }, [alarmStatuses]);

  const handleMouseLeave = useCallback(() => {
    setHoveredMarker(null);
    setTooltipData(null);
    setTooltipPos(null);
  }, []);

  const handleClosePopup = useCallback(() => {
    setShowPopup(false);
    setPopupData(null);
    setSelectedMarker(null);
    setSelectedPolygon(null);
  }, []);

  // Emergency Panel Trigger
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const handleEmergencyClick = useCallback(() => {
    setEmergencyOpen(true);
  }, []);

  // Filtered Markers
  const filteredMarkers = useMemo(() => {
    return mapMarkers.filter((m) => {
      if (m.category === "Aset Desa" && !layers.aset) return false;
      if (m.category === "Perangkat Desa" && !layers.perangkat) return false;

      if (activeCategoryFilter !== "all") {
        if (m.assetType !== activeCategoryFilter && m.deviceType !== activeCategoryFilter) {
          return false;
        }
      }

      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchName = m.name.toLowerCase().includes(query);
        const matchCategory = m.category.toLowerCase().includes(query);
        const matchRW = m.rw ? m.rw.toLowerCase().includes(query) : false;
        return matchName || matchCategory || matchRW;
      }

      return true;
    });
  }, [layers, activeCategoryFilter, searchQuery]);

  const isLight = mapTheme === "light";

  return (
    <div className={`w-full h-full pt-16 md:pt-20 pb-4 px-4 sm:px-6 font-sans overflow-hidden flex gap-4 select-none transition-colors duration-500 ${
      isLight ? "bg-slate-100 text-slate-900" : "bg-[#040812] text-white"
    }`}>
      {/* Sidebar Control Panel */}
      <SidebarMap
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        layers={layers}
        onLayerToggle={handleLayerToggle}
        onEmergencyClick={handleEmergencyClick}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectMarker={handleMarkerClick}
        onSelectAlarm={handleAlarmClick}
        activeCategoryFilter={activeCategoryFilter}
        onCategoryFilterChange={setActiveCategoryFilter}
        mapTheme={mapTheme}
        onToggleTheme={handleToggleTheme}
        alarmStatuses={alarmStatuses}
        onToggleAlarm={handleToggleAlarm}
        onActivateAllAlarms={handleActivateAllAlarms}
        onDeactivateAllAlarms={handleDeactivateAllAlarms}
        isAdminMode={isAdminMode}
      />

      {/* Main Map View Area */}
      <div className="flex-1 relative h-full rounded-2xl overflow-hidden shadow-2xl">
        <MapOverlay
          zoomLevel={zoomLevel}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onResetZoom={handleResetZoom}
          mapTheme={mapTheme}
        >
          {/* RW Polygons Layer */}
          {layers.rw && (
            <PolygonLayer
              hoveredPolygon={hoveredPolygon}
              selectedPolygon={selectedPolygon}
              onHover={handlePolygonHover}
              onClick={handlePolygonClick}
            />
          )}

          {/* Facility & Device Markers Layer */}
          {filteredMarkers.map((marker) => (
            <MapMarker
              key={marker.id}
              marker={marker}
              onHover={handleMarkerHover}
              onClick={handleMarkerClick}
            />
          ))}

          {/* Emergency Alarm Points Layer with Dynamic Activated / Deactivated Status */}
          {layers.alarm &&
            alarmPoints.map((alarm) => {
              if (!alarm || alarm.x === undefined || alarm.y === undefined || isNaN(alarm.x) || isNaN(alarm.y)) return null;
              const isAlarmActive = (alarmStatuses[alarm.id] || "AKTIF") === "AKTIF";

              return (
                <g
                  key={alarm.id}
                  onMouseEnter={(e) => handleAlarmHover(alarm, e)}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => handleAlarmClick(alarm)}
                  className="cursor-pointer group"
                >
                  {isAlarmActive ? (
                    <>
                      {/* Active Alarm: Ping Ring */}
                      <circle
                        cx={alarm.x}
                        cy={alarm.y}
                        r={10}
                        fill="#ef4444"
                        fillOpacity={0.35}
                        className="animate-ping"
                        style={{ animationDuration: "1.5s" }}
                      />

                      {/* Outer Red Glow */}
                      <circle
                        cx={alarm.x}
                        cy={alarm.y}
                        r={7}
                        fill="none"
                        stroke="#ff0038"
                        strokeWidth={1}
                        strokeOpacity={0.6}
                        style={{ filter: "blur(2px)" }}
                      />

                      {/* Main Red Circle Pin */}
                      <circle
                        cx={alarm.x}
                        cy={alarm.y}
                        r={5.5}
                        fill="#ff0038"
                        stroke="#ffffff"
                        strokeWidth={1.2}
                        style={{
                          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.8))",
                        }}
                      />

                      {/* Exclamation Symbol */}
                      <text
                        x={alarm.x}
                        y={alarm.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#ffffff"
                        fontSize="6.5"
                        fontWeight="900"
                        fontFamily="system-ui, -apple-system, sans-serif"
                        className="pointer-events-none select-none"
                      >
                        !
                      </text>
                    </>
                  ) : (
                    <>
                      {/* Deactivated / Safe Alarm: Soft Green Circle Pin */}
                      <circle
                        cx={alarm.x}
                        cy={alarm.y}
                        r={6.5}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth={0.8}
                        strokeOpacity={0.4}
                      />

                      <circle
                        cx={alarm.x}
                        cy={alarm.y}
                        r={5}
                        fill="#10b981"
                        stroke="#ffffff"
                        strokeWidth={1.2}
                        style={{
                          filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.5))",
                        }}
                      />

                      {/* Checkmark Symbol */}
                      <text
                        x={alarm.x}
                        y={alarm.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#ffffff"
                        fontSize="5.5"
                        fontWeight="900"
                        fontFamily="system-ui, -apple-system, sans-serif"
                        className="pointer-events-none select-none"
                      >
                        ✓
                      </text>
                    </>
                  )}
                </g>
              );
            })}
        </MapOverlay>
      </div>

      {/* Emergency Panel Modal */}
      {emergencyOpen && (
        <EmergencyPanel onClose={() => setEmergencyOpen(false)} />
      )}

      {/* Tooltip */}
      {tooltipData && tooltipPos && (
        <TooltipMap
          data={tooltipData}
          position={tooltipPos}
          type={tooltipType}
        />
      )}

      {/* Detail Popup Modal */}
      {showPopup && popupData && (
        <PopupMap
          data={popupData}
          type={popupType}
          onClose={handleClosePopup}
          alarmStatuses={alarmStatuses}
          onToggleAlarm={handleToggleAlarm}
          isAdminMode={isAdminMode}
        />
      )}
    </div>
  );
};

export default VillageMap;
