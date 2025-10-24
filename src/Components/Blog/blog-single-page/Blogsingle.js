import React, { useState, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import BlogData from "../BlogData"
import EmptyFile from "../../../EmptyFile/EmptyFile"
import Headtitle from "../../Home/HeadTitle/Headtitle"


const BlogSingle = () => {
  const { id } = useParams()
  const [item, setItem] = useState(null)

  useEffect(() => {
    let foundItem = BlogData.find((item) => item.id === parseInt(id))
    if (foundItem) {
      setItem(foundItem)
    }
  }, [id])

  return (
    <>
    <Headtitle/>
      

      {item ? (
        <section className="single-page top">
          <div className="container">
            <Link to="/blog" className="primary-btn back">
              <i className="fas fa-long-arrow-alt-left"></i> Go Back
            </Link>

            <article className="content flex_space">
              <div className="main-content">
                <img
                  src={item.cover}
                  alt={item.title}
                  style={{ width: "100%", borderRadius: "10px" }}
                />

                <div className="category flex_space">
                  <span>{item.date}</span>
                  <label>{item.catgeory}</label>
                </div>

                <h1>{item.title}</h1>
                <p>{item.desc}</p>
                <p>{item.desc}</p>

                <h2>Two Column Text Sample</h2>

                <div className="para flex_space">
                  <p>{item.para}</p>
                  <p>{item.para}</p>
                </div>
              </div>

              <div className="side-content">
                <div className="category-list">
                  <h1>Categories</h1>
                  <hr />
                  <ul>
                    {BlogData.map((blog) => {
                      return (
                        <li key={blog.id}>
                          <i className="far fa-play-circle"></i>
                          {blog.catgeory}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </section>
      ) : (
        <EmptyFile />
      )}
    </>
  )
}

export default BlogSingle
