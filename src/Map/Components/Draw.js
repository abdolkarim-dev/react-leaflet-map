import React, { useState } from "react";
import { EditControl } from "react-leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";
import { FeatureGroup } from "react-leaflet";
import IconeLeaflet from "./../IconeLeaflet";
import "./Draw.css";
export default function Draw() {
  const [mapLayers, setMapLayers] = useState([]);
  const _onCreate = (e) => {
    const { layerType, layer } = e;
    if (layerType === "polygon") {
      const { _leaflet_id } = layer;
      setMapLayers((layers) => [
        ...layers,
        { id: _leaflet_id, latlngs: layer.getLatLngs()[0] },
      ]);
    }
  };
  if(mapLayers){
      console.log(JSON.stringify(mapLayers, 0, 2)); 
  }

  const _onEditor = (e) => {
    console.log(e);
  };
  const _onDelete = (e) => {
    console.log(e);
  };

  return (
    <FeatureGroup>
      <EditControl
        position="bottomright"
        onCreated={_onCreate}
        onEdited={_onEditor}
        onDeleted={_onDelete}
        draw={{
          rectangle: true,
          polygon: true,
          circle: true,
          circlemarker: true,
          marker: true,
        }}
      />
      {/* <pre className="text-left">{JSON.stringify(mapLayers,0,2)}</pre> */}
    </FeatureGroup>
  );
}
