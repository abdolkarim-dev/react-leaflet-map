import {
  MapContainer,
  TileLayer,
  Popup,
  Marker,
  Polygon,
  useMap,
  Tooltip,
  FeatureGroup,
  ZoomControl,
} from "react-leaflet";
import React, { useEffect, useState, useRef } from "react";
import L, { rectangle } from "leaflet";
import Fullscreen from "./Components/Fullscreen";
import IconeLeaflet from "./IconeLeaflet";
import { Container, Dropdown } from "react-bootstrap";
import { dataPosittion } from "./DataLocation";
import { map } from "leaflet";
import { CiTextAlignCenter } from "react-icons/ci";
import Drag from "../Drag/MyDraggable";
import "./Map.css";
import OfflineTileControl from "./Components/OfflineTileControl";
import "leaflet.offline";
import Draw from "./Components/Draw";




export default function Map({OnShowPlygon}) {
  // console.log(OnShowPlygon);
  
   
  const featureGroupRef = useRef();
  const [isFull, setIsFull] = useState(false);

  const [markerPosition, setMarkerPosition] = useState([
    29.618084580698646, 52.531733011471644,
  ]);

  const ShowPolygon = ()=>{

  }
  const FlyHandler = ({ position }) => {
    const map = useMap();

    useEffect(() => {
      if (position) {
        map.flyTo(position, 13);
      }
    }, [position, map]);

    return null;
  };

  function ResizeHandler({ isFull }) {
    const map = useMap();
    useEffect(() => {
      setTimeout(() => {
        map.invalidateSize();
      }, 300);
    }, [isFull, map]);
    return null;
  }

  return (
    <Container>
      <Fullscreen onFullScreenChange={setIsFull}>
        <div className={isFull ? "fullScreenMap" : "screenMap"}>
          <MapContainer
            center={[29.618084580698646, 52.531733011471644]}
            zoom={10}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright"> Abdolkarim  </a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {markerPosition && (
              <Marker position={markerPosition}>
                <Tooltip>
                  <p>
                    {dataPosittion.find(
                      (pos) =>
                        pos.lat === markerPosition[0] &&
                        pos.lng === markerPosition[1]
                    )?.name || " شهر عشق "}
                  </p>
                </Tooltip>
              </Marker>
            )}
             <FeatureGroup
              style={{ TextAlign: "center" }}
              pathOptions={{ color: "purple" }}
            > 
              <Popup>
                <div style={{ textAlign: "center" }}>
                  <h2>اتصال سه نقطه</h2>
                  <h5>پل طبیعت و میدان آزادی و موزه ماشین‌ها</h5>
                </div>
              </Popup>
              <Polygon
                pathOptions={{ color: "purple" }}
                positions={dataPosittion.map((pos) => [pos.lat, pos.lng])}
              />
            </FeatureGroup>
            <ResizeHandler isFull={isFull} />
            <FlyHandler position={markerPosition} />
            <Draw  />
            <OfflineTileControl />
          </MapContainer>
        </div> 
      
      </Fullscreen>
    </Container>
  );
}

{
  /* 
            <FeatureGroup
              style={{ TextAlign: "center" }}
              pathOptions={{ color: "purple" }}
            > 
              <Popup>
                <div style={{ textAlign: "center" }}>
                  <h2>اتصال سه نقطه</h2>
                  <h5>پل طبیعت و میدان آزادی و موزه ماشین‌ها</h5>
                </div>
              </Popup>
              <Polygon
                pathOptions={{ color: "purple" }}
                positions={dataPosittion.map((pos) => [pos.lat, pos.lng])}
              />
            </FeatureGroup> */
}

// --------------------------------------
{
  /* <Dropdown className="mt-5 text-end">
        <Dropdown.Toggle variant="primary" id="dropdown-basic">
          لطفا مکان مورد نظر را انتخاب کنید
        </Dropdown.Toggle>

        <Dropdown.Menu className="text-end">
          {dataPosittion.map((pos) => (
            <Dropdown.Item
              onClick={() => setMarkerPosition([pos.lat, pos.lng])}
              key={pos.id}
            >
              {pos.name}
            </Dropdown.Item>
          ))}
          <Dropdown.Item
            onClick={() =>
              setMarkerPosition([29.618084580698646, 52.531733011471644])
            }
          > 
            برو به لوکیشن من
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown> */
}
