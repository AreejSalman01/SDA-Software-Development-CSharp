import React from "react";

export default function ProductDetail({ product }) {
  console.log(product);
  return (
    <div>
      <img src={product.imageUrl} />
      <div>
        <p>{product.description}</p>
        <p>{product.color}</p>
        <p>{product.network}</p>
        <p>{product.operatingSystem}</p>
        <p>{product.screenSize}</p>
        <p>{product.storageCapacity}</p>
        <p>{product.price}</p>
      </div>
    </div>
  );
}
