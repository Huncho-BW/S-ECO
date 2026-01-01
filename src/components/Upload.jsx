import React, { useEffect, useRef, useState } from "react";
import QueueIcon from "@mui/icons-material/Queue";

import axios from "axios";
import { useNavigate } from "react-router-dom";

function Upload() {
  const fileRef = useRef(null);
  const navigate = useNavigate();
  async function handleUploadClick(e) {
    e.preventDefault();
    fileRef.current.click();
  }
  //tile
  const [title, setTitle] = useState("");
  //discription
  const [discription, setDiscription] = useState("");
  //select
  const [select, setSelect] = useState("");
  //radio
  const [radio, setRadio] = useState(null);

  //upload media file

  const [mediaFile, setMediaFile] = useState([]);
  const [mediaType, setMediaType] = useState([]);
  const [preview, setPreview] = useState([]);
  //share video
  const [uploadType, setUploadType] = useState("post"); // default
  const [videoError, setVideoError] = useState("");
  //handleMediaSelect
  function handleMediaSelect(e) {
    const file = Array.from(e.target.files);
    if (!file.length) return;
    console.log(file);

    function addFiles(file) {
      preview.forEach((url) => URL.revokeObjectURL(url));
      setMediaFile((prev) => [...prev, ...file]);
      const preView = file.map((file) => URL.createObjectURL(file));
      setPreview((prev) => [...prev, ...preView]);

      const types = file.map((f) =>
        f.type.startsWith("video/") ? "video" : "image"
      );
      setMediaType((prev) => [...prev, ...types]);
    }
    addFiles(file);
  }

  function removeFile(index) {
    setMediaFile((prev) => prev.filter((_, i) => i !== index));
    setPreview((prev) => prev.filter((_, i) => i !== index));
    setMediaType((prev) => prev.filter((_, i) => i !== index));
  }

  // Validate status videos

  useEffect(() => {
    if (uploadType !== "status" || mediaFile.length === 0) {
      setVideoError("");
      return;
    }

    if (mediaFile.length > 3) {
      setVideoError("Only 3 videos allowed for Status");
      return;
    }

    const videoChecks = mediaFile.map(
      (f) =>
        new Promise((resolve) => {
          if (!f.type.startsWith("video/")) return resolve(false);

          const video = document.createElement("video");
          video.preload = "metadata";
          const url = URL.createObjectURL(f);
          video.src = url;

          video.onloadedmetadata = () => {
            const isInvalid = video.duration > 120; // 2 mins
            URL.revokeObjectURL(url);
            resolve(isInvalid);
          };
        })
    );

    Promise.all(videoChecks).then((results) => {
      if (results.includes(true)) {
        setVideoError("Status video cannot be more than 2 minutes");
      } else {
        setVideoError("");
      }
    });
  }, [mediaFile, uploadType]);
  //handleUpload
  async function handleupload(e) {
    e.preventDefault();

    if (!mediaFile || mediaFile.length === 0) {
      return alert("Please select a media file!");
    }
    console.log(mediaFile);

    const formData = new FormData();

    mediaFile.forEach((file) => {
      formData.append("file", file);
    });
    formData.append("title", title);

    formData.append("caption", discription);
    formData.append("location", query);
    formData.append("whoCanWatch", select);
    formData.append("comment", radio);
    formData.append("uploadType", uploadType);

    try {
      const res = await axios.post("http://localhost:8000/api/video", formData);

      navigate("/video");
      console.log(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  const [query, setQuery] = useState("");

  const [suggestion, setSuggestion] = useState([]);

  async function handleLocation(e) {
    const keyToken = "pk.9bfc5a2b69089535c40223c8dc4b7368";
    const value = e.target.value;
    setQuery(value);

    if (value.length > 3) {
      try {
        const req = await axios.get(
          ` https://api.locationiq.com/v1/autocomplete`,
          {
            params: {
              key: keyToken,
              q: value,
              limit: 5,
              format: "json",
            },
          }
        );

        setSuggestion(req.data);
      } catch (err) {
        console.error("Error fetching location:", err);
      }
    } else {
      setSuggestion([]);
    }
  }
  useEffect(() => {
    return () => {
      // Revoke the data uris to avoid memory leaks
      preview.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [preview]);

  return (
    <div className="h-[calc(100vh-120px)]  bg-[#F5F5F5]  ">
      {/* upload section */}
      <form onSubmit={handleupload}>
        <div
          className="
        w-full flex flex-col justify-center border-1 rounded   p-4 bg-white items-center aling-center gap-3 "
        >
          <div className=" flex flex-col w-full  bg-[#F5F5F5]  justify-center  items-center aling-center gap-6 border-2 border-dashed border-gray-400 rounded-lg p-10 ">
            <div className=" ">
              <QueueIcon sx={{ fontSize: 40 }} />
            </div>
            <div className=" ">
              <h1>Select Video to Upload</h1>{" "}
              <span>or drag and drop a file here</span>
            </div>
            <div className=" ">
              <input
                type="file"
                accept="image/*,video/*"
                multiple
                hidden
                ref={fileRef}
                name=""
                id=""
                onChange={handleMediaSelect}
              />
              <button
                type="button"
                className="bg-violet-500 hover:bg-violet-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700 text-white "
                onClick={handleUploadClick}
              >
                {" "}
                Select Video{" "}
              </button>
              {uploadType === "status" && videoError && (
                <p className="text-red-500 text-sm mt-2">{videoError}</p>
              )}

              <div className=" flex flex-wrap gap-4 mt-4">
                {mediaFile.map((file, index) => (
                  <>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="absolute top-1/2 right-1/2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                    >
                      ×
                    </button>

                    <div
                      key={index}
                      className=" relative flex flex-col items-center border p-2 rounded bg-white"
                    >
                      {file.type.startsWith("video/") ? (
                        <video
                          src={preview[index]}
                          controls
                          className="h-32 w-32 object-cover"
                        />
                      ) : (
                        <img
                          src={preview[index]}
                          alt="preview"
                          className="h-32 w-32 object-cover"
                        />
                      )}
                      <p className="text-sm mt-1 truncate w-32 text-center">
                        {file.name}
                      </p>
                      {index === 0 && (
                        <span className="text-xs text-blue-500 mt-1">
                          First selected file
                        </span>
                      )}
                    </div>
                  </>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="flex flex-col bg-[#F5F5F5] border-1 rounded  mt-2 p-4">
            {/* details section */}
            <label className=" bg-white p-2">Details</label>
            <div className="flex flex-col gap-4 p-4">
              <div className="flex flex-col border border-gray-300 rounded-lg p-4 bg-white">
                <div>
                  <label className="block bg-[#F5F5F5] p-2 rounded-tl-lg mb-2 font-medium text-gray-800">
                    Title
                  </label>
                  <input
                    type="text"
                    className=" bg-white
                     w-full h-10 border border-gray-300 rounded-lg p-2 outline-none"
                    placeholder="Add title to your video"
                    onChange={(e) => {
                      setTitle(e.target.value);
                    }}
                  />
                </div>
                <label className=" block bg-[#F5F5F5] p-2 rounded-tl-lg  mb-2 font-medium text-gray-800">
                  Description
                </label>
                <textarea
                  name="caption"
                  className=" bg-white w-full h-32 border border-gray-300 rounded-lg p-2 outline-none resize-none"
                  placeholder="Add description about your video..."
                  onChange={(e) => {
                    setDiscription(e.target.value);
                  }}
                ></textarea>
              </div>
              {/* location info */}
              <div className="m-2 bg-white">
                <input
                  type="text"
                  value={query}
                  onChange={handleLocation}
                  placeholder="Choose location"
                  className="border rounded-lg w-full p-2"
                />{" "}
                {suggestion.length > 0 && (
                  <ul className="border rounded-lg mt-2 bg-white shadow">
                    {suggestion.map((place, index) => (
                      <li
                        key={index}
                        className="p-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                          setQuery(place.display_name);
                          setSuggestion([]);
                        }}
                      >
                        {place.display_name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {/* Delivery Option */}
              <div className="mt-5">
                <label
                  htmlFor="delivery"
                  className="block bg-[#F5F5F5] p-2 rounded-tl-lg  font-medium text-gray-800"
                >
                  Who is can Watch this vidoe
                </label>

                <select
                  id="whoCanWatch"
                  name="whoCanWatch"
                  className="w-full border border-gray-300 rounded-md p-2 text-gray-700 
      bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
      transition ease-in-out"
                  onChange={(e) => {
                    setSelect(e.target.value);
                  }}
                >
                  <option value=" EveryOne">Every One </option>
                  <option value="followers">followers Only</option>{" "}
                  <option value="onlyMe">Only Me</option>
                </select>
              </div>
              {/* permissions section */}
              <div className=" m-2 ">
                <div className="">Allow User to</div>

                <div className="flex  justify-between">
                  <label> comment</label>
                  <input
                    type="radio"
                    name="comment"
                    value=" comment"
                    onChange={(e) => {
                      setRadio(e.target.value);
                    }}
                  />
                  <label className="block bg-[#F5F5F5] p-2 rounded-tl-lg  font-medium text-gray-800">
                    No comment
                  </label>
                  <input
                    type="radio"
                    name="comment"
                    id=""
                    value="No comment"
                    onChange={(e) => {
                      setRadio(e.target.value);
                    }}
                  />
                </div>
              </div>
              {/* Upload Type Selection */}
              <label className="block bg-[#F5F5F5] p-2 rounded-tl-lg  font-medium text-gray-800 ">
                Share As
              </label>

              <div className=" bg-white p-4 rounded border">
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="uploadType"
                      value="post"
                      checked={uploadType === "post"}
                      onChange={(e) => setUploadType(e.target.value)}
                    />
                    <span>Normal Post</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="uploadType"
                      value="status"
                      checked={uploadType === "status"}
                      onChange={(e) => setUploadType(e.target.value)}
                    />
                    <span>Status (24h · max 2 mins)</span>
                    {videoError && (
                      <p className="text-red-500 text-sm ml-4">{videoError}</p>
                    )}
                  </label>
                </div>
              </div>

              {/* submit button */}
              <div className="m-2">
                <button
                  type="submit"
                  disabled={uploadType === "status" && videoError}
                  className="bg-blue-500 text-white p-2 rounded"
                >
                  Upload Video
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Upload;
