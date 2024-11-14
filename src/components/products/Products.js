import React from "react";
import CircularProgress from "@mui/material/CircularProgress";

import ProductsPagination from "./ProductsPagination";
import OneProduct from "./OneProduct";
import "./Products.css";
import { Backdrop } from "@mui/material";

export default function Products({
  loading,
  error,
  productList,
  productsCount,
  page,
  handlePageChange,
  limit,
  cartList,
  setCartList,
  wishList,
  setWishList,
  theme,
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
}) {
  if (loading) {
    return (
      <div className="load">
        <CircularProgress disableShrink />

        {/* <Backdrop
          sx={(theme) => ({ color: "#fff", zIndex: theme.zIndex.drawer + 1 })}
          open={true}
          // onClick={handleClose}
        >
          <CircularProgress color="inherit" />
        </Backdrop> */}
      </div>
    );
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  return (
    <div className="products">
      <div className="row">
        {productList.map((p) => {
          return (
            <OneProduct
              key={p.productId}
              product={p}
              cartList={cartList}
              setCartList={setCartList}
              wishList={wishList}
              setWishList={setWishList}
              theme={theme}
              setBarOpen={setBarOpen}
              setSnackBarMessage={setSnackBarMessage}
              setSseverity={setSseverity}
              fromHome={false}
            />
          );
        })}
      </div>

      <ProductsPagination
        productsCount={productsCount}
        page={page}
        handlePageChange={handlePageChange}
        limit={limit}
      />
    </div>
  );
}
