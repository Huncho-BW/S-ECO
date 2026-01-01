import React from "react";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { MessageCircleMore } from "lucide-react";
import { SquareArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
function Video() {
  const [apiVideo, setApiVideo] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/video");
        console.log("this is the frontend respond ", res.data.allVideos);
        setApiVideo(res.data.allVideos);
      } catch (err) {
        console.error("the api for video error : ", err);
      }
    };

    fetchVideos(); // call it
  }, []);

  const filterVideo = apiVideo.filter(
    (item) =>
      item?.file?.mimetype?.startsWith("video") &&
      !item?.meta?.uploadType?.includes("status")
  );

  console.log("this is filter video", filterVideo);
  return (
    <div>
      {filterVideo.map((item, index) => (
        <div
          key={index}
          className="flex flex-col items-center relative overflow-hidden h-screen"
        >
          <div className="relative left-60 top-1/2 transform -translate-y-1/2 items-center  flex flex-col ">
            <img
              src="/images/avater1.jpg"
              className="w-12 h-12 rounded-full object-cover border-2 flex flex-col items-center border-white"
              alt="profile"
            />
            <button className="mt-2 bg-red-500 text-white px-2 py-1 text-xs rounded-md">
              Follow
            </button>

            {/* Like button */}
            <div className="flex flex-col items-center">
              <button className="text-3xl">
                <FavoriteBorderOutlinedIcon />
              </button>
              <span className="text-sm">12.4k</span>
            </div>
            {/* Comment button */}
            <div className="flex flex-col items-center">
              <button className="text-3xl">
                <MessageCircleMore />
              </button>
              <span className="text-sm">150</span>
            </div>
            {/* Share button */}
            <div className="flex flex-col items-center">
              <button className="text-3xl">
                <SquareArrowUpRight />
              </button>
              <span className="text-sm">Share</span>
            </div>
          </div>
          {/*  left part  */}
          <div className="absolute bottom-0 ">
            {/* caption */}
            <div className=" absolute bottom-4 left-4  text-white">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                username
                <span className="text-sm text-gray-300">• follower</span>
              </h3>

              <p className="mt-2 w-64 text-sm text-gray-200">
                {item?.meta?.caption || "No caption"}
              </p>
              <p className="mt-2 text-sm text-gray-300">
                {item?.meta?.location || "Unknown location"}
              </p>
              <p className="mt-2 text-sm text-gray-300">
                🎵 Original Sound - Artist
              </p>
            </div>

            {/* Main Video */}

            <video
              className="w-100 h-screen border-2 border-white rounded-2xl object-cover"
              controls
              autoPlay
              loop
              src={`http://localhost:8000/uploadedVideo/${item?.file?.filename}`}
              type={item?.file?.mimetype}
            />
          </div>
        </div>
      ))}
    </div>
  );

  {
    /*   */
  }
}

export default Video;
