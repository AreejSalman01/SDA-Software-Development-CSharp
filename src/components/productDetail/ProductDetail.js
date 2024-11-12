import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

import "./ProductDetail.css";
import { Button } from "@mui/material";
export default function ProductDetail({ product, cartList, setCartList }) {
  function addToCart(product) {
    const isIncluded = cartList.some(
      (item) => item.productId === product.productId
    );
    if (!isIncluded) {
      const newCartList = [...cartList, { ...product, quantity: 1 }];
      setCartList(newCartList);
      localStorage.setItem("cart", JSON.stringify(newCartList));
    }
  }
  console.log(product);
  return (
    <div>
      <div className="detail-section">
        <div className="image-detail">
          <img src={product.imageUrl} />
        </div>
        <div className="product-spacifications">
          <h3>{product.productName}</h3>
          <h4 style={{ color: "#000B58" }}>{product.price}</h4>
          <Button variant="contained" onClick={() => addToCart(product)}>
            Add to Cart
          </Button>
          <Button variant="contained">Add to Favorite</Button>
        </div>
      </div>
      <div>
        <TableContainer component={Paper}>
          <Table
            sx={{ maxWidth: 466, marginLeft: "10%", marginTop: "5%" }}
            aria-label="simple table"
          >
            <h1 style={{ width: "200%" }}>Product Spacification</h1>
            <TableBody>
              <TableRow
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell align="left">Color</TableCell>
                <TableCell align="left">{product.color}</TableCell>
              </TableRow>

              <TableRow
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell align="left">Network</TableCell>
                <TableCell align="left">{product.network}</TableCell>
              </TableRow>

              <TableRow
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell align="left">Operating System</TableCell>
                <TableCell align="left">{product.operatingSystem}</TableCell>
              </TableRow>

              <TableRow
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell align="left">Screen Size</TableCell>
                <TableCell align="left">{product.screenSize}</TableCell>
              </TableRow>

              <TableRow
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell align="left">Storage Capacity</TableCell>
                <TableCell align="left">{product.storageCapacity}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        {/* <p>{product.color}</p>
        <p>{product.network}</p>
        <p>{product.operatingSystem}</p>
        <p>{product.screenSize}</p>
        <p>{product.storageCapacity}</p> */}
      </div>
    </div>
  );
}
