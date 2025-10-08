import React from "react";
import { useForm } from "react-hook-form";

const Contact = () => {

  const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm();
    
      const onSubmit = (data) => console.log(data);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form onSubmit={handleSubmit(onSubmit)} 
        className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-4">Contact Us</h2>

        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400" {...register("Full Name", { required: true })}
          />
           <br />
              {errors.password && <span className="text-sm text-red-500">This field is required</span>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            {...register("Email", { required: true })}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
           <br />
              {errors.password && <span className="text-sm text-red-500">This field is required</span>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            name="message"
            {...register("Message", { required: true })}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>
           <br />
              {errors.password && <span className="text-sm text-red-500">This field is required</span>}
        </div>

        <button
          type="submit"
          className="w-full bg-slate-700 text-white py-3 cursor-pointer rounded-lg hover:bg-pink-600 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
