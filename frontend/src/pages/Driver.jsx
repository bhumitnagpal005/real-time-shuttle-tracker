import { useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function Driver() {

  useEffect(() => {

    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {

        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        console.log("Sending:", latitude, longitude);

        socket.emit("sendLocation", {
          lat: latitude,
          lng: longitude
        });

      },
      (error) => {
        console.error(error);
      },
      {
        enableHighAccuracy: true
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);

  }, []);

  return (
    <div className="dashboard">
      <div className="card">
        <h2>Driver Broadcasting Live Location...</h2>
      </div>
    </div>
  );
}

export default Driver;
