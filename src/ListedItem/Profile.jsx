import React from "react";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
function Profile() {
  return (
    <div className=" flex flex-col   justify-center items-center ">
      <div className="w-full flex items-center justify-between px-4 py-2  ">
        <ul className=" flex items-center    ">
          <li className="  ">
            HUNCHO <br />{" "}
            {/* aling the number of post like with your username like x */}
            <span>12 post </span>
          </li>
        </ul>
        <div className="flex items-center  ">search</div>
      </div>
      <div className="w-full flex flex-col  justify-center items-center   mb-3 py-6      relative bg-gray-50 ">
        {/* COVER IMAGE */}
        <div className="w-full flex  justify-center  rounded-md shadow-md">
          <img
            src="../images/avater1.jpg"
            alt="Cover"
            className="
        w-full  sm:w-[600px] md:w-[700px] lg:w-[800px]
         rounded
        object-cover   h-[250px]
      "
          />
        </div>

        {/* PROFILE IMAGE */}
        <div
          className="
      absolute
      
      w-full lg:right-[20%] right-0 sm:flex sm:justify-center  md:flex md:justify-center flex justify-center lg:mt-10 md:mt-10 sm:mt-5 mt-15 
       "
        >
          <img
            src="../images/avater2.jpg"
            alt="Profile"
            className="
        w-[100px] h-[100px]
        sm:w-[120px] sm:h-[120px]
        lg:w-[150px] lg:h-[150px]
        rounded-full   shadow-lg object-cover
       "
          />
        </div>

        {/* edit button */}
        <div className=" absolute lg:right-[20%] lg:translate-y-[50%] lg:top-[50%]  translate-y-[100%]  md:top-[50%] md:translate-y-[50%] flex justify-center lg:mt-0 md:mt-10  sm:mt-20 mt-25 mb-10">
          <button className="rounded-[2vw] p-2 m-4 border border-gray-400">
            Edit Profile{" "}
          </button>
        </div>

        {/* USER INFO */}
        <div className=" lg:mt-30 md:mt-30 sm:mt-30  mt-25   justify-center items-center ">
          <h2 className="text-xl font-semibold">Michael Adenuga</h2>
          <p className="text-gray-500">@michael_dev</p>
          <p className="text-gray-500">
            <CalendarMonthOutlinedIcon> </CalendarMonthOutlinedIcon>joined feb
            2025
          </p>
          <ul className="flex flex-row gap-3 ">
            <li>
              {" "}
              <span>200</span> followers
            </li>
            <li>
              {" "}
              following <span>100</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex ">
        <ul className=" flex justify-evenly gap-[50px]">
          <li>Post</li>
          <li>media</li>
          <li>like</li>
          <li>
            {/* when you start selling item it come here */} Product listing
          </li>
        </ul>
      </div>
      <hr />
    </div>
  );
}

export default Profile;
