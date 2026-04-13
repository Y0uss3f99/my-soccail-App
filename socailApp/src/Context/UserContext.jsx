import { createContext, useEffect, useState } from "react";
import {  } from "react-router-dom";



export let UserContext = createContext()




export default function UserContextProvider({ children }) {
  const [token, setToken] = useState('')

  useEffect(() => {
    const savedToken = localStorage.getItem('userToken')
    if (savedToken) {
      setToken(savedToken)
    }
  }, [])

  return (
    <UserContext.Provider value={{ token, setToken }}>
      {children}
    </UserContext.Provider>
  )
}

