import {
  borderRadius,
  display,
  fontSize,
  height,
  positions,
} from "@mui/system";
import React, { useState } from "react";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import previousIcon from "../../Images/previous.png"
import nextIcon from "../../Images/next.png"

export default function ImageSlider({ slides }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const sliderStyle = {
    height: "100%",
    position: "relative",
  };

  const leftArrowStyle = {
    position: "absolute",
    top: "50%",
    transform: "translate(0,-50%)",
    left: "32px",
    // fontSize: "45px",
    color: "#fff",
    zIndex: 1,
    cursor: "pointer",
  };

  const rightArrowStyle = {
    position: "absolute",
    top: "50%",
    transform: "translate(0, -50%)",
    right: "32px",
    // fontSize: "45px",
    color: "#fff",
    zIndex: 1,
    cursor: "pointer",
  };

  const slideStyles = {
    width: "100%",
    height: "100%",
    borderRadius: "10px",
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundImage: `url(${slides[currentIndex].url})`,
  };

  const dotContainerStyles = {
    display: "flex",
    justifyContent: "center",
  };
  const dotStyles = {
    margin: "0 3px",
    cursor: "pointer",
    fontSize: "20px",
  };


  function goBefore() {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  }

  function goNext() {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndes = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndes);
  }

  function goToSlide(index) {
    setCurrentIndex(index);
  }

  return (
    <div style={sliderStyle}>
      <div style={leftArrowStyle} onClick={goBefore}>
        {/* ❰ */}
        <NavigateBeforeIcon color="action" fontSize="large" />
      </div>
      <div style={rightArrowStyle} onClick={goNext}>
        {/* ❱ */}
        <NavigateNextIcon color="action" fontSize="large" />
      </div>
      <div style={slideStyles}></div>

      <div style={dotContainerStyles}>
        {slides.map((slide, index) => (
          <div key={index} style={dotStyles} onClick={() => goToSlide(index)}>
            <FiberManualRecordIcon />
          </div>
        ))}
      </div>
    </div>
  );
}
