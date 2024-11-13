import React from "react";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";

import "./SearchBar.css";

export default function SearchBar({ setSearchTerm }) {
  function onChangeHandler(event) {
    setSearchTerm(event.target.value);
  }
  return (
    <div className="searchBar">
      <TextField
        id="standard-basic"
        placeholder="Search Products"
        // variant="outlined"
        onChange={onChangeHandler}
        size="Normal"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "80px",
          },
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          },
        }}
      />
    </div>
  );
}
