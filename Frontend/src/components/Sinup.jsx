import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Login from './Login'
import { useForm } from "react-hook-form";
import axios from "axios"
import { toast } from 'react-toastify';

const Signup = () => {

  const location = useLocation()
  const navigate = useNavigate()
  const from = location.state?.from?.pathname || "/"

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.fullname,
      email: data.email,
      password: data.password
    }

    await axios.post("http://localhost:5001/user/signup", userInfo)
      .then((res) => {
        console.log(res.data)
        if (res.data) {
          toast.success("Signup Successfully")
          localStorage.setItem("Users", JSON.stringify(res.data.user))
          navigate(from, { replace: true }) // ✅ FIXED HERE
        }
      })
      .catch((err) => {
        console.log(err)
        toast.error("Error: " + (err.response?.data?.message || "Something went wrong"))
      })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg px-8 py-10 w-full max-w-md relative">
        <button
          onClick={() => navigate('/')}
          className="absolute top-3 right-3 text-gray-500 hover:text-pink-500 text-2xl cursor-pointer font-bold"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Signup</h2>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block font-medium mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-pink-400"
              {...register("fullname", { required: true })}
            />
            {errors.fullname && <span className="text-sm text-red-500">This field is required</span>}
          </div>

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-pink-400"
              {...register("email", { required: true })}
            />
            {errors.email && <span className="text-sm text-red-500">This field is required</span>}
          </div>

          <div>
            <label className="block font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-pink-400"
              {...register("password", { required: true })}
            />
            {errors.password && <span className="text-sm text-red-500">This field is required</span>}
          </div>

          <button
            type="submit"
            className="w-full bg-pink-500 text-white rounded-md py-2 hover:bg-pink-600 transition"
          >
            Signup
          </button>
        </form>

        <p className="text-center text-md mt-5">
          Already have an account?{' '}
          <button
            className="text-blue-500 hover:underline"
            onClick={() => {
              document.getElementById("my_modall").showModal()
            }}
          >
            Login
          </button>
          <Login />
        </p>
      </div>
    </div>
  )
}

export default Signup
