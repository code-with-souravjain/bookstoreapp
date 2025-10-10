import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };

    try {
      const res = await axios.post("http://localhost:5001/user/login", userInfo);
      if (res.data) {
        toast.success("Logged in Successfully");
        localStorage.setItem("Users", JSON.stringify(res.data.user));
        document.getElementById("my_modall").close();
        window.location.reload();
      }
    } catch (err) {
      if (err.response && err.response.status === 401) {
        // ✅ If backend returns 401 (Unauthorized)
        toast.error("Wrong email or password");
      } else if (err.response) {
        // ✅ Other backend error messages
        toast.error(err.response.data.message || "Login failed");
      } else {
        // ✅ Network or unexpected error
        toast.error("Something went wrong, please try again");
      }
      console.log(err);
    }
  };

  return (
    <div>
      <dialog id="my_modall" className="modal bg-transparent backdrop:bg-transparent">
        <div className="modal-box px-7 py-10 ">
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            {/* ✕ Close button */}
            <Link
              to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              onClick={() => document.getElementById("my_modall").close()}
            >
              ✕
            </Link>

            <h3 className="font-bold text-lg">Login</h3>
            <div className="mt-4 space-y-4">
              <label>Email</label> <br />
              <input
                type="email"
                placeholder="Enter Your Email"
                className="w-95 px-3 py-2 border rounded-md outline-none"
                {...register("email", { required: true })}
              />
              {errors.email && (
                <span className="text-sm text-red-500">This field is required</span>
              )}
              <br />

              <label>Password</label> <br />
              <input
                type="password"
                placeholder="Enter Your Password"
                className="w-95 px-3 py-2 border rounded-md outline-none"
                {...register("password", { required: true })}
              />
              {errors.password && (
                <span className="text-sm text-red-500">This field is required</span>
              )}
            </div>

            <div className="mt-6 flex justify-between items-center">
              <button className="bg-pink-500 text-white rounded-md px-5 py-2 cursor-pointer hover:bg-slate-700">
                Login
              </button>

              <p>
                Not Registered?{" "}
                <Link to={"/sinup"} className="cursor-pointer text-blue-500">
                  Signup
                </Link>
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default Login;
