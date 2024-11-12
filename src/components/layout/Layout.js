import React from 'react'
import { Outlet } from 'react-router-dom';
import NavBar from '../navbar/NavBar';
import Footer from "../footer/Footer"
export default function Layout({ isAuthenticate, userProfile, LogOutHandler }) {
  return (
    <div>
      <NavBar
        isAuthenticate={isAuthenticate}
        userProfile={userProfile}
        LogOutHandler={LogOutHandler}
      />
      <Outlet /> {/*Place child here*/}
      <Footer />
    </div>
  );
}
