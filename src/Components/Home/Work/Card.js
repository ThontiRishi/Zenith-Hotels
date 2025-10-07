import React from 'react'

export default function Card(props) {
  return (
    <>
      <div className='box'>
        <div className='img'>
          <img src={props.cover} alt="no-img"/>
        </div>
        <div className='details'> 
          <h2>{props.title}</h2>
          <p>{props.desc}</p>
        </div>
      </div>
    </>
  )
}
