import React from 'react'
import CartList from "../components/Cart/CartList"
export default function CartPage({ cartList, setCartList }) {
  return (
    <div>
      <CartList cartList={cartList} setCartList={setCartList} />
    </div>
  );
}
