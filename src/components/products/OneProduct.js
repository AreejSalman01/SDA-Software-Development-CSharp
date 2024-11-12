import React from "react";
import { Link } from "react-router-dom";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import "./Product.css";
import { Button } from "react-bootstrap";
import { Box, Paper } from "@mui/material";

export default function OneProduct({ product, cartList, setCartList }) {
  // console.log(product);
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

  console.log(cartList);
  return (
    <div className="card">
      <div className="wrapper">
        <Link to={`${product.productId}`}>
          <div
            className="card-img"
            // style={{ backgroundImage: `url(${product.imageUrl})` }}
          >
            <img src={product.imageUrl} alt={product.productName} />
          </div>
        </Link>
        <div className="heart">
          <FavoriteBorderOutlinedIcon fontSize="large" />
        </div>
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

          <div className="cart">
            <Button onClick={() => addToCart(product)}>Add to Cart</Button>

            {/* <ShoppingCartOutlinedIcon fontSize="large" /> */}
          </div>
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
