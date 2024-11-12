import React from "react";

import "./Hero.css";
import ImageSlider from "./ImageSlider.js"
import huawei from "../../Images/pura70-ultra.jpg"
import  apple  from "../../Images/camera_control.jpg"
import samsung from "../../Images/galaxy-z-fold6.jpg"

export default function Hero() {
  const slides = [
    {
      url: "https://res.cloudinary.com/dgia3bbsa/image/upload/v1731326616/Group_14_1_xmu4gs.png",
      title: "huawei",
    },
    {
      url: "https://res.cloudinary.com/dgia3bbsa/image/upload/v1731326189/Group_13_rrtj0t.png",
      title: "Aaple",
    },
    {
      url: "https://res.cloudinary.com/dgia3bbsa/image/upload/v1731326211/Group_12_1_uulbi3.png",
      title: "samsung",
    },
  ];
  const containerStyles = {
    width: "100%",
    height: "600px",
    margin: "0 auto",
  };
  return (
    <div style={{marginTop: "10px"}}>
      <div style={containerStyles}>
        <ImageSlider slides={slides} />
      </div>
    </div>
  );
}
