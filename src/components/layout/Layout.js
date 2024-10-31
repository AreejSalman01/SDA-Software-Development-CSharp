import React from 'react'
import { Outlet } from 'react-router-dom';
import NavBar from '../navbar/NavBar';
import Footer from "../footer/Footer"
export default function Layout() {
  return (
    <div>
      <NavBar  />
      <Outlet /> {/*Place child here*/}
      <Footer />
    </div>
  );
}
