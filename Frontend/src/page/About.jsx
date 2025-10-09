import React from 'react'
import books from "../../public/books.png"

const About = () => {
  return (
    <div className="max-w-screen-2xl  container mx-auto md:px-20 px-5 py-10 flex flex-col md:flex-row my-10">
          <div className="md:1/2 w-full  md:mt-32 order-2 md:order-1">
            <div className="space-y-4 md:space-y-8">
              <h1 className="text-[25px] md:text-4xl  font-bold ">
                About Us{" "}
                <span className="text-pink-500 underline">Know me more</span>{" "}
              </h1>
              <p className="text-[15px] md:text-xl text-justify">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vero
                veritatis recusandae minima nemo voluptas distinctio explicabo est
                aliquam fugit quos qui, quasi alias eveniet laborum quia ducimus
                aliquid accusantium tempora magnam unde dicta tempore hic quidem!
                Iure magni nemo rem cupiditate facere ipsam sequi dolorum?
              </p>
            <label className="input validator">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" placeholder="mail@site.com" required />
            </label>
            </div>
            <button className="btn btn-secondary mt-5">Read More</button>
    
            <div className="validator-hint hidden">Enter valid email address</div>
          </div>
          <div className="order-1 md:1/2 w-full md:pl-30 ">
          <img  src={books} alt="" />
          </div>
        </div>
  )
}

export default About
