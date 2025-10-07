import React from 'react'
import AllItem from '../../Destination/AllItem'
import "../popular/MostPopular.css"


export default function DestinationHome() {
  return (
    <div>
       <section className='popular top'>
            <div className='full_container'>
                <div className='heading'>
                    <h1> Most Popular Destination </h1>
                    <div className='line'></div>
                </div>
                <div className='content'>
                    <AllItem/> 
                </div>
            </div>
       </section>
      
    </div>
  )
}
