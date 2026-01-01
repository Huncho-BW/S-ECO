import React from "react";

function Registration() {
  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center ">
      <h1>Register With via </h1>
      <form className="flex flex-col gap-4" action="">
        <input
          type="email"
          placeholder="Email"
          className="border-[2px] rounded-lg h-10 p-4 outline-[2px]   focus:border-blue-400 outline-none "
        />
        <input
          type="password"
          name=""
          placeholder="Password"
          className="border-[2px] rounded-lg h-10 p-4 outline-[2px]   focus:border-blue-400 outline-none"
        />
        <label htmlFor="">
          Dont Disclose Your HUNCHO X password to anyone{" "}
        </label>
        <input
          type="text"
          placeholder="First Name"
          className="border-[2px] rounded-lg h-10 p-4 outline-[2px]   focus:border-blue-400 outline-none"
        />
        <input
          type="text"
          placeholder="Last Name"
          className="border-[2px] rounded-lg h-10 p-4 outline-[2px]  focus:border-blue-400 outline-none"
        />
        <input
          type="tel"
          name=""
          placeholder="Phone Number"
          className="border-[2px] rounded-lg h-10 p-4 outline-[2px]   focus:border-blue-400 outline-none"
        />

        <div>
          <input
            className="accent-black hover:accent-blue-500"
            type="checkbox"
            name=""
            id=""
          />{" "}
          <label htmlFor="">I Agree to the terms and Condition </label>
        </div>
        <button
          className="w-full flex items-center justify-center gap-2 border border-blue-500 py-2 rounded-lg hover:bg-blue-100 transition"
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Registration;
