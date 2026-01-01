import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios, { all } from "axios";
import Imagehead from "./HeadingImage";

import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";
import ThreeDRotation from "@mui/icons-material/ThreeDRotation";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import BarChartIcon from "@mui/icons-material/BarChart";
import RepeatIcon from "@mui/icons-material/Repeat";

import AddCommentOutlinedIcon from "@mui/icons-material/AddCommentOutlined";

function Brand() {
  const [allmedia, setAllmedia] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [allFilteredData, setAllFilteredData] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/video");
        console.log(
          "this is the frontend respond TO ALL VIDEO IN THE HOME PAGE ",
          res.data.allVideos
        );
        setAllmedia(res.data.allVideos);
      } catch (err) {
        console.error("the api for video error : ", err);
      }
    };

    fetchVideos(); // call it
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/product");
        console.log(
          "This is my listed Product best items : ",
          res.data.allproductListing
        );
        setAllProducts(res.data.allproductListing);
      } catch (err) {
        console.error(" the product Fetch has an Error :", err);
      }
    };
    fetchProduct(); // call it back
  }, []);

  let allBranidMedia = [...allmedia, ...allProducts];
  console.log("this is all brand media ", allBranidMedia);

  const filterBrand = async () => {
    const shuff = async (allBranidMedia) => {
      for (let i = allBranidMedia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allBranidMedia[i], allBranidMedia[j]] = [
          allBranidMedia[j],
          allBranidMedia[i],
        ];
      }
      const allShuffledData = shuff;

      window.addEventListener("scroll", () => {
        if (scrollY > 200) {
          const allFilteredData = allShuffledData.slice(0, 20);
          setAllFilteredData(allFilteredData);
        }
      });
    };

    filterBrand();

    return (
      <div>
        {}
        <div className=" mt-4 mb-4 ">
          <div className=" mt-2">
            <div className="flex  ">
              <img
                className="rounded-full  w-20 h-20 object-cover "
                src="/images/avater2.jpg"
                alt=""
              />
              <h1 className=" text-3xl text-sm font-bold underline ">
                Brand Component
              </h1>

              <div className="   ">
                <MoreHorizIcon />
              </div>
            </div>
          </div>

          <div className=" mb-4 mt-4 ">
            <p>
              this is a brand component he is switing between you and me to know
              the diffrent between how to cook or not in is way of think as how
              you can seee this is so so{" "}
            </p>

            <img
              className="rounded-lg w-120 h-120 object-cover"
              src="/images/avater2.jpg"
              alt=""
            />
          </div>
          <div className=" flex justify-between">
            <AddCommentOutlinedIcon />
            <RepeatIcon />
            <FavoriteBorderIcon />
            <BarChartIcon />
          </div>
        </div>

        <div className=" mb-4 mt-5 ">
          <div className=" flex ">
            <img
              className="rounded-full w-20 h-20 object-cover"
              src="/images/avater4.jpg"
              alt=""
            />
            <h1 className=" text-3xl text-sm font-bold underline ">
              Brand Component
            </h1>
            <MoreHorizIcon />
          </div>

          <div className=" mb-4 mt-4 ">
            <img
              className=" rounded-lg w-120 h-120 object-cover"
              src="/images/avater3.jpg"
              alt=""
            />
            <p>this is the price</p>
            <p>this is the name of the product </p>
            <p>this is what u need to know about the product </p>
            <p>
              location <span className="font-bold">New York</span>
            </p>
          </div>
        </div>

        <div className=" mt-4 mb-4 ">
          <div className=" mt-2">
            <div className="flex  ">
              <img
                className="rounded-full  w-20 h-20 "
                src="/images/avater2.jpg"
                alt=""
              />
              <h1 className=" text-3xl text-sm font-bold underline ">
                Brand Component
              </h1>

              <div className="   ">
                <MoreHorizIcon />
              </div>
            </div>
          </div>

          <div className=" mb-4 mt-4 ">
            <p>
              this is a brand component he is switing between you and me to know
              the diffrent between how to cook or not in is way of think as how
              you can seee this is so so{" "}
            </p>

            <video
              className="rounded-lg w-120 h-120 object-cover"
              controls
              autoPlay
              loop
              src="/video/huncho.mp4"
              type="video/mp4"
            />
          </div>
          <div className=" flex justify-between">
            <AddCommentOutlinedIcon />
            <RepeatIcon />
            <FavoriteBorderIcon />
            <BarChartIcon />
          </div>
        </div>
      </div>
    );
  };
}
export default Brand;
