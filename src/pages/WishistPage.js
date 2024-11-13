import React from 'react'
import WishList from '../components/wishList/WishList'

export default function WishistPage({wishList, setWishList}) {
  return (
    <div>
      <WishList wishList={wishList} setWishList={setWishList} />
    </div>
  );
}
