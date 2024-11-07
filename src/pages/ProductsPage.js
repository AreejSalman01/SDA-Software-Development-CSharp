import React from "react";

import Products from "../components/products/Products";
import SearchBar from "../components/searchBar/SearchBar";
import PriceRange from "../components/products/PriceRange";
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
}) {
  return (
    <div>
      <SearchBar setSearchTerm={setSearchTerm} />
      <PriceRange setMinPrice={setMinPrice} setMaxPrice={setMaxPrice} />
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
      />
    </div>
  );
}
