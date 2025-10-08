import React from "react";
import list from "../../public/list.json";

// react slick slider
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Slider from "react-slick";
import Cards from "./Cards";

const Freebook = () => {
  const filterData = list.filter((elem) => elem.category === "Free");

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
                filterData.map((bookdata)=>{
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
