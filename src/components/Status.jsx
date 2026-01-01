import React, { use, useEffect, useState } from "react";
import axios from "axios";

function Status() {
  useEffect(() => {
    const fetchStatusVideo = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/video");
        const filterStatus = res.data.allVideos.filter((item) =>
          item?.meta?.uploadType?.includes("status")
        );
        console.log("this is the frontend respond for status  ", filterStatus);
        setStatusVideo(filterStatus);
      } catch (err) {
        console.error("the api for video error : ", err);
      }
    };
    fetchStatusVideo(); // call it
  }, []);

  const [status, setStatusVideo] = React.useState([]);
  const [currentStatus, setcurrentStatus] = useState(0);

  const currentStatusIndex = status[currentStatus];
  useEffect(() => {});

  const nextprev = () => {
    setcurrentStatus((prev) => (prev + 1) % status.length);
  };

  const preNext = () => {
    setcurrentStatus((prev) => (prev === 0 ? status.length - 1 : prev - 1));
  };

  return (
    <div>
      <div className="h-screen bg-gray-500 text-[whitesmoke] flex justify-between items-start px-4 py-6">
        {/* LEFT: Status Name */}
        <h1 className="text-2xl font-semibold self-start mt-2">Status Name</h1>

        {/* MIDDLE: Status Viewer */}

        <div className="relative h-[80vh] w-[55vw] rounded-xl flex justify-center items-center bg-black/40 overflow-hidden">
          {/* Only showing the first post for structure */}
          cla{" "}
          {currentStatusIndex?.file?.mimetype.startsWith("image") ? (
            <img
              ssName="w-full h-full object-contain rounded-xl"
              src={`http://localhost:8000/uploadedVideo/${currentStatusIndex?.file?.filename}`}
              alt="status media"
            />
          ) : (
            <video
              className="w-full h-full object-contain rounded-xl"
              src={`http://localhost:8000/uploadedVideo/${currentStatusIndex?.file?.filename}`}
              type={currentStatusIndex?.file?.mimetype}
              controls
              autoPlay
            />
          )}
          {/* PROFILE OVERLAY */}
          <div className="absolute top-4 left-4 flex items-center gap-3 bg-black/40 px-3 py-1 rounded-full">
            <img
              className="h-10 w-10 rounded-full border-2 border-white object-cover"
              src="/images/avater1.jpg"
              alt="profile"
            />
            <span className="font-medium text-sm">FollowerName</span>
            <span className="text-xs text-gray-200">• 2h ago</span>
          </div>
          {/* PREVIOUS BUTTON */}
          <button
            onClick={preNext}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 px-3 py-2 rounded-lg"
          >
            ◀
          </button>
          {/* NEXT BUTTON */}
          <button
            onClick={nextprev}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 px-3 py-2 rounded-lg"
          >
            ▶
          </button>
        </div>

        {/* RIGHT: Cancel */}
        <button className="self-start mt-2 text-xl font-medium">Cancel</button>
      </div>
    </div>
  );
}

export default Status;
