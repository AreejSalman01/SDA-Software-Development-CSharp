import { Button } from "@mui/material";
import React from "react";

export default function CartItem({ cart, cartList, setCartList }) {
  function increaseProductQuantity(id) {
    const newCartList = cartList.map((item) => {
      if (item.productId === id) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });
    setCartList(newCartList);
  }

  function decreaseQuantity(id) {
    const newCartList = cartList.map((item) => {
      if (item.quantity === 1) return item;

      if (item.productId === id) {
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    });
    setCartList(newCartList);
  }

  function removeCartItem(id) {
    setCartList(cartList.filter((item) => item.productId !== id));
  }

  return (
    <div>
      <img src={cart.imageUrl} />
      <p>{cart.productName}</p>
      <p>{cart.price}</p>
      <Button onClick={() => decreaseQuantity(cart.productId)}>-</Button>
      <p>Quantity {cart.quantity}</p>
      <Button onClick={() => increaseProductQuantity(cart.productId)}>+</Button>
      <Button onClick={() => removeCartItem(cart.productId)}>Remove</Button>
    </div>
  );
}
