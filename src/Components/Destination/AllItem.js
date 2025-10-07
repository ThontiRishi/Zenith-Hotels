import React, { useState } from 'react'
import DCard from './DCard'
import Sdata from './SData'
import "../Gallery/Gallery.css"
import "./destination.css"   // fixed import path

export default function AllItem() {
  const [items, setItems] = useState(Sdata)

  return (
    <section className="gallery desi mtop">
      <div className="container">
        <div className="content grid">
          {items.map((item) => (
            <DCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
