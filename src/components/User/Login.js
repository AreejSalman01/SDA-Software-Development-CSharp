import React, { useState, useEffect } from "react";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Button, TextField } from "@mui/material";

import "./User.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function Login() {
  const [userInformation, setUserInformation] = useState({
    Email: null,
    Password: null,
  });
  const loginUrl = "http://localhost:5053/api/v1/users/signIn";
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

  function handleChange(event) {
    if (event.target.value === "")
      setUserInformation({ ...userInformation, [event.target.id]: null });
    //when user remove the text it should be null
    else
      setUserInformation({
        ...userInformation,
        [event.target.id]: event.target.value,
      });
  }
  console.log(userInformation);

  function hendleLogin() {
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

    useEffect(() => {
      if (
        userInformation.Password &&
        userInformation.Email
      ) {
        setIsLoginButtonEnabled(true);
      } else setIsLoginButtonEnabled(false);
    }, [
      userInformation.Password,
      userInformation.Email,
    ]);


  return (
    <div className="form-container">
      <h1>Welcome Back</h1>
      <TextField
        id="Email"
        label="Email"
        onChange={handleChange}
        sx={{ m: 1, width: "440px" }}
      />
      <FormControl sx={{ m: 1, width: "440px" }} variant="outlined">
        <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
        <OutlinedInput
          fullWidth
          onChange={handleChange}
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
      >
        Login
      </Button>
    </div>
  );
}
// when password wrong we display msg
