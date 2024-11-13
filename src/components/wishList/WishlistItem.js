import React from "react";
import { Button } from "@mui/material";

export default function WishlistItem({ item, wishList, setWishList }) {
  function removeItem(id) {
    const newWishList = wishList.filter((item) => item.productId !== id);
    setWishList(newWishList);
    localStorage.setItem("wishlist", JSON.stringify(newWishList));
  }
  return (
    <div>
      <div className="cartItem">
        <img src={item.imageUrl} />
        <div className="description">
          <h3>{item.productName}</h3>
          <h4>{item.price}&nbsp;(SAR)</h4>

          <div className="action-btn">
            <Button
              variant="contained"
              onClick={() => removeItem(item.productId)}
              style={{
                borderRadius: 20,
                backgroundColor: "#000B58",
                fontSize: "small",
              }}
            >
              Remove
            </Button>
            {/* <Button style={{ fontSize: "small" }} variant="contained">
              Move to Cart
            </Button> */}
          </div>
        </div>
      </div>
    </div>
  );
}
