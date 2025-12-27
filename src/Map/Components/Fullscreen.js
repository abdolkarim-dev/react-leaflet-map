import { useState, useRef, useEffect } from "react";
import screenfull from "screenfull";
import "./Fullscreen.css";
import { FaExpand } from "react-icons/fa";
import { FaCompress } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
export default function FullscreenWrapper({ children, onFullScreenChange }) {
  const [isFull, setIsFull] = useState(false);
  const ref = useRef(null);

  const toggleFullscreen = () => {
    if (screenfull.isEnabled && ref.current) {
      screenfull.toggle(ref.current);
      setIsFull(!isFull);
    }
    if (!isFull) {
      toast(" از تمام صفحه خارج شدید ");
    }
  };

  // useEffect(() => {
  //   if (!screenfull.isEnabled) return;

  //   const handler = () => setIsFull(screenfull.isFullscreen);
  //   screenfull.on("change", handler);

  //   return () => screenfull.off("change", handler);
  // }, []);

  useEffect(() => {
    if (!screenfull.isEnabled) return;

    const handler = () => {
      setIsFull(screenfull.isFullscreen);
      if (onFullScreenChange) {
        onFullScreenChange(screenfull.isFullscreen); // اینا خو به والدش میگه یعنی بهش اطلاع میده
      }
    };

    screenfull.on("change", handler);

    return () => screenfull.off("change", handler);
  }, [onFullScreenChange]);

  return (
    <>
      <div ref={ref} className="fullscreen-container">
        {/* دکمه داخل خود فول‌اسکرین */}
        <button onClick={toggleFullscreen} className="btnFullscreen">
          {isFull ? <FaCompress /> : <FaExpand />}
        </button>

        {children}
      </div>
      {/* <button onClick={toggleFullscreen} className="btnFullscreen" >
        {isFull ? <FaCompress /> : <FaExpand />}
      </button>
      <div ref={ref}>{children}</div> */}
      <ToastContainer />
    </>
  );
}
