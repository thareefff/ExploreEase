import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { GeoSearchControl, OpenStreetMapProvider } from "leaflet-geosearch";
import L from "leaflet";
import Header from "../components/Header";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

const SearchControl = () => {
  const map = useMap();

  React.useEffect(() => {
    const provider = new OpenStreetMapProvider();
    const searchControl = new GeoSearchControl({
      provider,
      style: "bar",
      autoClose: true,
      retainZoomLevel: false,
    });
    map.addControl(searchControl);

    return () => map.removeControl(searchControl);
  }, [map]);

  return null;
};

const Map = () => {
  const [position, setPosition] = useState([51.505, -0.09]);

  return (
    <>
      <Header />
      <div
        className="min-h-screen w-full flex flex-col items-center pt-8 pb-16 px-6 relative overflow-hidden bg-no-repeat bg-cover bg-center"
        style={{ backgroundImage: "url('https://media.assettype.com/freepressjournal/2025-12-22/bha5rj4h/Aanchal-2025-12-22T161057.817.png')" }}>
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-400/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="relative z-10 text-center mb-10 max-w-2xl mx-auto pt-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-sm">Explore the World</h1>
          <p className="text-white text-base md:text-lg font-medium">Search for destinations, discover new places, and plan your next adventure on our interactive map.</p>
        </div>

        <div
          className="w-full max-w-7xl h-[70vh] relative z-10 rounded-[2rem] p-3 transition-all duration-300 hover:shadow-2xl"
          style={{
            background: "rgba(255, 255, 255, 0.6)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            boxShadow: "0 24px 64px rgba(29, 78, 216, 0.12)",
            border: "1px solid rgba(255, 255, 255, 0.8)",
          }}>
          <div className="w-full h-full rounded-3xl overflow-hidden shadow-inner border border-gray-100 relative z-0">
            <MapContainer center={position} zoom={13} scrollWheelZoom={true} className="h-full w-full">
              <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {/* Search Control */}
              <SearchControl />
              {/* Current Location Marker */}
              <Marker position={position}>
                <Popup>
                  <span className="font-extrabold text-blue-600">You are here!</span>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </div>
    </>
  );
};

export default Map;
