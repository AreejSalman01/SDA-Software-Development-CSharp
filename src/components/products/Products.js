import React from "react";
import CircularProgress from "@mui/material/CircularProgress";

import ProductsPagination from "./ProductsPagination";
import OneProduct from "./OneProduct";
import "./Products.css";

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
}) {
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
      <div className="products">
        {productList.map((p) => {
          return (
            <OneProduct
              key={p.productId}
              product={p}
              cartList={cartList}
              setCartList={setCartList}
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
