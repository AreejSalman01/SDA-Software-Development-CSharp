import React from "react";
import Pagination from "@mui/material/Pagination";

export default function ProductsPagination({
  productsCount,
  page,
  handleChange,
  limit,
}) {
  const numberOfPages = Math.round(productsCount / limit); //Number of pages depends on the limit and number of products
  return (
    <div>
      <Pagination count={numberOfPages} page={page} onChange={handleChange} />
      {/* page ==> we use it to fetch data using url so its state is in App.js */}
    </div>
  );
}
