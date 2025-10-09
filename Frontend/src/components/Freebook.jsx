import React from "react";
import { useState } from 'react';
import { useEffect } from 'react';

import axios from "axios";

// react slick slider
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Slider from "react-slick";
import Cards from "./Cards";

const Freebook = () => {

   const [book, setBook] = useState([])
   useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:5001/book");
        const data = res.data.filter((elem) => elem.category === "Free")
        console.log(data);
        setBook(data);
      } catch (error) {
        console.log("Error fetching books:", error);
      }
    };

    getBook();
  }, []);

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 ">
        <div>
          <h1 className="text-3xl  md:text-4xl font-bold text-center">
            Free Learning <span className="text-pink-500 underline">Books</span>
          </h1>
          <p className="py-3 text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat
            accusantium cumque amet temporibus ipsum fugit .
          </p>
        </div>

        <div>
          <Slider {...settings}>
             {
                book.map((bookdata)=>{
                  return  <Cards bookdata = {bookdata} key={bookdata.id} />
                })
             }
          </Slider>
        </div>
      </div>
    </>
  );
};

export default Freebook;
