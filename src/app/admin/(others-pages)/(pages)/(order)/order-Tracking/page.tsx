"use client";

import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import Image from "next/image";
import { FiTruck, FiPackage, FiCheckCircle } from "react-icons/fi";

delete (L.Icon.Default as any).prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface DeliveryPoint {
  name: string;
  coords: [number, number];
}

const MapPage = () => {
  const [currentPos, setCurrentPos] = useState<[number, number] | null>(null);
  const [deliveryPoints, setDeliveryPoints] = useState<DeliveryPoint[]>([
    { name: "Jaffna", coords: [9.6615, 80.0255] },
    { name: "Colombo", coords: [6.9271, 79.8612] },
  ]);
  const [placeName, setPlaceName] = useState("");
  const [routeCoords, setRouteCoords] = useState<[number, number][]>([]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setCurrentPos([position.coords.latitude, position.coords.longitude]);
      });
    }
  }, []);


  const fetchRoute = async (points: [number, number][]) => {
    if (points.length < 2) return;
    const coordsStr = points
      .map(([lat, lon]) => `${lon},${lat}`)
      .join(";");
    const url = `https://router.project-osrm.org/route/v1/driving/${coordsStr}?overview=full&geometries=geojson`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0].geometry.coordinates.map(
          ([lon, lat]: [number, number]) => [lat, lon]
        );
        setRouteCoords(route);
      }
    } catch (err) {
      console.error("Error fetching route:", err);
    }
  };


  const handleAddPlace = async () => {
    if (!placeName.trim()) return;
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          placeName
        )}`
      );
      const data = await response.json();
      if (data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);
        const newPoint: DeliveryPoint = { name: placeName, coords: [lat, lon] };
        const updated = [...deliveryPoints, newPoint];
        setDeliveryPoints(updated);
        setPlaceName("");

 
        if (currentPos) {
          fetchRoute([currentPos, ...updated.map((p) => p.coords)]);
        }
      } else {
        alert("Location not found! Try another name.");
      }
    } catch (err) {
      console.error("Error fetching location:", err);
      alert("Error fetching location data.");
    }
  };


  useEffect(() => {
    if (currentPos) {
      fetchRoute([currentPos, ...deliveryPoints.map((p) => p.coords)]);
    }
  }, [currentPos]);

  if (!currentPos) return <div>Loading map...</div>;

  return (
    <div>
     <div className="text-gray-400 dark:text-white/90 mb-4">
  <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
Add Riders
  </h2>
</div>

        <div>
    <div style={{ display: "flex", height: "70vh" }}>
   
      <div
        style={{
          width: "320px",
          padding: "20px",
          background: "#f9f9f9",
          borderRight: "1px solid #ddd",
        }}
      >
        <h2 style={{ marginBottom: "10px" }}>Delivery Route</h2>

        <input
          type="text"
          value={placeName}
          onChange={(e) => setPlaceName(e.target.value)}
          placeholder="Enter location name..."
          style={{
            width: "100%",
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            marginBottom: "8px",
          }}
        />
        <button
          onClick={handleAddPlace}
          style={{
            width: "100%",
            padding: "8px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Add Location
        </button>

        <ul style={{ marginTop: "10px" }}>
          {deliveryPoints.map((d, i) => (
            <li key={i}>
              <b>{d.name}</b>: {d.coords[0].toFixed(3)}, {d.coords[1].toFixed(3)}
            </li>
          ))}
        </ul>
      </div>

  
      <div style={{ flex: 1 }}>
        <MapContainer
          center={currentPos}
          zoom={7}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />

      
          <Marker position={currentPos}>
            <Popup>Your current location</Popup>
          </Marker>

    
          {deliveryPoints.map((point, idx) => (
            <Marker key={idx} position={point.coords}>
              <Popup>{point.name}</Popup>
            </Marker>
          ))}

      
          {routeCoords.length > 0 && (
            <Polyline positions={routeCoords} color="red" weight={4} />
          )}
        </MapContainer>
      </div>
    </div>
      <div className="mx-auto max-w-[--breakpoint-2xl] p-4 pb-20 md:p-6 md:pb-6">
     <div className="flex items-start justify-between bg-white p-5 rounded-lg border">
 
  <div>
    <h2 className="text-lg font-semibold mb-2">Order: 1234</h2>
    <p className="text-gray-700">
      Customer: <span className="font-medium">Kasun Perera</span>
    </p>
    <p className="text-gray-700">
      Phone: <span className="font-medium">071 ******</span>
    </p>
    <p className="text-gray-700">
      Address: <span className="font-medium">No 25, Main Street, Kandy</span>
    </p>
    <p className="text-gray-700">
      Amount:{" "}
      <span className="font-semibold text-green-600">LKR 2,450.00</span>
    </p>
    <p className="text-gray-700">
      Payment: <span className="font-medium">Cash on Delivery</span>
    </p>
  </div>


  <div className="ml-6">
    <div className="w-80 h-80 rounded-2*1 flex items-center justify-center text-gray-100">
        <Image src="/images/order.jpeg"
     alt="order image"
     width={320}
     height={400}
     className="object-cover w-full h-full"/>
    </div>
  </div>
</div>
<div>
      <div className="flex flex-wrap gap-4 justify-center md:justify-start">
  <button className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
    <FiTruck />
    Start Delivery
  </button>

  <button className="flex items-center gap-2 px-5 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
    <FiPackage />
    Mark as Picked Up
  </button>

  <button className="flex items-center gap-2 px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
    <FiCheckCircle />
    Mark as Delivered
  </button>
</div>
       </div>
        </div>
    </div>
    </div>
  );
};

export default MapPage;
