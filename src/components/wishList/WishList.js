import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";

import emptyPaper from "../../Images/emptyPaper.png";
import "./Wishlist.css";
import WishlistItem from "./WishlistItem";
import "../Cart/Cart.css";
export default function WishList({ wishList, setWishList }) {
  if (wishList.length === 0)
    return (
      <div>
        <div className="empty-wishlist">
          <h1>No Items Found!</h1>
          <img src={emptyPaper} style={{ height: 200, width: 200 }} />
          <p>Explore more and shorlist some options</p>
          <Link to="/products">
            <Button
              variant="contained"
              style={{ borderRadius: 20, backgroundColor: "#000B58" }}
            >
              SHOP NOW
            </Button>
          </Link>
        </div>
      </div>
    );
  return (
    <div>
      <div className="cart">
        {/* disply, with three buttons and functionalities */}
        <div className="title">
          <p>
            <span>
              <FavoriteIcon fontSize="large" />
            </span>
            &nbsp;Wish List
          </p>
        </div>
        <div className="cartItems">
          {wishList.map((item) => {
            return (
              <WishlistItem
                item={item}
                key={item.productId}
                wishList={wishList}
                setWishList={setWishList}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
