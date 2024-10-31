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
  handleChange,
  limit,
  setSearchTerm,
  setMinPrice,
  setMaxPrice,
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
        handleChange={handleChange}
        limit={limit}
      />
    </div>
  );
}
