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
import Badge from "@mui/material/Badge";

import "./NavBar.css";
import logo from "../../Images/ismart.png";
import user from "../../Images/user.png";
import logout from "../../Images/logout.png";
export default function NavBar({ isAuthenticate, userProfile, LogOutHandler }) {
  const [value, setValue] = React.useState("home");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Navbar
      style={{ backgroundColor: "#fff" }}
      className=" navbar navbar-expand-lg navbar-light bg-light border-bottom"
    >
      <Container>
        <Nav className="ml-auto">
          <div className="home option">
            <Nav.Link
              style={{ color: "black" }}
              onMouseOver={(e) => (e.target.style.color = "white")}
              onMouseOut={(e) => (e.target.style.color = "black")}
              href="/"
            >
              Home
            </Nav.Link>
          </div>

          <div style={{ display: "flex" }}>
            {userProfile && userProfile.role === "Admin" ? (
              ""
            ) : (
              <div className="option">
                <Nav.Link
                  style={{ color: "black" }}
                  onMouseOver={(e) => (e.target.style.color = "white")}
                  onMouseOut={(e) => (e.target.style.color = "black")}
                  href="/products"
                >
                  Products
                </Nav.Link>
              </div>
            )}

            {userProfile && userProfile.role === "Admin" ? (
              ""
            ) : (
              <div className="option">
                <Nav.Link
                  style={{ color: "black" }}
                  onMouseOver={(e) => (e.target.style.color = "white")}
                  onMouseOut={(e) => (e.target.style.color = "black")}
                  href="/wishlist"
                >
                  Wish List
                </Nav.Link>
              </div>
            )}
          </div>

          <div className="option">
            <Nav.Link
              style={{ color: "black" }}
              onMouseOver={(e) => (e.target.style.color = "white")}
              onMouseOut={(e) => (e.target.style.color = "black")}
              href="/aboutUs"
            >
              About Us
            </Nav.Link>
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
          {isAuthenticate && userProfile.role === "Admin" ? (
            <div className="option">
              <Nav.Link
                style={{ color: "black", marginTop: 5 }}
                onMouseOver={(e) => (e.target.style.color = "white")}
                onMouseOut={(e) => (e.target.style.color = "black")}
                href="/dashboard"
              >
                Dashboard
              </Nav.Link>
            </div>
          ) : (
            <BottomNavigationAction
              LinkComponent={Link}
              to="/cart"
              icon={<ShoppingCartOutlinedIcon />}
            />
          )}
          {isAuthenticate ? (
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
