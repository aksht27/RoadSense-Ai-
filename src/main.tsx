import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Leaflet default icon fix for Vite (ensures marker images load correctly)
import L from "leaflet";
import "leaflet/dist/leaflet.css";
// @ts-ignore
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
	iconRetinaUrl: new URL("../node_modules/leaflet/dist/images/marker-icon-2x.png", import.meta.url).href,
	iconUrl: new URL("../node_modules/leaflet/dist/images/marker-icon.png", import.meta.url).href,
	shadowUrl: new URL("../node_modules/leaflet/dist/images/marker-shadow.png", import.meta.url).href,
});

createRoot(document.getElementById("root")!).render(<App />);
