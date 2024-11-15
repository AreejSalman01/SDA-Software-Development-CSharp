import React, { useState } from "react";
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
import { Button } from "@mui/material";
import axios from "axios";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Paper from "@mui/material/Paper";
import Draggable from "react-draggable";
import ProductForm from "./ProductForm";
import { Link } from "react-router-dom";

//Dialog/MUI
function PaperComponent(props) {
  return (
    <Draggable
      handle="#draggable-dialog-title"
      cancel={'[class*="MuiDialogContent-root"]'}
    >
      <Paper {...props} />
    </Draggable>
  );
}

export default function ProductRow(
props
) {
  //   const [openSnackBar, setOpenSnackBar] = useState(false);
  //   const [severity, setSeverity] = useState("");
  const {
    setBarOpen,
    setSnackBarMessage,
    setSseverity,
    row,
    fetchProducts,
  } = props;
  const [open, setOpen] = useState(false);

  //   const handleSnackBarClose = (event, reason) => {
  //     if (reason === "clickaway") {
  //       return;
  //     }

  //     setOpenSnackBar(false);
  //   };

  function DeleteProduct(id) {
    const deleteUrl = `https://sharpers-project.onrender.com/api/v1/products/${id}`;
    const token = localStorage.getItem("token");

    axios
      .delete(deleteUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((rseponse) => {
        if (rseponse.status === 204) {
          // alert("Product deleted successfully");
          setBarOpen(true);
          setSnackBarMessage(`Product Deleted Successfully`);
          setSseverity("success");
          fetchProducts();
        }
      })
      .catch((error) => {
        // alert("Error delteting the product");
        setBarOpen(true);
        setSnackBarMessage(`error delteting the Product`);
        setSseverity("error");
        console.log(error);
      });
  }

  const [openConfirmDialog, setOpenConfirmDialog] = React.useState(false);

  const handleClickOpen = () => {
    setOpenConfirmDialog(true);
  };

  const handleClose = () => {
    setOpenConfirmDialog(false);
  };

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
          <img
            src={row.imageUrl}
            style={{ height: 100, width: 100 }}
            alt={row.proproductName}
          />
        </TableCell>
        <TableCell>{row.productName}</TableCell>
        <TableCell>{row.brand.brandName}</TableCell>
        <TableCell>{row.price}</TableCell>
        <TableCell>{row.stockQuantity}</TableCell>
        <TableCell>
          <Link to={`${row.productId}`}>
            <Button
              style={{
                borderRadius: 40,
                backgroundColor: "#000B58",
                color: "white",
              }}
            >
              Edit
            </Button>
          </Link>
        </TableCell>
        <TableCell>
          <Button
            style={{
              borderRadius: 40,
              backgroundColor: "#000B58",
              color: "white",
            }}
            onClick={() => {
              handleClickOpen();
            }}
          >
            {/* ; DeleteProduct(row.productId); */}
            Delete
          </Button>
        </TableCell>
        <Dialog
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
        </Dialog>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                Detail
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell>Storage Capacity</TableCell>

                    <TableCell>Color</TableCell>
                    <TableCell>Network</TableCell>
                    <TableCell>Screen Size&nbsp;(Inches)</TableCell>
                    <TableCell>Operating System</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell component="th" scope="row">
                      {row.storageCapacity}
                    </TableCell>
                    <TableCell>{row.color}</TableCell>
                    <TableCell>{row.network}</TableCell>
                    <TableCell>{row.screenSize}</TableCell>
                    <TableCell>{row.operatingSystem}</TableCell>
                  </TableRow>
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
