import React, { createContext } from "react";
export const ApiDataContext = createContext();
export default function ApiDataProvider({ children }) {
  return (
    <ApiDataContext.Provider value={{ card1, card2, card3, cards }}>
      {children}
    </ApiDataContext.Provider>
  );
}