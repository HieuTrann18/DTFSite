import React, { createContext, useEffect, useState } from "react";

export const LayoutContext = createContext();

const LayoutProvider = ({ children }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 844);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 844);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <LayoutContext.Provider value={{ isMobile }}>
      {children}
    </LayoutContext.Provider>
  );
};

export default LayoutProvider;
