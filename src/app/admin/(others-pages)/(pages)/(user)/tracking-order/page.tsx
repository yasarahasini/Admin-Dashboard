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
  <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90 mb-6">
    Pick up the Parcel
  </h2>

  <div className="mx-auto max-w-[--breakpoint-2xl] p-4 md:p-6">
    <div className="flex flex-col md:flex-row bg-white p-5 rounded-lg border gap-6">
      
  
      <div className="flex flex-col items-center md:items-start md:w-40">
       
        <div className="flex items-center mb-6">
          <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center">
            <FiCheckCircle />
          </div>
          <span className="ml-3 text-gray-800 font-medium">Order Confirmed</span>
        </div>
  
        <div className="flex items-center mb-6">
          <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center">
            <FiCheckCircle />
          </div>
          <span className="ml-3 text-gray-800 font-medium">Preparing your order</span>
        </div>
   
        <div className="flex items-center mb-6">
          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
            <FiTruck />
          </div>
          <span className="ml-3 text-blue-600 font-medium">Driver is on the way</span>
        </div>
  
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gray-300 text-white rounded-full flex items-center justify-center">
            <FiPackage />
          </div>
          <span className="ml-3 text-gray-400">Arrival</span>
        </div>
      </div>

     
      <div className="flex-1 flex flex-col md:flex-row gap- justify-end">
 

        <div className="w-64 h-64 rounded-2xl overflow-hidden flex-shrink-0 justify-end">
          <Image
            src="/images/order.jpeg"
            alt="order image"
            width={320}
            height={320}
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </div>


  </div>
</div>


        <div>
    <div style={{ display: "flex", height: "70vh" }}>
   
    

  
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

   <div
      style={{
        width: "320px",
        padding: "20px",
        background: "#f9f9f9",
        borderRight: "1px solid #ddd",
      }}
    >
      <h2 style={{ marginBottom: "10px" }}>Details</h2>

      <div className="flex justify-between font-medium text-gray-700 mb-2">
        <span>Food Type</span>
        <span>Quantity</span>
        <span>Price</span>
      </div>

      <div className="flex justify-between mb-1">
        <span>Burger</span>
        <span>2</span>
        <span>Rs.700</span>
      </div>
      <div className="flex justify-between mb-1">
        <span>Noodles</span>
        <span>1</span>
        <span>Rs.200</span>
      </div>
      <div className="flex justify-between mb-1">
        <span>Pizza</span>
        <span>2</span>
        <span>Rs.2,500</span>
      </div>
      <div className="flex justify-between mb-1">
        <span>Crispy</span>
        <span>3</span>
        <span>Rs.1,100</span>
      </div>

      <div className="flex justify-between font-semibold border-t border-gray-300 pt-2 mt-2">
        <span>Total</span>
        <span></span>
        <span>Rs.4,600</span>
      </div>
    </div>
      </div>



    </div>
     
    </div>
    </div>
  );
};

export default MapPage;
