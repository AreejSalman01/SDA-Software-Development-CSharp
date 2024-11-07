import React, { useState } from "react";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import Register from "../components/User/Register";

export default function RegisterPage(getUserData) {
  return (
    <div>
      <Register getUserData={getUserData} />
      <Link to="/login">
        <Button>Go to Login</Button>
      </Link>
    </div>
  );
}
