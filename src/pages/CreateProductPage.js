import React from "react";
import ProductForm from "../components/Dashboard/ProductForm";

export default function CreateProductPage({setBarOpen,
                  setSnackBarMessage,
                  setSseverity}) {


  return (
    <div>
      <ProductForm
        setBarOpen={setBarOpen}
        setSnackBarMessage={setSnackBarMessage}
        setSseverity={setSseverity}
      />
    </div>
  );
}
