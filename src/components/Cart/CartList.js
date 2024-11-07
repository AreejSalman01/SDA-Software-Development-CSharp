import React from "react";

import emptyBox from "../../Images/EmptyBox.png";
import { Button } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import CartItem from "./CartItem";
import axios from "axios";
export default function CartList({ cartList, setCartList }) {
  const navigate = useNavigate();

  if (cartList.length === 0)
    return (
      <div>
        <h1>No Items Found!</h1>
        <img src={emptyBox} style={{ height: 200, width: 200 }} />
        <Link to="/products">
          <Button>SHOP NOW</Button>
        </Link>
      </div>
    );

  const totalPrice = cartList.reduce((acc, item) => {
    const result = acc + item.price * item.quantity;
    return result;
  }, 0);

  const OrderItems = cartList.map((item) => {
    return { Quantity: item.quantity, ProductId: item.productId };
  });

  function checkout() {
    const order = { totalAmount: totalPrice, OrderItems: OrderItems };
    const orderUrl = "http://localhost:5053/api/v1/orders";
    const token = localStorage.getItem("token");
    axios
      .post(orderUrl, order, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((respone) => {
        if (respone.status === 200) {
          alert("Order added");
          navigate("/");
          setCartList([]);
        }
      })
      .catch(
        (error) => {
          if (error.status === 401) navigate("/login");
        }
        //console.log(error)
      );
  }
  return (
    <div>
      {/* disply, with three buttons and functionalities */}
      {cartList.map((item) => {
        return (
          <CartItem
            cart={item}
            key={item.productId}
            cartList={cartList}
            setCartList={setCartList}
          />
        );
      })}

      <p>Total Amount: {totalPrice}</p>

      <Button onClick={checkout}>Checkout</Button>
    </div>
  );
}
