import React from "react";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import GppGoodOutlinedIcon from "@mui/icons-material/GppGoodOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import IconButton from "@mui/material/IconButton";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

import exchange from "../../Images/exchange.png";
import "./Footer.css";
import { Link } from "react-router-dom";
export default function Footer() {
  const linkStyle = { textDecoration: "none", color: "#3C3D37" };
  return (
    <div>
      <footer className="footer border-top">
        <div className="features">
          <div className="featureItem">
            <LocalShippingOutlinedIcon fontSize="large" />
            <h3>Free Delivery</h3>
            <p>For Orders Over 300 SAR</p>
          </div>

          <div className="featureItem">
            <GppGoodOutlinedIcon fontSize="large" />
            <h3>Warranted Products</h3>
            <p>All smartphones Warranted for two years</p>
          </div>

          <div className="featureItem">
            <img src={exchange} style={{ width: "30px", height: "30px" }} />
            <h3>Easy Exchange</h3>
            <p>14 Days Exchange Duration</p>
          </div>
        </div>
        <div class="line">
          <hr />
        </div>

        <div className="links">
          <div>
            <h4>About Us</h4>
            <p style={{ maxWidth: "400px" }}>
              Welcome to <span style={{ fontWeight: "900" }}>iSmart</span>,
              Saudi Arabia’s premier destination for the latest smartphones!
              Founded with a passion for technology and a commitment to customer
              satisfaction, we aim to provide the best selection of smartphones
              from top brands like Apple, Samsung, Huawei, and more, all at
              competitive prices.
            </p>
            <span>
              <LocalPhoneOutlinedIcon />
            </span>
            &ensp;0501073903
            <span>
              <br />
              <EmailOutlinedIcon />
            </span>
            &ensp;arej.alkhaldi1@gmail.com
          </div>

          <div className="important-pages">
            <h4>Important Pages</h4>
            <Link to="/" style={linkStyle}>
              Home
            </Link>
            <Link to="/products" style={linkStyle}>
              Products
            </Link>
            <Link to="/" style={linkStyle}>
              Customer Support
            </Link>
          </div>

          <div>
            <h4>Follow Us</h4>
            <IconButton>
              <InstagramIcon fontSize="inherit" />
            </IconButton>

            <IconButton>
              <FacebookIcon fontSize="inherit" />
            </IconButton>

            <IconButton>
              <YouTubeIcon fontSize="inherit" />
            </IconButton>
          </div>
        </div>
      </footer>
    </div>
  );
}
