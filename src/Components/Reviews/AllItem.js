import React from 'react'
import { TbDatabase } from 'react-icons/tb'
import Card from './Card'
import Tdata from './Tdata'
import './Reviews.css'

export default function AllItem() {
  return (
    <>
    <section className='Reviews mtop'>
        <div className='container grid1'>
            {Tdata.map((value, index)=>{
                return <Card key={index} {...value}/>
            })}

        </div>

    </section>
      
    </>
  )
}
