import React from 'react'
import BannerSlider from '../Components/BannerSlider'
import FeaturedPeoducts from '../Components/FeaturedPeoducts'
import LatestProducts from '../Components/LatestProducts'
import LatestOffer from '../Components/LatestOffer'
import TopCategories from '../Components/TopCategories'
import NewsLater from '../Components/NewsLater'

export default function HomePage() {
  return (
 <>
 <div className="page-content">
    <BannerSlider></BannerSlider>
    <FeaturedPeoducts></FeaturedPeoducts>
    <LatestProducts></LatestProducts>
    <LatestOffer></LatestOffer>
    <TopCategories></TopCategories>
    <NewsLater></NewsLater>
 </div>
 </>
  )
}
