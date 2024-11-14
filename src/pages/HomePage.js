import React from "react";

import Home from "../components/home/Home";
import { CircularProgress } from "@mui/material";
export default function HomePage({
  theme,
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
  userProfile
}) {
  console.log(product);

  return (
    <div>
      <Home
        product={product}
        cartList={cartList}
        setCartList={setCartList}
        wishList={wishList}
        setWishList={setWishList}
        theme={theme}
        setBarOpen={setBarOpen}
        setSnackBarMessage={setSnackBarMessage}
        setSseverity={setSseverity}
        loading={loading}
        error={error}
        userProfile={userProfile}
      />
    </div>
  );
}
