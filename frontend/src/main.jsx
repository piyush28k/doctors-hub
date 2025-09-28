import React from 'react'
import './index.css'
import Layout from './Layout.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import ReactDOM from 'react-dom/client'
import Doctors from './components/Doctors.jsx'
import DoctorDetails from './components/DoctorDetails.jsx'
import Reports from './components/Reports.jsx'
import Blogs from './components/Blog.jsx'

import Home from './components/Home.jsx'
import  AuthProvider from './context/AuthProvider.jsx'




const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='' element={<Home/>}/>
      <Route path='Doctors' element={<Doctors/>}/>
       <Route path="/Doctor/:id" element={<DoctorDetails />} />
      <Route path='Reports' element={<Reports/>}/>
      <Route path='Blogs' element={<Blogs/>}/>
      
      {/* <Route path='Explore/job/:id' element={<JobDetail/>}/> */}

    </Route>
  )
)


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router}/>
    </AuthProvider>
  </React.StrictMode>,
)
