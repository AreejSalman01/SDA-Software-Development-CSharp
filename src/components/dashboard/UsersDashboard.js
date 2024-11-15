import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import Dialog from "@mui/material/Dialog";
import Draggable from "react-draggable";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import {
  Button,
  CircularProgress,
  InputAdornment,
  TextField,
} from "@mui/material";
import axios from "axios";
import SearchIcon from "@mui/icons-material/Search";

import Row from "./UserRow";

import { Link } from "react-router-dom";
export default function UsersDashboard({
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
}) {
  const [rows, setRows] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  function deleteUser(id) {
    console.log(id);
    const deleteUserUrl = `https://sharpers-project.onrender.com/api/v1/users/${id}`;
    const token = localStorage.getItem("token");

    axios
      .delete(deleteUserUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((rseponse) => {
        if (rseponse.status === 204) {
          setBarOpen(true);
          setSnackBarMessage(`User Deleted Successfully`);
          setSseverity("success");
          fetchUsers();
        }
      })
      .catch((error) => {
        setBarOpen(true);
        setSnackBarMessage(`rror delteting the User`);
        setSseverity("error");
        console.log(error);
      });
  }

  const usersUrl = `https://sharpers-project.onrender.com/api/v1/users?search=${search}`;

  function fetchUsers() {
    axios
      .get(usersUrl, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        setLoading(false);
        setRows(response.data);
        console.log(response);
      }) //successfull fetch
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchUsers();
  }, [usersUrl]);

  function onChangeHandler(event) {
    setSearch(event.target.value);
  }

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
      <div className="searchBar">
        <TextField
          id="standard-basic"
          placeholder="Search Users"
          // variant="outlined"
          onChange={onChangeHandler}
          size="Normal"
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "80px",
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />
      </div>

      <TableContainer component={Paper}>
        <Table aria-label="a dense table">
          <TableHead>
            <TableRow>
              <TableCell></TableCell>
              <TableCell>First Name</TableCell>
              <TableCell>Last Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Address</TableCell>
              <TableCell></TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => {
              return (
                <TableRow>
                  <TableCell>
                    <PersonOutlinedIcon />
                  </TableCell>
                  <TableCell>{row.firstName}</TableCell>
                  <TableCell>{row.lastName}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>{row.address}</TableCell>
                  {/* <TableCell>
                    <Button>View Orders</Button>
                  </TableCell> */}
                  <TableCell>
                    <Button
                      style={{
                        borderRadius: 40,
                        backgroundColor: "#000B58",
                        color: "white",
                      }}
                      variant="containes"
                      onClick={() => deleteUser(row.userId)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
                // <Row
                //   key={row.userId}
                //   row={row}

                //   fetchUsers={fetchUsers}
                //   // setBarOpen={setBarOpen}
                //   // setSnackBarMessage={setSnackBarMessage}
                //   // setSseverity={setSseverity}
                // />
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
