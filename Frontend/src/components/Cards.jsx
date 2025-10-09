import React from "react";

const Cards = ({ bookdata }) => {
  return (
    <div className="mt-10 mb-20">
      <div className="card bg-base-100 w-96 shadow-lg hover:scale-105 duration-300 transition-all ">
        <figure>
          <img src={bookdata.image} alt="bookk" />
        </figure>
        <div className="card-body">
          <h2 className="card.title text-lg  font-semibold">
            {bookdata.title}
            <div className="badge badge-secondary ml-35">
              {bookdata.category}
            </div>
          </h2>
          <p className="py-3">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Modi
            repudiandae a est esse accusantium error,me.
          </p>
          <div className="card-actions justify-between">
        
            <div className="cursor-pointer bg-slate-700 text-white px-6 py-2 rounded-md border-2 duration-200">
              ${bookdata.price}
            </div>
            <div className="cursor-pointer hover:bg-pink-500 hover:text-white px-4 py-2 rounded-md border-1 border-slate-500 duration-200">
              Buy Now
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
