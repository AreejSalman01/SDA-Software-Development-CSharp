import { Button } from '@mui/material';
import React from 'react'
import { Link } from 'react-router-dom'

import "./NotFoundPage.css"
export default function NotFoundPage() {
  return (
    <div className='not-found'>
      The Page You Are looking for is not available
      <Link to="/">
        <Button
          style={{
            borderRadius: 20,
            backgroundColor: "#000B58",
            border: 0,
          }}
          variant="contained"
        >
          Go Home
        </Button>
      </Link>
    </div>
  );
}
