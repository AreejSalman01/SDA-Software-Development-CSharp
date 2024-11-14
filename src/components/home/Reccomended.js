import React from "react";
import OneProduct from "../products/OneProduct";
import { CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";

import "./Recommended.css"
export default function Reccomended({
  cartList,
  setCartList,
  wishList,
  setWishList,
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
  product,
  loading,
  error,
}) {
  console.log(product);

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
    <div className="recommended-container">
      <h3>Reccomended Products</h3>
      <div className="recommended">
        {product.map((p) => {
          // console.log(typeof p.productId);
          return (
            <OneProduct
              key={p.productId}
              product={p}
              cartList={cartList}
              setCartList={setCartList}
              wishList={wishList}
              setWishList={setWishList}
              setBarOpen={setBarOpen}
              setSnackBarMessage={setSnackBarMessage}
              setSseverity={setSseverity}
              fromHome={true}
            />
          );
        })}
      </div>
    </div>
  );
}
