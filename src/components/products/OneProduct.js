import React from "react";
import { Link } from "react-router-dom";

import "./Product.css";

export default function OneProduct({ product }) {
  console.log(product);
  return (
    <Link to={`${product.productId}`}>
      <div className="product">
        <img src={product.imageUrl} alt={product.productName} />
        <p className="product-info">{product.productName}</p>
        <p className="product-info" id="price">
          {product.price} $
        </p>
      </div>
    </Link>
  );
}
