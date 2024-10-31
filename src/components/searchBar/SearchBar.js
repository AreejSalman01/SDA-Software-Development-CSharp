import React from "react";
import TextField from "@mui/material/TextField";

import "./SearchBar.css";

export default function SearchBar({ setSearchTerm }) {
  function onChangeHandler(event) {
    setSearchTerm(event.target.value);
  }
  return (
    <div className="searchBar">
      <TextField
        id="standard-basic"
        label="Search by product name"
        variant="standard"
        onChange={onChangeHandler}
        size="Normal"
      />
    </div>
  );
}
