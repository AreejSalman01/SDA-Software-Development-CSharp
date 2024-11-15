import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  Button,
  CircularProgress,
  InputAdornment,
  TextField,
} from "@mui/material";
import axios from "axios";
import SearchIcon from "@mui/icons-material/Search";

import Row from "./OrderRow";

import { Link } from "react-router-dom";
export default function OrdersDashboard() {
  const [rows, setRows] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dateTimeStrin, setDateTimeString]=useState("");

  const OrdersUrl = `https://sharpers-project.onrender.com/api/v1/orders`;

  function GetOrders() {
    axios
      .get(OrdersUrl, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        setLoading(false);
        
        setRows(response.data);
        // console.log(response.data.products);
        console.log(response);
      }) //successfull fetch
      .catch((error) => {
        setError(error);
        setLoading(false);

        console.log(error);
      });
  }

  useEffect(() => {
    GetOrders();
  }, []);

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

  return (
    <div>
      <TableContainer component={Paper}>
        <Table aria-label="collapsible table">
          <TableHead>
            <TableRow>
              <TableCell></TableCell>
              <TableCell>ID</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Customer Name</TableCell>
              <TableCell>Customer Email</TableCell>
              <TableCell>Total Amount&nbsp;(SAR)</TableCell>
              <TableCell>status</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <Row
                key={row.orderId}
                row={row}
                GetOrders={GetOrders}
                // setBarOpen={setBarOpen}
                // setSnackBarMessage={setSnackBarMessage}
                // setSseverity={setSseverity}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
