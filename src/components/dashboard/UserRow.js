// import React from "react";
// import { Button } from "@mui/material";
// import TableRow from "@mui/material/TableRow";
// import TableCell from "@mui/material/TableCell";
// import DialogActions from "@mui/material/DialogActions";
// import DialogContent from "@mui/material/DialogContent";
// import DialogContentText from "@mui/material/DialogContentText";
// import DialogTitle from "@mui/material/DialogTitle";
// import Dialog from "@mui/material/Dialog";
// import Paper from "@mui/material/Paper";
// import Draggable from "react-draggable";
// import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
// import IconButton from "@mui/material/IconButton";

// export default function UserRow({row, fetchUsers}) {
//     // console.log(row)
//   //Dialog/MUI
//   function PaperComponent(props) {
//     return (
//       <Draggable
//         handle="#draggable-dialog-title"
//         cancel={'[class*="MuiDialogContent-root"]'}
//       >
//         <Paper {...props} />
//       </Draggable>
//     );
//   }

//   const [openConfirmDialog, setOpenConfirmDialog] = React.useState(false);

//   const handleClickOpen = () => {
//     setOpenConfirmDialog(true);
//   };

//   const handleClose = () => {
//     setOpenConfirmDialog(false);
//   };

//   function deleteUser(id) {}
//   return (
//     <div>
//       <React.Fragment>
//         <TableRow sx={{ "& > *": { borderBottom: "unset" } }}>
//           {/* <TableCell>
//             <IconButton
//               aria-label="expand row"
//               size="small"
//               onClick={() => setOpen(!open)}
//             >
//               {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
//             </IconButton>
//           </TableCell> */}

//           <TableCell>{row.firstName}</TableCell>
//           <TableCell>{row.lastName}</TableCell>
//           <TableCell>{row.email}</TableCell>
//           <TableCell>{row.address}</TableCell>
//           <TableCell>
//             <Button
//               style={{
//                 borderRadius: 10,
//                 backgroundColor: "#000B58",
//                 color: "white",
//               }}
//               onClick={() => {
//                 handleClickOpen();
//               }}
//             >
//               {/* ; DeleteProduct(row.productId); */}
//               Delete
//             </Button>
//           </TableCell>
//           <Dialog
//             open={openConfirmDialog}
//             onClose={handleClose}
//             PaperComponent={PaperComponent}
//             aria-labelledby="draggable-dialog-title"
//           >
//             <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
//               Confirm Delete
//             </DialogTitle>
//             <DialogContent>
//               <DialogContentText>
//                 Are you sure you want to delete product "{row.firstName}"?
//               </DialogContentText>
//             </DialogContent>
//             <DialogActions>
//               <Button autoFocus onClick={handleClose}>
//                 Cancel
//               </Button>
//               <Button onClick={() => deleteUser(row.userId)}>Delete</Button>
//             </DialogActions>
//           </Dialog>
//         </TableRow>
//       </React.Fragment>
//     </div>
//   );
// }
