// OfflineTileControl.jsx
import React, { useEffect, useState } from "react";
import L from "leaflet";
import { useMap } from "react-leaflet";
import "leaflet.offline"; 

export default function OfflineTileControl() {
  const map = useMap();  
  const [progress, setProgress] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!map) return;

    const tileLayerOffline = L.tileLayer.offline(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors',
        subdomains: "abc",
        minZoom: 10,
        maxZoom: 16,
      }
    );

    //اضافه کردن این لایه روی Map
    tileLayerOffline.addTo(map);

    //پارامتر اول: لایه‌ای که قرار است کاشی‌های آن ذخیره شوند (tileLayerOffline)
    const controlSaveTiles = L.control.savetiles(tileLayerOffline, {
      zoomlevels: [ 13, 14, 15, 16],

      confirm(layer, succescallback) {
        if (window.confirm(`دانلود ${layer._tilesforSave.length} کاشی؟`)) {
          succescallback(); //تابع کتابخانه برای شروع دانلود کاشی‌ها
        }
      },

      confirmRemoval(layer, successCallback) {
        if (window.confirm("پاک کردن همه کاشی‌ها؟")) {
          successCallback();
        }
      },
      saveText: "<span title='دانلود نقشه'>💾</span>",
      rmText: "<span title='حذف نقشه'>♻️</span>",
    });

    //دکمه‌های Save و Remove را روی نقشه اضافه می‌کند.
    
    controlSaveTiles.addTo(map);

    //وقتی کاربر دانلود کاشی‌ها را شروع می‌کند، این رویداد اجرا می‌شود. => "savestart"
    let prog = 0;
    tileLayerOffline.on("savestart", (e) => {
      prog = 0;
      setTotal(e._tilesforSave.length);
    });

    //وقتی هر کاشی به پایان دانلود رسید، این event اجرا می‌شود. => "savetileend"
    tileLayerOffline.on("savetileend", () => {
      prog += 1;
      setProgress(prog);
    });

    //وقتی کامپوننت React از DOM حذف شد (unmount)، این تابع cleanup اجرا می‌شود تا منابع آزاد شوند و کنترل و لایه روی Map پاک شود.
    return () => {
      tileLayerOffline.remove();
      controlSaveTiles.remove();
    };

  }, [map]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 10,
        left: 30,
        zIndex: 1000,
        fontSize: 20,
        backgroundColor: "#F4F4F4",
        padding:5, 
        borderRadius:'5px',
        boxShadow: `0  0  15px 5px rgba(0, 0, 0, 0.2)`,
      }}
    >
      <p style={{marginBottom:'0px',}}>
          تعداد کاشی های دانلود شده: {progress}/{total}
      </p>
    </div>
  );
}
