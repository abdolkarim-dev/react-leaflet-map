import React, { useState } from "react";
import { Popup, Marker, useMapEvents } from "react-leaflet";
import IconeLeaflet from "./IconeLeaflet";
import "leaflet/dist/leaflet.css";


function LocationMarker() {
  const [position, setPosition] = useState([29.618084580698646, 52.531733011471644]);
  const map = useMapEvents({
    click() {
      map.flyTo(position, map.getZoom());
    },
  });
  
  return position === null ? null : (
    <Marker position={position}>
      <Popup> لوکیشن من </Popup>
    </Marker>
  );
}
export default LocationMarker;
