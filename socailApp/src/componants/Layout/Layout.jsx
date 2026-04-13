import React from 'react'
import NavbarCombonant from '../NavbarCombonant/NavbarCombonant'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'

export default function Layout() {
  return <>
     <NavbarCombonant/>
      <div className="w-[80%] mx-auto my-5">
        <Outlet/>
      </div>
      <Footer/>
  </>
}
