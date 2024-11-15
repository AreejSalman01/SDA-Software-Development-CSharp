import { Button, TextField } from "@mui/material";
import React, { useState, useEffect } from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import FormHelperText from "@mui/material/FormHelperText";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

import "./UserProfile.css";
import axios from "axios";
export default function EditPrfile({ userProfile, setUserProfile }) {
  const [open, setOpen] = React.useState(false);
  const initialAddress = userProfile.address;
  console.log(typeof initialAddress);
  const [address, setAddress] = useState(initialAddress); //for the checkbox
  const [newUserData, setNewUserData] = useState({
    firstName: null,
    lastName: null,
    email: null,
    address: null,
  });
  const [currentUserData, setCurrentUserData] = useState({
    firstName: userProfile.firstName,
    lastName: userProfile.lastName,
    email: userProfile.email,
    address: initialAddress,
  });
  const [isSaveButtonEnabled, setIsSaveButtonEnabled] = useState(true);
  const [snackBarMsg, setSnackBarMsg] = useState("");
  const [severity, setSeverity] = useState("");

  function handleAddressChange(event) {
    setAddress(event.target.value);
    console.log(address);
    if (event.target.value === "")
      setCurrentUserData({ ...currentUserData, address: null });
    if (event.target.value === "" || event.target.value === userProfile.address)
      setNewUserData({ ...newUserData, Address: null });
    else {
      setNewUserData({ ...newUserData, Address: event.target.value });
      setCurrentUserData({ ...currentUserData, address: event.target.value });
    }
  }

  function handleLastNameChage(event) {
    setNewUserData({ ...newUserData, lastName: event.target.value });
    setCurrentUserData({ ...currentUserData, lastName: event.target.value });
  }

  function handleChange(event) {
    const id = event.target.id;
    // console.log(userProfile.id);
    if (event.target.value === "")
      setCurrentUserData({ ...currentUserData, [id]: null });

    if (event.target.value === "" || event.target.value === userProfile.id) {
      setNewUserData({ ...newUserData, [id]: null });
    } else {
      setNewUserData({ ...newUserData, [id]: event.target.value });
      setCurrentUserData({ ...currentUserData, [id]: event.target.value });
    }
  }

  //   function handleFirstNameChange(event)
  //   {
  //  if (event.target.value === "" || event.target.value===userProfile.firstName)
  //    setNewUserData({ ...newUserData, FirstName: null });
  //  //when user remove the text it should be null
  //  else
  //    setNewUserData({
  //      ...newUserData,
  //      [event.target.id]: event.target.value,
  //    });
  //   }

  useEffect(() => {
    if (
      currentUserData.firstName &&
      currentUserData.address &&
      currentUserData.email
    ) {
      setIsSaveButtonEnabled(true);
    } else setIsSaveButtonEnabled(false);
  }, [
    currentUserData.firstName,
    currentUserData.address,
    currentUserData.email,
  ]);

  console.log(newUserData);
  // console.log(address);

  const updateUrl = `https://sharpers-project.onrender.com/api/v1/users/${userProfile.userId}`;
  function updateUserData() {
    const token = localStorage.getItem("token");

    axios
      .put(updateUrl, newUserData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setUserProfile(response.data);
        setSnackBarMsg("Your profile has been updated successfully.");
        setSeverity("success");
        setOpen(true);
      })
      .catch((error) => {
        setSnackBarMsg(error.response.data.errors.Email[0]);
        setSeverity("error");
        setOpen(true);
      });
  }

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };
  console.log(userProfile);
  return (
    <div className="form">
      <TextField
        sx={{ m: 1, width: "440px" }}
        required
        id="firstName"
        label="First Name"
        defaultValue={userProfile.firstName} // first name from database
        onChange={handleChange}
      />

      <TextField
        sx={{ m: 1, width: "440px" }}
        id="lastName"
        label="Last Name"
        defaultValue={userProfile.lastName} // first name from database
        onChange={handleLastNameChage}
      />

      <TextField
        sx={{ m: 1, width: "440px" }}
        required
        id="email"
        label="Email"
        defaultValue={userProfile.email} // first name from database
        onChange={handleChange}
      />

      <FormControl sx={{ m: 1, width: "440px" }} required>
        <InputLabel id="demo-simple-select-helper-label">Address</InputLabel>
        <Select
          labelId="demo-simple-select-helper-label"
          id="address"
          value={address}
          label="Address"
          onChange={handleAddressChange}
          //  defaultValue={userProfile.address}
        >
          <MenuItem value="">
            <em>Please choose a city</em>
          </MenuItem>
          <MenuItem value={"Riyadh"}>Riyadh</MenuItem>
          <MenuItem value={"Dammam"}>Dammam</MenuItem>
          <MenuItem value={"Khobar"}>Khobar</MenuItem>
          <MenuItem value={"Jeddah"}>Jeddah</MenuItem>
          <MenuItem value={"Makkah"}>Makkah</MenuItem>
        </Select>
        <FormHelperText></FormHelperText>
      </FormControl>

      <Button
        sx={{ borderRadius: 20, m: 1, width: "440px" }}
        disabled={!isSaveButtonEnabled}
        variant="outlined"
        onClick={updateUserData}
      >
        Save
      </Button>

      <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity={severity}
          variant="outlined"
          sx={{ width: "100%" }}
        >
          {snackBarMsg}
        </Alert>
      </Snackbar>
    </div>
  );
}
