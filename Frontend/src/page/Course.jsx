import React from 'react'
import Cards from "../components/Cards";
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios'

const Course = () => {

   const [book, setBook] = useState([])
   useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:5001/book");
        console.log(res.data);
        setBook(res.data);
      } catch (error) {
        console.log("Error fetching books:", error);
      }
    };

    getBook();
  }, []);
  return (
    <>
      <div className='max-w-screen-2xl container mx-auto md:px-20'>
        <div className='mt-30 items-center justify-center text-center'>
          <h1 className='text-2xl font-bold md:text-4xl'>
            We're delight you to have you <span className='text-pink-500'>Here :)</span>
          </h1>
          <p className='mt-12'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate maiores, necessitatibus ipsum rerum perferendis error cupiditate earum libero porro amet iusto dolorum reiciendis dolores, fugiat exercitationem cumque consequatur!
          </p>
          <Link to={"/"}><button className='bg-pink-500 text-white px-6 py-2 mt-6 hover:bg-slate-800 duration-300 rounded'>
            Back
          </button></Link>
        </div>

        <div className='mt-10 grid grid-cols-1 md:grid-cols-3'>
          {book.map((elem) => (
            <Cards key={elem.id} bookdata={elem} />
          ))}
        </div>
      </div>
    </>
  )
}

export default Course
