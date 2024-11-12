import React, { useEffect, useState } from "react";
import axios from "axios";
import { HeadsetSharp } from "@mui/icons-material";
import { CircularProgress } from "@mui/material";

import OrderItem from "./OrderItem";
import "./UserProfile.css"
export default function UserOrders({ userProfile }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function getOrders() {
    const ordersUrl = `http://localhost:5053/api/v1/orders/user/${userProfile.userId}`;
    const token = localStorage.getItem("token");
    axios
      .get(ordersUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((respoonse) => {
        setLoading(false);
        setOrders(respoonse.data);
        // console.log(respoonse);
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
        setError(true);
      });
  }

  useEffect(() => {
    getOrders();
  }, []);

  console.log(orders.length);
  if (loading) {
    return (
      <div className="load">
        <CircularProgress disableShrink />
      </div>
    );
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  if (orders.length === 0) return <div>No History found</div>;

  return (
    <div className="user-orders">
      <h3 style={{marginBottom: '30px'}}>Orders History</h3>
      <div>
        {orders.map((order) => {
          return <OrderItem key={order.orderId} order={order}/>;
        })}
      </div>
    </div>
  );
}
