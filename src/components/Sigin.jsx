import React from "react";
import { useNavigate } from "react-router-dom";

function Sigin() {
  const navigate = useNavigate();
  const toGoToRegistration = () => {
    navigate("/registration");
  };

  const toLogin = () => {
    navigate("/login");
  };

  return (
    <div className=" max-w-2xl  mx-auto    border-solid border-green-100 ">
      <div className=" w-full flex flex-col items-center justify-center border-solid border-teal-300">
        <h1 className="font-serif text-center text-xl font-semibold mb-4">
          Welcome to <span className="text-green-600">HUNCHO X</span>
        </h1>
        <p className="text-center text-sm text-gray-600 mb-6">
          Kindly Sign in to Enjoy one of the best feature ever in our own home
          E-commance.
        </p>

        <form className="  flex flex-col items-center justify-center" action="">
          <label htmlFor="">SIGN IN</label>

          <button
            className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
            type="submit"
          >
            <img
              className="w-5 h-5"
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt=""
            />{" "}
            <span>Sign in with Google</span>
          </button>

          <button
            className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
            type="submit"
          >
            <img
              className="w-5 h-5"
              src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
              alt=""
            />{" "}
            <span>Sign in with Apple </span>
          </button>

          <div>
            {" "}
            <span className=" justify-center flex items-center">OR </span>
          </div>

          <button
            type="button "
            onClick={toGoToRegistration}
            className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transitiontext-sm"
          >
            {" "}
            Register with via Email or Phone{" "}
          </button>
          <div>
            <p className="font-serif text-sm">
              By signing up, you agree to the <span>Terms of Service</span> and
              <span>Privacy Policy</span>, including <span>Cookies use</span> .
            </p>
          </div>
          <div>
            <h3>
              Have an account already ?{" "}
              <button type="button" onClick={toLogin}>
                <span>LOGIN</span>
              </button>
            </h3>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Sigin;
