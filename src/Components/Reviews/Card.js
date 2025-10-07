import React from 'react'
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";

export default function Card(props) {
  return (
    <>
        <div className='box'>
            <i className='fa fa-quote-left'></i>
            <div className='para'>
                <p>{props.desc}</p>
            </div>
            <hr/>
            <div className='details flex '>
                <img  src={props.profile} alt=''/>
                 <div className='name'>
                <h3>{props.name}</h3>
                
                <div className='ratings'>
                  <FaStar/>
                  <FaStar/>
                  <FaStar/>
                  <FaStar/>
                  <FaStarHalfAlt/>
                </div>
            </div>
            </div>
           

        </div>
      
    </>
  )
}
