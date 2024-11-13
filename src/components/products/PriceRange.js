import React from "react";
import TextField from "@mui/material/TextField";

export default function PriceRange({ setMinPrice, setMaxPrice }) {
  function onChangeMinPrice(event) {
    setMinPrice(event.target.value);
  }
  function onChangeMaxPrice(event) {
    setMaxPrice(event.target.value);
  }
  return (
    <div>
      <TextField
        id="outlined-number"
        label="Min Price"
        type="number"
        variant="outlined"
        onChange={onChangeMinPrice}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "80px",
          },
        }}
      />

      <TextField
        id="outlined-number"
        label="Max Price"
        type="number"
        variant="outlined"
        onChange={onChangeMaxPrice}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "80px",
            marginLeft: 1
          },
        }}
      />
    </div>
  );
}
