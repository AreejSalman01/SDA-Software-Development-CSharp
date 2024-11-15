import React from "react";
import { Button } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import CartItem from "./CartItem";
import axios from "axios";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import "./Cart.css";
import emptyBox from "../../Images/EmptyBox.png";

export default function CartList({
  cartList,
  setCartList,
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
}) {
  const navigate = useNavigate();

  if (cartList.length === 0)
    return (
      <div className="empty-cart">
        <h1>No Items Found!</h1>
        <img src={emptyBox} style={{ height: 200, width: 200 }} />
        <Link to="/products">
          <Button
            variant="contained"
            style={{ borderRadius: 20, backgroundColor: "#000B58" }}
          >
            SHOP NOW
          </Button>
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
    const orderUrl = "https://sharpers-project.onrender.com/api/v1/orders";
    const token = localStorage.getItem("token");
    axios
      .post(orderUrl, order, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((respone) => {
        if (respone.status === 200) {
          setBarOpen(true);
          setSnackBarMessage(`Your Order Created Successfully`);
          setSseverity("success");
          navigate("/");
          setCartList([]);
          localStorage.removeItem("cart");
        }
      })
      .catch(
        (error) => {
          if (error.status === 401) navigate("/login");

           setBarOpen(true);
           setSnackBarMessage(`Error Creating the Order`);
           setSseverity("error");
        }
        //console.log(error)
      );
  }
  return (
    <div className="cart">
      {/* disply, with three buttons and functionalities */}
      <div className="title">
        <p>
          <span>
            <ShoppingCartOutlinedIcon />
          </span>
          &nbsp;Shopping Cart
        </p>
      </div>
      <div className="cartItems">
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
      </div>
      <div className="checkout">
        <p>Total Amount: {totalPrice}&nbsp;(SAR)</p>

        <Button
          style={{ borderRadius: 20, backgroundColor: "#000B58" }}
          onClick={checkout}
          variant="contained"
        >
          Checkout
        </Button>
      </div>
    </div>
  );
}
