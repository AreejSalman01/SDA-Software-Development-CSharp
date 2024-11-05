import React from 'react'

import Login from "../components/User/Login"
import { Button } from '@mui/material'
import { Link } from 'react-router-dom'

export default function LoginPage({ getUserData }) {
  return (
    <div>
      <Login getUserData={getUserData}/>
      <Link to="/register">
        <Button>Register</Button>
      </Link>
    </div>
  );
}
