import React from "react";

import Home from "../components/home/Home";
export default function HomePage({theme, setBrand}) {
  return (
    <div>
      <Home theme={theme} />
    </div>
  );
}
