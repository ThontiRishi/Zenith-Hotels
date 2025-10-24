import React from "react";
import Headtitle from '../Home/HeadTitle/Headtitle';

import Card from "./Card";
import GalleryData from "./GalleryData";
import "./Gallery.css";

export default function Gallery() {
  return (
    <>
      <Headtitle />

      <section className="gallery top">
        <div className="container grid">
          {GalleryData.map((value, index) => (
            <Card key={index} images={value.img} title={value.title} />
          ))}
        </div>
      </section>
    </>
  );
}
