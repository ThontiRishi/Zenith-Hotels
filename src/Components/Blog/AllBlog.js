import React, { useState } from 'react'
import BlogData from './BlogData'
import BlogCard from './BlogCard'
import './BlogHome.css'

export default function AllBlog() {

    const [items, setItems] = useState(BlogData)
  return (
    <>
    <section className='blog top'>
        <div className='container'>
            <div className='content grid'>
                {items.map((item)=>{
                    return <BlogCard key = {item.id} item = {item}/>
                 
                })}
                
               


            </div>
        </div>
    </section>
      
    </>
  )
}
