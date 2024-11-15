import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import {
  Button,
  CircularProgress,
  InputAdornment,
  TextField,
} from "@mui/material";
import axios from "axios";
import SearchIcon from "@mui/icons-material/Search";

import Row from "./ProductRow";

import { Link } from "react-router-dom";

export default function ProductsDashboard(
{  setBarOpen,
  setSnackBarMessage,
  setSseverity}
) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState(null);

const CustomTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
  },
});
  function onChangeHandler(event) {
    setSearch(event.target.value);
  }
  const url = `https://sharpers-project.onrender.com/api/v1/products?search=${search}&limit=200`;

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

  // function createHandler()
  // {
  //   navigator
  //   <CreateProductPage/>
  // }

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
        /></div>
        <Link to="/create-product" style={{marginLeft: '78%'}}>
          <Button
            // onClick={togglePop}
            //  onClick={createHandler}
            style={{
              borderRadius: 30,
              backgroundColor: "#000B58",
              color: "white",
            }}
          >
            Create New Product
          </Button>
        </Link>

      {/* {seen ? (
        <CreateProductForm
          toggle={togglePop}
          fetchProducts={fetchProducts}
          setBarOpen={setBarOpen}
          setSnackBarMessage={setSnackBarMessage}
          setSseverity={setSseverity}
        />
      ) : null} */}
      <TableContainer component={Paper}>
        <Table aria-label="collapsible table">
          <TableHead>
            <TableRow>
              <TableCell></TableCell>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Brand</TableCell>
              <TableCell>Price&nbsp;(SAR)</TableCell>
              <TableCell>Stock Quanitity</TableCell>
              <TableCell></TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <Row
                key={row.productId}
                row={row}
                fetchProducts={fetchProducts}
                setBarOpen={setBarOpen}
                setSnackBarMessage={setSnackBarMessage}
                setSseverity={setSseverity}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
