import { useState, useEffect } from "react";

export default function MotionPermissionButton() {
  const [needsPermission, setNeedsPermission] = useState(false);
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    if (
      typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission === "function"
    ) {
      setNeedsPermission(true);
    }
  }, []);

  const handleRequestPermission = async () => {
    try {
      const response = await DeviceOrientationEvent.requestPermission();
      if (response === "granted") {
        setGranted(true);
        setNeedsPermission(false);
      }
    } catch (err) {
      console.log("Motion permission denied or unavailable");
      setNeedsPermission(false);
    }
  };

  if (!needsPermission || granted) return null;

  return (
    <button
      onClick={handleRequestPermission}
      style={{
        position: "fixed",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 100,
        backgroundColor: "#00FF88",
        color: "#050806",
        fontWeight: 600,
        padding: "10px 20px",
        borderRadius: "9999px",
        border: "none",
        fontSize: "14px",
        fontFamily: "'Space Grotesk', sans-serif",
      }}
    >
      Enable Motion Effect
    </button>
  );
}