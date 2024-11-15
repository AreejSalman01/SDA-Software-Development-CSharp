import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import CircularProgress from "@mui/material/CircularProgress";

import ProductDetail from "../components/productDetail/ProductDetail";

export default function ProductDetailPage({
  cartList,
  setCartList,
  wishList,
  setWishList,
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
}) {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const productUrl =
    "https://sharpers-project.onrender.com/api/v1/products/" + productId;
  useEffect(() => {
    function fetchData() {
      axios
        .get(productUrl)
        .then((response) => {
          console.log(response);
          setProduct(response.data);
          setLoading(false);
        }) //successfull fetch
        .catch((error) => {
          setError(error);
          setLoading(false);
        });
    }
    fetchData();
  }, [productUrl]);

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
      <ProductDetail
        product={product}
        cartList={cartList}
        setCartList={setCartList}
        wishList={wishList}
        setWishList={setWishList}
        setBarOpen={setBarOpen}
        setSnackBarMessage={setSnackBarMessage}
        setSseverity={setSseverity}
      />
    </div>
  );
}
