import React from 'react'
import Slide from './Slide'
import Data from './Data'
import './home.css'

export default function Hero() {
  return (
    <div>
      <Slide slides = {Data}/>  
    </div>
  )
}
