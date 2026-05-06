import { useState, useEffect } from "react";

const useDeviceInfo = () => {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getDevice = () => {
    let device;

    if (windowWidth > 0 && windowWidth <= 375) {
      device = "mobile";
    } else if (windowWidth > 375 && windowWidth <= 768) {
      device = "tablet";
    } else {
      device = "desktop";
    }

    return device;
  };

  return {
    device: getDevice(),
  };
};

function IsMobile() {
  const device = useDeviceInfo();
  const isMobile = "mobile" === device.device || "tablet" === device.device;
  return isMobile;
}

export default IsMobile;
