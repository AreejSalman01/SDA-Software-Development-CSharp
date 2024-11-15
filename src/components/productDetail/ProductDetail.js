import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import FavoriteTwoToneIcon from "@mui/icons-material/FavoriteTwoTone";
import { IconButton } from "@mui/material";
import Divider from "@mui/material/Divider";

import "./ProductDetail.css";
import { Button } from "@mui/material";
import { Tune } from "@mui/icons-material";
export default function ProductDetail({
  product,
  cartList,
  setCartList,
  wishList,
  setWishList,
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
}) {
  const [isFavorited, setIsFavorited] = useState(
    wishList.some((item) => item.productId === product.productId)
  );
  function addToCart(product) {
    const isIncluded = cartList.some(
      (item) => item.productId === product.productId
    );
    if (!isIncluded) {
      const newCartList = [...cartList, { ...product, quantity: 1 }];
      setCartList(newCartList);
      setBarOpen(true);
      setSnackBarMessage(`${product.productName} Added to the cart`);
      setSseverity("success");
      localStorage.setItem("cart", JSON.stringify(newCartList));
    }
  }

  function AddToWishList(product) {
    if (!wishList.some((item) => item.productId === product.productId)) {
      const newWishList = [...wishList, product];
      setWishList(newWishList);
      localStorage.setItem("wishlist", JSON.stringify(newWishList));
      setIsFavorited(true);
    } else {
      const newWishList = wishList.filter(
        (item) => item.productId !== product.productId
      );
      setWishList(newWishList);
      localStorage.setItem("wishlist", JSON.stringify(newWishList));
      setIsFavorited(false);
    }
    // console.log(wishList);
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
          <Button
            variant="contained"
            onClick={() => addToCart(product)}
            style={{
              borderRadius: 20,
              backgroundColor: "#000B58",
              margin: "3px",
            }}
          >
            Add to Cart
          </Button>
          {/* <Button
            variant="contained"
            onClick={() => AddToWishList(product)}
            style={{ borderRadius: 10, backgroundColor: "#000B58" }}
          >
            Add to Favorite
          </Button> */}

          <IconButton onClick={() => AddToWishList(product)}>
            <FavoriteTwoToneIcon
              fontSize="large"
              sx={{ color: isFavorited ? "red" : "black" }}
            />
          </IconButton>
        </div>
      </div>
      <div>
        <TableContainer
          sx={{
            marginTop: "5%",
            backgroundColor: "#f9fafc",
            borderTop: "1px #d1d7de solid",
          }}
          component={Paper}
        >
          <Table
            sx={{ maxWidth: 466, marginLeft: "10%", marginTop: "2%" }}
            aria-label="simple table"
          >
            <h1 style={{ marginLeft: "6px" }}>Product Information</h1>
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
