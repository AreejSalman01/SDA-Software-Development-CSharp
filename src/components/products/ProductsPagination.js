import React from "react";
import Pagination from "@mui/material/Pagination";

export default function ProductsPagination({
  productsCount,
  page,
  handlePageChange,
  limit,
}) {
  const numberOfPages = Math.ceil(productsCount / limit); //Number of pages depends on the limit and number of products
  // console.log(numberOfPages);
  return (
    <div>
      <Pagination
        count={numberOfPages}
        page={page}
        onChange={handlePageChange}
      />
      {/* page ==> we use it to fetch data using url so its state is in App.js */}
    </div>
  );
}
