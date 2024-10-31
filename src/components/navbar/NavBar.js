import React from "react";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HomeIcon from "@mui/icons-material/Home";
import { Link } from "react-router-dom";
import StoreIcon from "@mui/icons-material/Store";

import "./NavBar.css";
import logo from "../../Images/logo.png"

export default function NavBar() {
  const [value, setValue] = React.useState("home");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div className="nav">
      <img src={logo} alt="logo" className="logo" />
      {/* <BottomNavigation
        sx={{ width: 500, backgroundColor: "transparent" }}
        value={value}
        onChange={handleChange}
      >
        <BottomNavigationAction
          LinkComponent={Link}
          to="/"
          label="Home"
          value="home"
          icon={<HomeIcon />}
        />
        <BottomNavigationAction
          LinkComponent={Link}
          to="/products"
          label="Products"
          value="products"
          icon={<StoreIcon />}
        />
        <BottomNavigationAction
          LinkComponent={Link}
          to="/wishList"
          label="Wishlist"
          value="wishlist"
          icon={<FavoriteIcon />}
        />
      </BottomNavigation> */}

      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/wishList">wishList</Link>
      <Link to="/login">Login</Link>
    </div>
  );
}
