import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import { Typography } from "@mui/material";

const Heatmap = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/heatmap")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  const getColor = (rsrp) => {
    if (rsrp > -80) return "green";
    if (rsrp > -100) return "orange";
    return "red";
  };

  return (
    <div>
      <Typography variant="h4" sx={{ color: "white", mb: 2 }}>
        5G Coverage Heatmap
      </Typography>

      <MapContainer
        center={[19.0760, 72.8777]}  // Mumbai demo
        zoom={11}
        style={{ height: "80vh", width: "100%" }}
      >
        <TileLayer
          attribution="OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {data.map((point, index) => (
          <CircleMarker
            key={index}
            center={[point.lat, point.lon]}
            radius={6}
            color={getColor(point.RSRP)}
          >
            <Popup>
              RSRP: {point.RSRP} dBm <br />
              SINR: {point.SINR} dB
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Heatmap;