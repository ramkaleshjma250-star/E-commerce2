import React from 'react'
import Breadcrumb from '../Components/Breadcrumb'
import FeaturedPeoducts from '../Components/FeaturedPeoducts'

export default function Feature() {
  return (
    <>
    <div className="page-content">
        <Breadcrumb title={"Latest Feature"}></Breadcrumb>
       <FeaturedPeoducts></FeaturedPeoducts>
    </div>
    </>
  )
}
