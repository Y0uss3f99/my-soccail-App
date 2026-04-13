import React, { Children } from 'react'
import {createBrowserRouter, RouterProvider } from 'react-router-dom'
import Register from './componants/Register/Register'
import Layout from './componants/Layout/Layout'
import GetAllPosts from './componants/GetAllPosts/GetAllPosts'
import CreatePost from './componants/CreatePost/CreatePost'
import Notfound from './componants/Notfound/Notfound'
import Login from './componants/Login/Login'
import Home from './componants/Home/Home'
import Profile from './componants/Profile/Profile'
import Logout from './componants/Logout/Logout'
import UserContextProvider from './Context/UserContext'
import ProtectedRoute from './componants/ProtectedRoute/ProtectedRoute'
import PublicRoute from './componants/PublicRoute/PublicRoute'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import PostDetails from './componants/PostDetails/PostDetails'
import Notafiction from './componants/Notafiction/Notafiction'
import { Toaster } from 'react-hot-toast'

const query = new QueryClient()
export default function App() {
  const x = createBrowserRouter([
    {path:"",  element:<Layout/>, children:[
      {index:true, element:<ProtectedRoute><Home/></ProtectedRoute> },
      {path:"register", element:<PublicRoute><Register/></PublicRoute>},
      {path:"profile", element: <ProtectedRoute><Profile/></ProtectedRoute> },
      {path:"postDetails/:id", element: <ProtectedRoute><PostDetails/></ProtectedRoute> },
      {path:"login", element:<PublicRoute><Login/> </PublicRoute> },
      {path:"notafiction", element:<Notafiction/>  },
      {path:"logout", element:<Logout/> },
      {path:"getallposts", element:<GetAllPosts/> },
      {path:"createpost", element:<CreatePost/> },
      {path:"*", element:<Notfound/> },
    ]}
  ])
  return<>
  <UserContextProvider>
    
    <QueryClientProvider client={query}>
  <RouterProvider router={x}></RouterProvider>  
  <Toaster />
  <ReactQueryDevtools/>
    </QueryClientProvider>
  
  </UserContextProvider>
  
  </>
}
