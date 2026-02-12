import React from 'react'
import Breadcrumb from '../Components/Breadcrumb'
import About from '../Components/About'

export default function Aboutus() {
  return (
   <div className="page-content">
    <Breadcrumb title={"About Us"}></Breadcrumb>
    <About></About>
   </div>
  )
}
