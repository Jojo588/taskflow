import React from 'react'
import "./App.css"
import Topsection from './components/Topsection'
import AppFeatures from './components/AppFeatures'
import Reviews from './components/Reviews'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='app-component'>
      <Topsection />
      <AppFeatures />
      <Reviews />
      <Pricing />
      <Footer />


    </div>
  )
}

export default App