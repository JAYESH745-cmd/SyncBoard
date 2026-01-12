import React from "react";
import { createContext, useState } from "react";

import axios from 'axios';
import {toast, ToastContainer } from "react-toastify";

export const Appcontext = createContext();

const AppcontextProvider = ({ children }) => {
    const backendURL=import.meta.env.VITE_BACKEND_URL;
    


  const value = {
    backendURL
  };

  return (
    <Appcontext.Provider value={value}>
      {children}
    </Appcontext.Provider>
  );
};

export default AppcontextProvider;
