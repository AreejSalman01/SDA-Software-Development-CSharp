import React, { useState } from "react";
import { Link } from "react-router-dom";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import "./Product.css";
import { Button, ThemeProvider } from "react-bootstrap";
import { Box, IconButton, Paper } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteTwoToneIcon from "@mui/icons-material/FavoriteTwoTone";
export default function OneProduct({
  product,
  cartList,
  setCartList,
  wishList,
  setWishList,
  theme,
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
  fromHome,
}) {
  const [isFavorited, setIsFavorited] = useState(
    wishList.some((item) => item.productId === product.productId)
  );

  // console.log(product);
  function addToCart(product) {
    const isIncluded = cartList.some(
      (item) => item.productId === product.productId
    );
    if (!isIncluded) {
      const newCartList = [...cartList, { ...product, quantity: 1 }];
      setCartList(newCartList);
      localStorage.setItem("cart", JSON.stringify(newCartList));
      setBarOpen(true);
      setSnackBarMessage(`${product.productName} Added to the cart`);
      setSseverity("success");
    }
  }

  function AddToWishList(product) {
    if (!wishList.some((item) => item.productId === product.productId)) {
      const newWishList = [...wishList, product];
      setWishList(newWishList);
      localStorage.setItem("wishlist", JSON.stringify(newWishList));
      setIsFavorited(true);
      // console.log(true);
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

  console.log(cartList);
  return (
    <div className="card">
      <div className="wrapper">
        <Link
          to={
            fromHome ? `/products/${product.productId}` : `${product.productId}`
          }
        >
          <div
            className="card-img"
            // style={{ backgroundImage: `url(${product.imageUrl})` }}
          >
            <img src={product.imageUrl} alt={product.productName} />
          </div>
        </Link>
        {/* <div className="heart">
          <IconButton onClick={() => AddToWishList(product)}>
            <FavoriteTwoToneIcon
              // fontSize="large"
              sx={{ color: isFavorited ? "red" : "black" }}
            />
          </IconButton>
        </div> */}
        <div className="cardInfo">
          <Link
            to={`${product.productId}`}
            style={{
              textDecoration: "none",
              color: "#444444",
            }}
          >
            <h5>{product.productName}</h5>
            <p>{product.price}&nbsp;(SAR)</p>{" "}
          </Link>
          <ThemeProvider theme={theme}>
            <div className="cart">
              <Button
                onClick={() => addToCart(product)}
                color="blue"
                style={{
                  borderRadius: 20,
                  backgroundColor: "#000B58",
                  border: 0,
                }}
              >
                Add to Cart
              </Button>

              {/* <ShoppingCartOutlinedIcon fontSize="large" /> */}
            </div>
          </ThemeProvider>
        </div>
        {/* <p className="product-info">{product.productName}</p>
            <p className="product-info" id="price">
              {product.price}
            </p> */}
      </div>
      {/* <Button onClick={() => addToCart(product)}>Add to Cart</Button> */}
    </div>
  );
}
