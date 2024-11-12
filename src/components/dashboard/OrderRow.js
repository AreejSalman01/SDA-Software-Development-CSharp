import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { Button, CircularProgress } from "@mui/material";
import axios, { Axios } from "axios";
import Popper from "@mui/material/Popper";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Paper from "@mui/material/Paper";
import Draggable from "react-draggable";
import ProductForm from "./ProductForm";
import { Link } from "react-router-dom";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import { ClickAwayListener } from "@mui/base/ClickAwayListener";

export default function OrdersRow({ row }) {
  const [open, setOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getUserUrl = `http://localhost:5053/api/v1/users/${row.userId}`;

  function getUserInfo() {
    axios
      .get(getUserUrl)
      .then((response) => {
        setLoading(false);
        setCustomerName(response.data.firstName + response.data.lastName);
        setCustomerEmail(response.data.email);
        // console.log(response.data.products);
        console.log(response);
      }) //successfull fetch
      .catch((error) => {
        setError(error);
        setLoading(false);

        console.log(error);
      });
  }

  //Popper MUI
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClickOpen = (event) => {
    // Updata Status here
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const openPopper = Boolean(anchorEl);
  const id = openPopper ? "simple-popper" : undefined;

  const [openDropDownMenu, setOpenDropDownMenu] = React.useState(false);

  const handleClickUpsateStatus = () => {
    setOpenDropDownMenu((prev) => !prev);
  };

  const handleClickAway = () => {
    setOpenDropDownMenu(false);
  };

  const styles = {
    position: "absolute",
    top: 28,
    right: 0,
    left: 0,
    zIndex: 1,
    border: "1px solid",
    p: 1,
    bgcolor: "background.paper",
  };

  useEffect(() => {
    getUserInfo();
  }, []);

  function onStatusChangeHandle() {}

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
    <React.Fragment>
      <TableRow sx={{ "& > *": { borderBottom: "unset" } }}>
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row">
          {row.orderId}
        </TableCell>
        <TableCell>{row.orderDate}</TableCell>
        <TableCell>{customerName}</TableCell>
        <TableCell>{customerEmail}</TableCell>
        <TableCell>{row.totalAmount}</TableCell>
        <TableCell>{row.status}</TableCell>
        <TableCell>




          
          {/* <Button aria-describedby={id} onClick={handleClickOpen}> */}
          {/* ; DeleteProduct(row.productId); */}
          {/* Update Status */}
          {/* </Button> */}
          {/* <Popper id={id} open={openPopper} anchorEl={anchorEl}>
              <Box sx={{ border: 1, p: 1, bgcolor: "background.paper" }}>
                <FormControl
                  labelId="formcontrol"
                  sx={{ m: 1, width: "220px" }}
                >
                  <InputLabel id="demo-simple-select-label">
                    Order Status
                  </InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    name="operatingSystem"
                    // value={productInfo.operatingSystem}
                    label="Order Status"
                    onChange={onStatusChangeHandle}
                  >
                    <MenuItem value="Pending">Pending</MenuItem>
                    <MenuItem value="Shipped">Shipped</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                    {/* <MenuItem value="Other">Other</MenuItem> */}
          {/* </Select>
                </FormControl>
                <Button variant="contaained">Update</Button>
              </Box>
            </Popper> */}
          {/* <ClickAwayListener onClickAway={handleClickAway}>
            <Box sx={{ position: "relative" }}>
              <Button
                variant="outlined"
                type="button"
                onClick={handleClickUpsateStatus}
              >
                Update Status
              </Button>
              {openDropDownMenu ? (
                <Box sx={styles}>
                  <Box sx={{ border: 1, p: 1, bgcolor: "background.paper" }}>
                    <FormControl
                      labelId="formcontrol"
                      sx={{ m: 1, width: "220px" }}
                    >
                      <InputLabel id="demo-simple-select-label">
                        Order Status
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        name="operatingSystem"
                        // value={productInfo.operatingSystem}
                        label="Order Status"
                        onChange={onStatusChangeHandle}
                      >
                        <MenuItem value="Pending">Pending</MenuItem>
                        <MenuItem value="Shipped">Shipped</MenuItem>
                        <MenuItem value="Completed">Completed</MenuItem>
                      </Select>
                    </FormControl>
                    <Button variant="contaained">Update</Button>
                  </Box>
                </Box>
              ) : null}
            </Box>
          </ClickAwayListener> */}
        </TableCell>

        {/* <Dialog
          open={openConfirmDialog}
          onClose={handleClose}
          PaperComponent={PaperComponent}
          aria-labelledby="draggable-dialog-title"
        >
          <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
            Confirm Delete
          </DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete product "{row.productName}"?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={() => DeleteProduct(row.productId)}>Delete</Button>
          </DialogActions>
        </Dialog> */}
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                Order Detail
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell>Product Name</TableCell>
                    <TableCell>Quanitity</TableCell>
                    <TableCell>Price</TableCell>
                  </TableRow>
                </TableHead>
                {/* <TableBody>
                  <TableRow>
                    <TableCell component="th" scope="row">
                      {row.storageCapacity}
                    </TableCell>
                    <TableCell>{row.color}</TableCell>
                    <TableCell>{row.network}</TableCell>
                    <TableCell>{row.screenSize}</TableCell>
                    <TableCell>{row.operatingSystem}</TableCell>
                  </TableRow>
                </TableBody> */}

                <TableBody>
                  {row.orderItems.map((itemRow) => (
                    <TableRow key={itemRow.id}>
                      <TableCell
                        component="th"
                        scope="row"
                        style={{ maxWidth: 90 }}
                      >
                        {itemRow.product.productName}
                      </TableCell>
                      <TableCell>{itemRow.quantity}</TableCell>
                      <TableCell>{itemRow.product.price}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
      {/* <Snackbar
        open={openSnackBar}
        autoHideDuration={6000}
        onClose={handleSnackBarClose}
      >
        <Alert
          onClose={handleSnackBarClose}
          severity={severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          This is a success Alert inside a Snackbar!
        </Alert>
      </Snackbar> */}
    </React.Fragment>
  );
}
