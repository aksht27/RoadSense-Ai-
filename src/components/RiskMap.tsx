import { MapContainer, TileLayer, CircleMarker, Popup, Marker } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface RiskLocation {
  name: string;
  coords: [number, number];
  riskLevel: 'high' | 'medium' | 'low';
  defectCount: number;
  defectType: string;
}

interface AccidentReport {
  name: string;
  coords: [number, number];
  severity: 'fatal' | 'serious' | 'minor';
  date: string;
  casualties: number;
  description: string;
}

const delhiLocations: RiskLocation[] = [
  { name: "Connaught Place", coords: [28.6304, 77.2177], riskLevel: "high", defectCount: 12, defectType: "Potholes" },
  { name: "Nehru Place", coords: [28.5494, 77.2501], riskLevel: "high", defectCount: 9, defectType: "Road Cracks" },
  { name: "Dwarka Sector 10", coords: [28.5921, 77.0460], riskLevel: "medium", defectCount: 7, defectType: "Surface Damage" },
  { name: "Rohini Sector 15", coords: [28.7415, 77.1025], riskLevel: "low", defectCount: 3, defectType: "Minor Cracks" },
  { name: "Vasant Kunj", coords: [28.5226, 77.1590], riskLevel: "medium", defectCount: 5, defectType: "Edge Deterioration" },
  { name: "Karol Bagh", coords: [28.6519, 77.1905], riskLevel: "high", defectCount: 11, defectType: "Potholes" },
  { name: "Saket", coords: [28.5244, 77.2066], riskLevel: "low", defectCount: 2, defectType: "Minor Issues" },
  { name: "Punjabi Bagh", coords: [28.6692, 77.1317], riskLevel: "medium", defectCount: 6, defectType: "Surface Damage" },
];

// Accident reports data
const accidentReports: AccidentReport[] = [
  { name: "Ring Road near ITO", coords: [28.6289, 77.2416], severity: "fatal", date: "2025-10-28", casualties: 2, description: "Head-on collision, poor road lighting" },
  { name: "NH-48 Dwarka", coords: [28.5850, 77.0500], severity: "serious", date: "2025-10-29", casualties: 4, description: "Multi-vehicle pileup due to pothole" },
  { name: "Outer Ring Road", coords: [28.6850, 77.2300], severity: "minor", date: "2025-10-30", casualties: 1, description: "Single vehicle accident, road debris" },
  { name: "Mehrauli-Badarpur Road", coords: [28.5100, 77.2800], severity: "serious", date: "2025-10-27", casualties: 3, description: "Bike accident due to uneven surface" },
];

const getColor = (riskLevel: string) => {
  switch (riskLevel) {
    case "high": return "#ef4444";
    case "medium": return "#f59e0b";
    case "low": return "#22c55e";
    default: return "#3b82f6";
  }
};

// Custom accident marker icons
const getAccidentIcon = (severity: string) => {
  const colors = {
    fatal: '#dc2626',
    serious: '#ea580c',
    minor: '#facc15'
  };
  
  return L.divIcon({
    html: `
      <div style="
        background-color: ${colors[severity as keyof typeof colors]};
        width: 30px;
        height: 30px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <span style="transform: rotate(45deg); font-size: 16px;">⚠️</span>
      </div>
    `,
    className: 'custom-accident-marker',
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });
};

const RiskMap = () => {
  const centerPosition: LatLngExpression = [28.6139, 77.2090];

  return (
    <MapContainer
      // @ts-ignore - react-leaflet v5 types issue
      center={centerPosition}
      zoom={11}
      style={{ height: '100%', width: '100%', borderRadius: '0.5rem' }}
      className="z-0"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {delhiLocations.map((location, idx) => (
        <CircleMarker
          key={idx}
          // @ts-ignore - react-leaflet v5 types issue
          center={location.coords}
          // @ts-ignore - react-leaflet v5 types issue
          radius={12}
          pathOptions={{
            fillColor: getColor(location.riskLevel),
            color: "#ffffff",
            weight: 2,
            opacity: 1,
            fillOpacity: 0.7,
          }}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-bold text-foreground">{location.name}</p>
              <p className="text-muted-foreground">Risk: <span className="font-semibold" style={{ color: getColor(location.riskLevel) }}>{location.riskLevel.toUpperCase()}</span></p>
              <p className="text-muted-foreground">Defects: {location.defectCount}</p>
              <p className="text-muted-foreground">Type: {location.defectType}</p>
            </div>
          </Popup>
        </CircleMarker>
      ))}
      
      {/* Accident Report Markers */}
      {accidentReports.map((accident, idx) => (
        <Marker
          key={`accident-${idx}`}
          // @ts-ignore - react-leaflet v4 types
          position={accident.coords}
          // @ts-ignore - react-leaflet v4 types
          icon={getAccidentIcon(accident.severity)}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-bold text-foreground flex items-center gap-2">
                <span>⚠️</span> {accident.name}
              </p>
              <p className="text-muted-foreground mt-1">
                <span className="font-semibold" style={{ 
                  color: accident.severity === 'fatal' ? '#dc2626' : 
                         accident.severity === 'serious' ? '#ea580c' : '#facc15' 
                }}>
                  {accident.severity.toUpperCase()}
                </span> - {accident.date}
              </p>
              <p className="text-muted-foreground">Casualties: {accident.casualties}</p>
              <p className="text-muted-foreground text-xs mt-1">{accident.description}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default RiskMap;
