import React from "react";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HomeIcon from "@mui/icons-material/Home";
import { Link } from "react-router-dom";
import StoreIcon from "@mui/icons-material/Store";
import { Navbar, Nav, Container, Image } from "react-bootstrap";
import Button from "@mui/material/Button";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import { pink } from "@mui/material/colors";
import ShoppingCartTwoToneIcon from "@mui/icons-material/ShoppingCartTwoTone";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import NavDropdown from "react-bootstrap/NavDropdown";
import PersonIcon from "@mui/icons-material/Person";

import "./NavBar.css";
import logo from "../../Images/ismart.png";
import user from "../../Images/user.png";
import box from "../../Images/box.png";
import logout from "../../Images/logout.png";
export default function NavBar({ isAuthenticate, userProfile, LogOutHandler }) {
  function toggleMenu() {
    let subMenu = document.getElementById("subMen");
    subMenu.classList.toggle("open-menu");
  }
  // const theme = createTheme({
  //   palette: {
  //     primary: {
  //       main: "#A5B68D",
  //     }
  //   }
  // });
  const [value, setValue] = React.useState("home");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    // <div className="nav">
    //   <img src={logo} alt="logo" className="logo" />
    //   {/* <BottomNavigation
    //     sx={{ width: 500, backgroundColor: "transparent" }}
    //     value={value}
    //     onChange={handleChange}
    //   >
    //     <BottomNavigationAction
    //       LinkComponent={Link}
    //       to="/"
    //       label="Home"
    //       value="home"
    //       icon={<HomeIcon />}
    //     />
    //     <BottomNavigationAction
    //       LinkComponent={Link}
    //       to="/products"
    //       label="Products"
    //       value="products"
    //       icon={<StoreIcon />}
    //     />
    //     <BottomNavigationAction
    //       LinkComponent={Link}
    //       to="/wishList"
    //       label="Wishlist"
    //       value="wishlist"
    //       icon={<FavoriteIcon />}
    //     />
    //   </BottomNavigation> */}

    //   <Link to="/">Home</Link>
    //   <Link to="/products">Products</Link>
    //   <Link to="/wishList">wishList</Link>
    //   <Link to="/login">Login</Link>
    // </div>
    <Navbar
      style={{ backgroundColor: "#fff" }}
      // bg="dark"
      // variant="dark"
      className=" navbar navbar-expand-lg navbar-light bg-light border-bottom"
    >
      <Container>
        <Nav className="ml-auto">
          <div className="home">
            <Nav.Link href="/">Home</Nav.Link>
          </div>
          {userProfile && userProfile.role === "Admin" ? (
            ""
          ) : (
            <div style={{ display: "flex" }}>
              <Nav.Link href="/products">Products</Nav.Link>
              <Nav.Link href="/wishlist">Wish List</Nav.Link>
            </div>
          )}
          <div>
            <Nav.Link href="/aboutUs">About Us</Nav.Link>
          </div>
        </Nav>
        <Navbar.Brand href="/">
          <Image
            src={logo}
            width="70"
            height="80"
            className="d-inline-block align-top"
            alt="Logo"
          />
        </Navbar.Brand>
        <Nav className="ml-auto">
          {/* <Nav.Link href="#">Articles</Nav.Link> */}
          {/* <button
            style={{
              backgroundColor: "#A5B68D",
              borderRadius: 50,
              color: "black",
            }}
            class="btn btn-sm btn-outline-secondary"
            type="button"
          >
            Main button
          </button> */}
          {isAuthenticate && userProfile.role === "Admin" ? (
            <Nav.Link href="/dashboard">Dashboard</Nav.Link>
          ) : (
            <BottomNavigationAction
              LinkComponent={Link}
              to="/cart"
              icon={<ShoppingCartOutlinedIcon />}
            />
          )}
          {isAuthenticate ? (
            // <Link to="/profile">
            //   <Button
            //     variant="outlined"
            //     style={{
            //       border: 0,
            //       backgroundColor: "#000B58",
            //       borderRadius: 50,
            //       color: "#fff",
            //       marginLeft: 15,
            //     }}
            //   >
            //     Welcome {userProfile.firstName}
            //   </Button>
            // </Link>
            <Button
              variant="outlined"
              style={{
                border: 0,
                // backgroundColor: "#000B58",
                borderRadius: 50,
                color: "#fff",
                marginLeft: 15,
              }}
            >
              <NavDropdown
                style={{ color: "#fff" }}
                title={` Welcome ${userProfile.firstName}`}
                id="basic-nav-dropdown"
              >
                <NavDropdown.Item href="/profile">
                  <img src={user} className="dropDownImg" />
                  Profile
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action/3.4" onClick={LogOutHandler}>
                  <img src={logout} className="dropDownImg" />
                  Log Out
                </NavDropdown.Item>
              </NavDropdown>
            </Button>
          ) : (
            <Link to="/login">
              <Button
                variant="outlined"
                style={{
                  border: 0,
                  backgroundColor: "#000B58",
                  borderRadius: 50,
                  color: "#fff",
                  width: 90,
                  marginLeft: 15,
                }}
              >
                Login
              </Button>
            </Link>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
}
