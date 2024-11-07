import React from "react";
import { Link } from "react-router-dom";

import "./Product.css";
import { Button } from "react-bootstrap";

export default function OneProduct({ product, cartList, setCartList }) {
  // console.log(product);
  function addToCart(product) {
    const isIncluded = cartList.some(
      (item) => item.productId === product.productId
    );
    if (!isIncluded) setCartList([...cartList, { ...product, quantity: 1 }]);
  }
  console.log(cartList);
  return (
    <div>
      <Link to={`${product.productId}`}>
        <div className="product">
          <img src={product.imageUrl} alt={product.productName} />
          <p className="product-info">{product.productName}</p>
          <p className="product-info" id="price">
            {product.price}
          </p>
        </div>
      </Link>
      <Button onClick={() => addToCart(product)}>Add to Cart</Button>
    </div>
  );
}
