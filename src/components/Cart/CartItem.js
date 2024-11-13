import { Button } from "@mui/material";
import React from "react";
import ControlPointOutlinedIcon from "@mui/icons-material/ControlPointOutlined";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import IconButton from "@mui/material/IconButton";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

import "./Cart.css";
export default function CartItem({ cart, cartList, setCartList }) {
  function increaseProductQuantity(id) {
    const newCartList = cartList.map((item) => {
      if (item.productId === id) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });
    setCartList(newCartList);
    localStorage.setItem("cart", JSON.stringify(newCartList));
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
    localStorage.setItem("cart", JSON.stringify(newCartList));
  }

  function removeCartItem(id) {
    const newCartList = cartList.filter((item) => item.productId !== id);
    // setCartList(cartList.filter((item) => item.productId !== id));
    setCartList(newCartList);
    localStorage.setItem("cart", JSON.stringify(newCartList));
  }

  return (
    <div className="cartItem">
      <img src={cart.imageUrl} />
      <div className="description">
        <h3>{cart.productName}</h3>
        <h4>{cart.price}&nbsp;(SAR)</h4>
        <div className="countHandler">
          <IconButton onClick={() => decreaseQuantity(cart.productId)}>
            <RemoveCircleOutlineIcon fontSize="small" />
          </IconButton>
          <IconButton>{cart.quantity}</IconButton>
          <IconButton onClick={() => increaseProductQuantity(cart.productId)}>
            <ControlPointOutlinedIcon fontSize="small" />
          </IconButton>
        </div>
        <div className="action-btn">
          <Button
            variant="contained"
            onClick={() => removeCartItem(cart.productId)}
            style={{ borderRadius: 20, backgroundColor: "#000B58" ,fontSize: "small" }}
          >
            Remove
          </Button>
          {/* <Button style={{ fontSize: "small" }} variant="contained">
            Move to Wish List
          </Button> */}
        </div>
      </div>
    </div>
  );
}
