import React from 'react'
import Cards from './Cards'
import "./MostPopular.css"


export default function MostPopular() {
  return (
    <>
      <section className='popular top'>
        <div className='full_container'>
            <div className='heading'>
                <h1>Most Popular Hotel</h1>
                <div className='line'>

                </div>
                <div className='content'>
                    <Cards/>
                </div>
            </div>
        </div>

      </section>
    </>
  )
}
