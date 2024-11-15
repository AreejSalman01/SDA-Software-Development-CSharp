import React, { useState, useEffect } from "react";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Button, TextField } from "@mui/material";
import Typography from "@mui/material/Typography";

import "./User.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Login({ getUserData }) {
  const [userInformation, setUserInformation] = useState({
    Email: null,
    Password: null,
  });
  const loginUrl = "https://sharpers-project.onrender.com/api/v1/users/signIn";
  const [emailError, setEmailError] = useState("");
  const [isEmailError, setIsEmailError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoginButtonEnabled, setIsLoginButtonEnabled] = useState(false);
  const navigate = useNavigate();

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
    else
      setUserInformation({
        ...userInformation,
        Password: event.target.value,
      });
  }
  console.log(userInformation);

  function hendleLogin() {
    axios
      .post(loginUrl, userInformation)
      .then((response) => {
        if (response.status === 200) {
          localStorage.setItem("token", response.data);
        }
        console.log(response);
      })
      .then(() => getUserData())
      .then(() => navigate("/"))
      .catch((error) => {
        console.log(error);
        if (error.status === 404 || error.status === 401) {
          setErrorMessage(
            "The password or email you entered is incorrect. Please check again."
          );
        }

        if (error.status === 401) {
          //password is not correct
        }

        if (error.status === 400)
          if (error.response.data.errors.Email) {
            setEmailError(error.response.data.errors.Email[0]);
            setIsEmailError(true);
          }
      });
  }

  useEffect(() => {
    if (userInformation.Password && userInformation.Email) {
      setIsLoginButtonEnabled(true);
    } else setIsLoginButtonEnabled(false);
  }, [userInformation.Password, userInformation.Email]);

  return (
    <div className="form-container">
      <h2>Login</h2>
      <TextField
        id="Email"
        label="Email"
        onChange={handleEmailChange}
        sx={{ m: 1, width: "440px" }}
        error={isEmailError}
        helperText={emailError}
      />
      <FormControl sx={{ m: 1, width: "440px" }} variant="outlined">
        <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
        <OutlinedInput
          fullWidth
          onChange={handlePasswordChange}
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
      </FormControl>

      <Button
        variant="outlined"
        onClick={hendleLogin}
        disabled={!isLoginButtonEnabled}
        sx={{ m: 1, width: "440px", borderRadius: 10 }}
      >
        Login
      </Button>
      <Typography variant="caption" color="error">
        {errorMessage}
      </Typography>
      <p>
        Don't have an account?
        <span>
          <Link to="/register">
            <Button>Register Now</Button>
          </Link>
        </span>
      </p>
    </div>
  );
}
