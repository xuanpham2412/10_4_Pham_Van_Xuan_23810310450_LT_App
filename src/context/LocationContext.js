import React, { createContext, useState } from "react";

export const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  // Đặt giá trị mặc định lúc mới mở app
  const [userLocation, setUserLocation] = useState("Dhaka, Banasree");

  return (
    <LocationContext.Provider value={{ userLocation, setUserLocation }}>
      {children}
    </LocationContext.Provider>
  );
};
