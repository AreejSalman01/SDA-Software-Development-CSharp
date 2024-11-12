import React from 'react'
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';

import emptyPaper from "../../Images/emptyPaper.png"
import "./Wishlist.css"
export default function WishList() {
  return (
    <div>
      <div className="empty-wishlist">
        <h1>No Items Found!</h1>
        <img src={emptyPaper} style={{ height: 200, width: 200 }} />
        <p>Explore more and shorlist some options</p>
        <Link to="/products">
          <Button variant="contained">SHOP NOW</Button>
        </Link>
      </div>
    </div>
  );
}
