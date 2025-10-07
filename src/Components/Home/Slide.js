import React, { useState } from 'react'
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import Data from './Data';


export default function Slide({slides}) {
    const [current, setCurrent] = useState(0)
    const length = slides.length

    const nextSlide=()=>{
        setCurrent(current === length -1? 0:current +1 )
    }
    const prevSlide=()=>{
        setCurrent(current === 0? length -1:current -1 )
    }
    if(!Array.isArray(slides) || slides.length <= 0){
        return null
    }
  return (
    <div>
         <section className='slider'>
             <div className='control-btn'>
                <button className='prev' onClick={prevSlide}>
                    <MdKeyboardArrowLeft className='slide-icons'/>
                </button>
                 <button className='next' onClick={nextSlide}>
                    <MdKeyboardArrowRight className='slide-icons'/>
                </button>
             </div>

        
       

        {Data.map((slide,index)=>{
            return(
                <div className={index === current? "slide active":"slide"}  key = {index}>
                    {index === current&& <img src={slide.images} alt = "Home Image"/>}
                     </div>
            )
        })}
        </section>


        <section className='slide-form'>
            <div className='container'>
                <h2> Enjoy Your Holiday</h2>
                <span> Search and Book Hotel</span>

                <form action=''>
                    <input type = "text" placeholder='Search City' name='' id=''/>
                    <div className='flex_space'>
                        <input type = "date" placeholder='Chech In'/>
                        <input type = "date" placeholder='Chech Out'/> 
                    </div>
                     <div className='flex_space'>
                        <input type = "number" placeholder='Adult(s)(+18)'/>
                        <input type = "number" placeholder='Children(0-17)'/> 
                    </div>
                    <input type='number' placeholder='Rooms'/>
                    <input type = "Submit" value ='Search' className='submit'/>


                </form>
            </div>
        </section>
        
      
    </div>
  )
}
