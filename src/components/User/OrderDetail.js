import React from "react";

export default function OrderDetail({ item }) {
  return (
    <div>
      <p>{item.quantity}</p>
      <img style={{Width: 100, height: 100}} src={item.product.imageUrl} />
      <p>{item.product.productName}</p>
      <p>{item.product.color}</p>
      <p>{item.product.price}</p>
    </div>
  );
}
