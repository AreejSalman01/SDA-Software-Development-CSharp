import React, { useState } from "react";
import OrderDetail from "./OrderDetail";
import { Button, IconButton } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

export default function OrderItem({ order }) {
  const [detailVisible, setDetailVisible] = useState(false);

  function setDetailVisibility(){
 setDetailVisible(!detailVisible)
  }
  console.log(order);
  return (
    <div>
      {/* <h6>Order {order.orderId}</h6>
      <p>Order Date: {order.orderDate}</p>
      <p>Status: {order.status}</p>
      <p>Total Amount: {order.totalAmount}</p>
      <IconButton onClick={setDetailVisibility}>
        {detailVisible ? (
          <ExpandLessIcon fontSize="large" />
        ) : (
          <ExpandMoreIcon fontSize="large" />
        )}
      </IconButton>

      {detailVisible && (
        <div>
          {order.orderItems.map((item) => {
            return <OrderDetail key={item.id} item={item} />;
          })}
        </div>
      )} */}

      <Card sx={{ width: "1300px", margin: "10px" }}>
        <CardContent>
          <Typography
            gutterBottom
            sx={{ color: "text.secondary", fontSize: 14 }}
          >
            Order {order.orderId}
          </Typography>
          <Typography variant="h6" component="div">
            Order Date: {order.orderDate}
          </Typography>
          <Typography sx={{ mb: 1.5 }}>Status: {order.status}</Typography>
          <Typography variant="body2">
            Total Amount: {order.totalAmount}
          </Typography>
        </CardContent>
        <CardActions>
          <IconButton onClick={setDetailVisibility}>
            {detailVisible ? (
              <ExpandLessIcon sx={{ fontSize: 50 }} />
            ) : (
              <ExpandMoreIcon sx={{ fontSize: 50 }} />
            )}
          </IconButton>
        </CardActions>

        {detailVisible && (
          <Card sx={{ width: "500px", margin: "10px" }}>
            <CardContent>
              {order.orderItems.map((item) => {
                return <OrderDetail key={item.id} item={item} />;
              })}{" "}
            </CardContent>
          </Card>
        )}
      </Card>
    </div>
  );
}
