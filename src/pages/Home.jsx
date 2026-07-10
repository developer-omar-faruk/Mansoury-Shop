import React from 'react'
import HomeHero from '../components/HomeHero'
import HotDeals from '../components/HotDeals'
import HomeProducts from '../components/HomeProducts'
import ProductFrame from '../components/ProductFrame'

function Home() {
  return (
    <div>
      <HomeHero/>
      <HotDeals/>
      <ProductFrame/>
      <HomeProducts/>
    </div>
  )
}

export default Home
