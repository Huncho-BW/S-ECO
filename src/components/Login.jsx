import React from "react";

function Login() {
  return (
    <div className=" max-w-2xl  mx-auto    border-solid border-green-100 ">
      <div className="font-serif text-center text-xl font-semibold mb-4">
        <h1 className="font-serif text-center text-xl font-semibold mb-4">
          Welcome to <span className="text-green-600">HUNCHO X</span>
        </h1>
        <p className="text-center text-sm text-gray-600 mb-6">
          Kindly Login to Enjoy our Best E-commance Feature .
        </p>

        <form action="flex flex-col items-center justify-center">
          <div className="w-full flex flex-col items-center justify-center gap-2  py-2 ">
            <label className="" htmlFor="">
              Username or Email
            </label>
            <input className="border rounded-xl  " type="text" />
            <label className="" htmlFor="">
              Passowrd
            </label>
            <input
              className="border rounded-xl  "
              autoComplete
              type="password"
            />
          </div>
          <div>
            <button
              className="w-full flex items-center justify-center gap-2 border border-blue-500 py-2 rounded-lg hover:bg-blue-100 transition"
              type="submit"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
