import React from 'react'
import { Outlet } from 'react-router-dom';
import NavBar from '../navbar/NavBar';
import Footer from "../footer/Footer"
export default function Layout({ isAuthenticate, userProfile, LogOutHandler, wishList }) {
  return (
    <div>
      <NavBar
        isAuthenticate={isAuthenticate}
        userProfile={userProfile}
        LogOutHandler={LogOutHandler}
        wishList={wishList}
      />
      <Outlet /> {/*Place child here*/}
      <Footer />
    </div>
  );
}
