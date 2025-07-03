// src/pages/NotFound.jsx

import React from "react";

const NotFound = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-background text-foreground">
      <div className="text-center">
        <h1 className="text-6xl font-bold">404</h1>
        <p className="text-xl mt-4">Page Not Found</p>
      </div>
    </div>
  );
};

export default NotFound;
