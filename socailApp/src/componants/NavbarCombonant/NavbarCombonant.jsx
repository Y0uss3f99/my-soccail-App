import React, { useContext } from 'react'
import { NavLink, useNavigate } from "react-router-dom"
import { HiAnnotation } from "react-icons/hi";
import { FaHome } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
}from "@heroui/react";
import { Link,  } from 'react-router-dom';
import { UserContext } from '../../Context/UserContext';


export const AcmeLogo = () => {
  return (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
      <path
        clipRule="evenodd"
        d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};
export default function NavbarCombonant() { 
    let navigate = useNavigate()
  
  let {setToken,token}=useContext(UserContext)
  function logout(){
   
    setTimeout(() => {
       navigate(`/login`)
        setToken(null)
         localStorage.removeItem('userToken')
    }, 2000);
   
   

  }
  const navLinkeClass =({isActive}) =>{return`transition ${isActive ? "text-blue-500" : "text-gray-400"}`}
  return<>
     <Navbar>
      <NavbarBrand>
        <AcmeLogo />
        <p className="font-bold text-inherit">Social App</p>
      </NavbarBrand>

      <NavbarContent className="hidden sm:flex gap-4" justify="center">
  {token&&<>
   <NavLink
  to="/"
  className={({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 transition ${
      isActive ? "text-blue-500" : "text-gray-400"
    }`
  }
>
  <FaHome className="text-2xl" />
  <span className="text-medium text-center">Home</span>
</NavLink>
 <NavLink
  to="/notafiction"
  className={({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 transition ${
      isActive ? "text-blue-500" : "text-gray-400"
    }`
  }
>
   <div className="relative">
  <FaBell className="text-2xl" />
 <span className="
  absolute -top-1 -right-1
  flex items-center justify-center
  w-5 h-5
  rounded-full
  bg-red-500
  text-white text-xs font-bold
  shadow-lg
  animate-bounce
">
  1
</span>



   </div>
  <span className="text-medium text-center">Notafiction</span>
  

  
</NavLink>

 
 
  </>}    


      </NavbarContent>
     
      <NavbarContent as="div" justify="end">
        {token?<><Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="secondary"
              name="Jason Hughes"
              size="sm"
              src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile" className="h-14 gap-2">
              <p className="font-semibold">Signed in as</p>
              <p className="font-semibold">zoey@example.com</p>
            </DropdownItem>
           
            <DropdownItem key="help_and_feedback" ><Link to={`profile`}>Profile</Link></DropdownItem>
            <DropdownItem key="logout" color="danger">
             <Link   onClick={logout}>Log Out</Link>
            </DropdownItem>
          </DropdownMenu>
        </Dropdown></>:<>
         <NavLink to={'/register'} className={navLinkeClass} >Register</NavLink>
      <NavLink to={'/login'} className={navLinkeClass} >Login </NavLink> 
      </>}
     
        
      </NavbarContent>
    </Navbar>
  </>
}
