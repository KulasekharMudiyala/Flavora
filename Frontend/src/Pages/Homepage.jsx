import React from 'react'
import Banner from '../components/Banner'
import Trending from '../components/Trending'
import Categories from '../components/Categories'

const Homepage = () => {
  return (
    <div>
      <Banner/>
      <Trending/>
      <Categories/>
    </div>
  )
}

export default Homepage