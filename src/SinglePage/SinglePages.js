import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import "./singlepage.css";
import Headtitle from "../Components/Home/HeadTitle/Headtitle";
import EmptyFile from "../EmptyFile/EmptyFile";
import Sdata from "../Components/Destination/SData";

const SinglePage = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    let foundItem = Sdata.find((data) => data.id === parseInt(id));
    if (foundItem) {
      setItem(foundItem);
    }
  }, [id]);

  return (
    <>
      <Headtitle />

      {item ? (
        <section className="single-page top">
          <div className="container">
            <Link to="/destination" className="primary-btn back">
              <i className="fas fa-long-arrow-alt-left"></i> Go Back
            </Link>

            {/* --------- main-content--------- */}
            <article className="content flex">
              <div className="main-content">
                <img src={item.image} alt={item.title} />
                <p>{item.desc}</p>
                <p>{item.desc}</p>

                <div className="para flex_space">
                  <p>{item.sidepara}</p>
                  <p>{item.sidepara}</p>
                </div>

                <h1>What is the {item.title} City?</h1>
                <p>{item.desc}</p>

                {/* Only show extra images if they exist */}
                <div className="image grid1">
                  {item.paraImage_one && (
                    <img src={item.paraImage_one} alt={item.title + " extra 1"} />
                  )}
                  {item.paraImage_two && (
                    <img src={item.paraImage_two} alt={item.title + " extra 2"} />
                  )}
                </div>

                <p>{item.desc}</p>
              </div>

              {/* --------- side-content--------- */}
              <div className="side-content">
                <div className="box">
                  <h2>How can we help you?</h2>
                  <p>{item.sidepara}</p>
                  <button className="outline-btn">
                    <i className="fa fa-phone-alt"></i> Contact Us
                  </button>
                </div>

                <div className="box2">
                  <p>{item.sidepara}</p>
                </div>
              </div>
            </article>
          </div>
        </section>
      ) : (
        <EmptyFile />
      )}
    </>
  );
};

export default SinglePage;
