import React from "react";
import OrderDetail from "./OrderDetail";

export default function orderItem({ order }) {
  console.log(order);
  return (
    <div>
      <p>Order</p>
      <p>{order.orderDate}</p>
      <p>{order.status}</p>
      <p>{order.totalAmount}</p>
      {order.orderItems.map((item) => {
        return <OrderDetail key={item.id} item={item} />;
      })}
    </div>
  );
}
