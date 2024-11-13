import React from "react";

import Products from "../components/products/Products";
import SearchBar from "../components/searchBar/SearchBar";
import PriceRange from "../components/products/PriceRange";
import "./ProductsPage.css";
export default function ProductPage({
  loading,
  error,
  productList,
  productsCount,
  page,
  handlePageChange,
  limit,
  setSearchTerm,
  setMinPrice,
  setMaxPrice,
  cartList,
  setCartList,
  wishList,
  setWishList,
  theme,
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
}) {
  return (
    <div>
      <div className="search-utils">
        <SearchBar setSearchTerm={setSearchTerm} />
        <PriceRange setMinPrice={setMinPrice} setMaxPrice={setMaxPrice} />
      </div>
      <Products
        loading={loading}
        error={error}
        productList={productList}
        productsCount={productsCount}
        page={page}
        handlePageChange={handlePageChange}
        limit={limit}
        cartList={cartList}
        setCartList={setCartList}
        wishList={wishList}
        setWishList={setWishList}
        theme={theme}
        setBarOpen={setBarOpen}
        setSnackBarMessage={setSnackBarMessage}
        setSseverity={setSseverity}
      />
    </div>
  );
}
