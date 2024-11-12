import React from "react";

import "./OrderDetail.css";
import { Link } from "react-router-dom";
export default function OrderDetail({ item }) {
  return (
    <div className="order-detail">
      <Link
        to={`/sproducts/${item.product.productId}`}
        style={{ textDecoration: "none", color: "black" }}
      >
        <img
          style={{ Width: 120, height: 120, marginBottom: 10 }}
          src={item.product.imageUrl}
        />
        <h5>{item.product.productName}</h5>
        <p>{item.product.color}</p>
        <p>{item.product.price}&nbsp;(SAR)</p>
        <span>Quantity: {item.quantity}</span>
      </Link>
    </div>
  );
}
