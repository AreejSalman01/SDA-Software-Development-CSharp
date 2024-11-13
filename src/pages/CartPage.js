import React from "react";
import CartList from "../components/Cart/CartList";
export default function CartPage({
  cartList,
  setCartList,
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
}) {
  return (
    <div>
      <CartList
        cartList={cartList}
        setCartList={setCartList}
        setBarOpen={setBarOpen}
        setSnackBarMessage={setSnackBarMessage}
        setSseverity={setSseverity}
      />
    </div>
  );
}
