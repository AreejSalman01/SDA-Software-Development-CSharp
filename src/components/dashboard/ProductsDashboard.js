import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import {
  Button,
  CircularProgress,
  InputAdornment,
  TextField,
} from "@mui/material";
import axios from "axios";
import SearchIcon from "@mui/icons-material/Search";

import Row from "./ProductRow";
import CreateProductForm from "./CreateProductForm";


export default function ProductsDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState(null);

  //Create product form
  const [seen, setSeen] = useState(false);

  function togglePop() {
    setSeen(!seen);
  }

  function onChangeHandler(event) {
    setSearch(event.target.value);
  }
  const url = `http://localhost:5053/api/v1/products?search=${search}&limit=200`;

  function fetchProducts() {
    axios
      .get(url)
      .then((response) => {
        setLoading(false);
        setRows(response.data.products);
        // console.log(response.data.products);
        // console.log(response);
      }) //successfull fetch
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchProducts();
  }, [url]);

  if (loading) {
    return (
      <div className="load">
        <CircularProgress disableShrink />
      </div>
    );
  }

  if (error) {
    return <div>{error.message}</div>;
  }
  return (
    <div>
      <div className="searchBar">
        <TextField
          id="standard-basic"
          placeholder="Search Products"
          // variant="outlined"
          onChange={onChangeHandler}
          size="Normal"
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
      <Button onClick={togglePop}>Create New Product</Button>
      {seen ? <CreateProductForm toggle={togglePop} fetchProducts ={fetchProducts}/> : null}
      <TableContainer component={Paper}>
        <Table aria-label="collapsible table">
          <TableHead>
            <TableRow>
              <TableCell />
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Brand</TableCell>
              <TableCell>Price&nbsp;(SAR)</TableCell>
              <TableCell>Strock Quanitity</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <Row
                key={row.productId}
                row={row}
                fetchProducts={fetchProducts}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
