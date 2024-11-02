import React from 'react'

import Login from "../components/User/Login"
import { Button } from '@mui/material'
import { Link } from 'react-router-dom'

export default function LoginPage() {
  return (
    <div>
      <Login />
      <Link to="/register">
        <Button>Register</Button>
      </Link>
    </div>
  );
}
