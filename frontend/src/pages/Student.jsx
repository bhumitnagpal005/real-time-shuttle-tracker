import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const socket = io("http://localhost:5000");

function Student() {
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const mapInstance = useRef(null);

  const [capacity, setCapacity] = useState(null);

  useEffect(() => {

    const map = L.map(mapRef.current).setView([28.6139, 77.2090], 12);
    mapInstance.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    markerRef.current = L.marker([28.6139, 77.2090]).addTo(map);

    let animationFrame;

    socket.on("receiveLocation", (data) => {

      const start = markerRef.current.getLatLng();
      const end = L.latLng(data.lat, data.lng);

      const duration = 1500;
      const startTime = performance.now();

      function animate(time) {
        const progress = Math.min((time - startTime) / duration, 1);

        const lat = start.lat + (end.lat - start.lat) * progress;
        const lng = start.lng + (end.lng - start.lng) * progress;

        markerRef.current.setLatLng([lat, lng]);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      }

      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(animate);

      mapInstance.current.setView([data.lat, data.lng], 15);
    });

    socket.on("capacityUpdate", (data) => {
      setCapacity(data);
    });

    return () => {
      map.remove();
      socket.off("receiveLocation");
      socket.off("capacityUpdate");
      cancelAnimationFrame(animationFrame);
    };

  }, []);

  return (
    <div className="dashboard">

      {/* Map Card */}
      <div className="card">
        <h2>🚍 Live Shuttle Tracking</h2>
        <div
          ref={mapRef}
          style={{
            height: "500px",
            width: "100%",
            borderRadius: "20px",
            marginTop: "20px"
          }}
        />
      </div>

      {/* Passenger Card */}
      <div className="card passenger-card">

        <h2>Passenger Management</h2>

        <div className="passenger-count">
          {capacity ? (
            <>
              <span className="big-number">
                {capacity.current}
              </span>
              <span className="slash">
                / {capacity.max}
              </span>
            </>
          ) : (
            "Loading..."
          )}
        </div>

        {capacity && (
          <>
            <div className="progress-container">
              <div
                className="progress-bar"
                style={{
                  width: `${(capacity.current / capacity.max) * 100}%`
                }}
              />
            </div>

            <div className="button-group">
              <button
                className="btn board-btn"
                onClick={() => socket.emit("boardShuttle")}
              >
                + Board
              </button>

              <button
                className="btn leave-btn"
                onClick={() => socket.emit("leaveShuttle")}
              >
                − Leave
              </button>
            </div>

            {capacity.current === capacity.max && (
              <div className="full-warning">
                🚨 Shuttle Full
              </div>
            )}
          </>
        )}

      </div>

    </div>
  );
}

export default Student;
