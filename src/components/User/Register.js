import React, { useEffect, useState } from "react";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormHelperText from "@mui/material/FormHelperText";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { TextField } from "@mui/material";

import "./User.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [address, setAddress] = useState(""); //for the checkbox
  const [userInformation, setUserInformation] = useState({
    FirstName: null,
    LastName: "", //Last name not required so it can be empty string
    Email: null,
    Address: null,
    Password: null,
  });
  const [passwordConfirmation, setPasswordConfirmation] = useState(null);
  const [passwordConfirmMsg, setPasswordConfirmMsg] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isEmailError, setIsEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [isPasswordError, setIsPasswordError] = useState(false);

  const [isRegisterButtonEnabled, setIsRegisterButtonEnabled] = useState(false);
  const navigate = useNavigate();

  const registerUrl = "http://localhost:5053/api/v1/users";
  const loginUrl = "http://localhost:5053/api/v1/users/signIn";

  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  function handleEmailChange(event) {
    if (event.target.value === "")
      setUserInformation({ ...userInformation, Email: null });
    //when user remove the text it should be null
    else
      setUserInformation({
        ...userInformation,
        Email: event.target.value,
      });
    setIsEmailError(false);
    setEmailError("");
  }

   function handlePasswordChange(event) {
     if (event.target.value === "")
       setUserInformation({ ...userInformation, Password: null });
     //when user remove the text it should be null
     else
       setUserInformation({
         ...userInformation,
         Password: event.target.value,
       });
     setIsPasswordError(false);
     setPasswordError("");
   }

  function handleNameChange(event) {
    if (event.target.value === "")
      setUserInformation({ ...userInformation, [event.target.id]: null });
    //when user remove the text it should be null
    else
      setUserInformation({
        ...userInformation,
        [event.target.id]: event.target.value,
      });
  }

  function handleLastNameChange(event) {
    setUserInformation({ ...userInformation, LastName: event.target.value });
  }

  function handleAddressChange(event) {
    setAddress(event.target.value);
    if (event.target.value === "")
      setUserInformation({ ...userInformation, Address: null });
    else
      setUserInformation({ ...userInformation, Address: event.target.value });
  }

  function handleConfirmPasswordChange(event) {
    if (event.target.value === "") {
      setPasswordConfirmation(null);
    } else setPasswordConfirmation(event.target.value);
  }

  useEffect(() => {
    if (
      userInformation.Password &&
      passwordConfirmation === userInformation.Password &&
      userInformation.FirstName &&
      userInformation.Address &&
      userInformation.Email
    ) {
      setIsRegisterButtonEnabled(true);
    } else setIsRegisterButtonEnabled(false);
  }, [
    userInformation.Password,
    passwordConfirmation,
    userInformation.FirstName,
    userInformation.Address,
    userInformation.Email,
  ]);

  function setPasswordConfirmMessage() {
    if (passwordConfirmation == "") setPasswordConfirmMsg("");
    if (
      passwordConfirmation &&
      passwordConfirmation != userInformation.Password
    )
      setPasswordConfirmMsg("Password does not match");
    else setPasswordConfirmMsg("");
  }

  useEffect(() => {
    setPasswordConfirmMessage();
  }, [passwordConfirmation, userInformation.Password]);

  function register() {
    axios
      .post(registerUrl, userInformation)
      .then((response) => {
        if (response.status === 200) {
          login({
            Email: userInformation.Email,
            Password: userInformation.Password,
          });
          alert("Account created successfully");
        }
      })
      .catch((error) => {
        console.log(error);
        //409 => conflict
        //400 => Bad Request
        if (error.status === 409) {
          alert(error.response.data.message);
        }

        if (error.status === 400) {
          if (error.response.data.errors.Email) {
            setEmailError(error.response.data.errors.Email[0]);
            setIsEmailError(true);
          }
          //alert(error.response.data.errors.Email[0]);

          if (error.response.data.errors.FirstName)
            //  setNameError(error.response.data.errors.FirstName[0]);
            alert(error.response.data.errors.FirstName[0]);

          if (error.response.data.errors.Password) {
            setPasswordError(error.response.data.errors.Password[0]);
            setIsPasswordError(true);
          }
          //alert(error.response.data.errors.Password[0]);

          if (error.response.data.errors.Address)
            alert(error.response.data.errors.Address[0]);
        }
      });
  }

  function login(userInformation) {
    axios
      .post(loginUrl, userInformation)
      .then((response) => {
        if (response.status === 200) {
          localStorage.setItem("token", response.data);
          navigate("/");
        }
      })
      .catch((error) => console.log(error));
  }

  console.log(userInformation);
  return (
    <div className="form-container">
      <h1>Create an account</h1>
      <TextField
        sx={{ m: 1, width: "440px" }}
        variant="outlined"
        id="FirstName"
        label="First Name"
        required
        // placeholder="First Name"
        onChange={handleNameChange}
        // error={false}
        // helperText={nameError}
        // helperText="Incorrect entry."
      />

      <TextField
        sx={{ m: 1, width: "440px" }}
        label="Last Name"
        onChange={handleLastNameChange}
      />

      <TextField
        id="Email"
        sx={{ m: 1, width: "440px" }}
        label="Email"
        onChange={handleEmailChange}
        required
        error={isEmailError}
        helperText={emailError}
      />
      {/* <Input placeholder="Address" /> */}
      <FormControl
        sx={{ m: 1, width: "440px" }}
        required
      >
        <InputLabel id="demo-simple-select-helper-label">Address</InputLabel>
        <Select
          labelId="demo-simple-select-helper-label"
          id="demo-simple-select-helper"
          value={address}
          label="Address"
          onChange={handleAddressChange}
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
      {/* <TextField
        id="Password"
        label="Password"
        onChange={handleChange}
        type="password"
      /> */}

      <FormControl
        sx={{ m: 1, width: "440px" }}
        variant="outlined"
        required
        error={isPasswordError}
      >
        <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
        <OutlinedInput
          onChange={handlePasswordChange}
          fullWidth
          id="Password"
          type={showPassword ? "text" : "password"}
          endAdornment={
            <InputAdornment position="end">
              <IconButton
                aria-label={
                  showPassword ? "hide the password" : "display the password"
                }
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
                onMouseUp={handleMouseUpPassword}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          }
          label="Password"
        />
        <FormHelperText id="outlined-weight-helper-text">
          {passwordError}
        </FormHelperText>
      </FormControl>
      {/* 
      <TextField
        label="Confirm Password"
        onChange={handleConfirmPasswordChange}
        type="password"
      /> */}

      <FormControl sx={{ m: 1 }} variant="outlined" required>
        <InputLabel htmlFor="outlined-adornment-password">
          Confirm Password
        </InputLabel>
        <OutlinedInput
          onChange={handleConfirmPasswordChange}
          fullWidth
          type={showPassword ? "text" : "password"}
          endAdornment={
            <InputAdornment position="end">
              <IconButton
                aria-label={
                  showPassword ? "hide the password" : "display the password"
                }
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
                onMouseUp={handleMouseUpPassword}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          }
          label="Password"
        />
        <FormHelperText id="outlined-weight-helper-text">
          {passwordConfirmMsg}
        </FormHelperText>
      </FormControl>
      <Button
        variant="outlined"
        onClick={register}
        disabled={!isRegisterButtonEnabled}
      >
        Register
      </Button>
    </div>
  );
}
