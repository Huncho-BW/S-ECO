import react from "react";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import MicIcon from "@mui/icons-material/Mic";
import { BiSolidMessageAltDetail } from "react-icons/bi";
import { VscListFilter } from "react-icons/vsc";
import { FaVideo } from "react-icons/fa6";
import { IoCallSharp } from "react-icons/io5";
import { IoIosMore } from "react-icons/io";
function Message() {
  return (
    <div>
      {" "}
      <div className="grid grid-cols-[400px_1fr] grid-flow-col grid-rows-2 gap-4">
        {/* chat list */}
        <section className="row-span-1  row-start-1 ">
          <div className="flex justify-between  items-center w-full">
            <ul className="flex space-x-3 text-lg p-2 ">
              <li>Chat</li>
            </ul>
            <ul className="flex space-x-3">
              <li>
                <BiSolidMessageAltDetail size={30} />
              </li>
              <li>
                <VscListFilter size={30} />{" "}
              </li>
            </ul>
          </div>

          <div className="flex mt-2 items-center p-2 w-full">
            <input placeholder="search" className="w-full p-1" type="search" />
          </div>
          <div className="flex mt-2 items-center gap-4 p-2 hover:bg-gray-200 rounded-lg cursor-pointer">
            <img
              className="w-15 h-15 rounded-full "
              src="../images/avater2.jpg"
              alt=""
              srcset=""
            />
            <p className="">
              username <br />
              <span className="text-xs text-gray-500 mt-1">last message </span>
            </p>
          </div>
        </section>

        {/* chat window*/}
        <section className="col-span-2 border-l-4 row-span-2 relative">
          {/* chat header */}
          <div>
            <div className="flex justify-between  ">
              <ul className="flex">
                <li>
                  <img
                    className="w-15 h-15 rounded-full"
                    src="../images/avater3.jpg"
                    alt=""
                    srcset=""
                  />
                </li>
                <li>
                  <p>username</p>
                </li>
              </ul>
              <ul className="flex gap-4">
                <li>
                  {" "}
                  <p>
                    <IoCallSharp size={30} />
                  </p>
                </li>
                <li>
                  <p>
                    <FaVideo size={30} />
                  </p>
                </li>
                <li>
                  <p>
                    <IoIosMore size={30} />
                  </p>
                </li>
              </ul>
            </div>
          </div>

          {/* chat messages area */}
          <div className="h-[calc(100vh-120px)] overflow-y-auto">
            {/* your chat messages go here */}
            <h1>{}</h1>
          </div>
          {/* input bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-300">
            <ul className="flex items-center gap-2 p-2">
              <li>
                <EmojiEmotionsIcon />
              </li>
              <li>
                <AttachFileIcon />
              </li>
              <li className="flex-grow relative">
                <input
                  className="w-full border rounded-lg px-3 py-2 outline-none"
                  type="text"
                  placeholder="Type a message..."
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-500 text-white rounded-full px-3 py-1 text-sm hover:bg-green-600">
                  send
                </button>
              </li>
              <li>
                <MicIcon />
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
export default Message;
