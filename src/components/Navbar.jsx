import React from "react";
import { Link, useLocation } from "react-router-dom";
import OtherHousesOutlinedIcon from "@mui/icons-material/OtherHousesOutlined";
import LocalPostOfficeOutlinedIcon from "@mui/icons-material/LocalPostOfficeOutlined";
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";
import LocalGroceryStoreOutlinedIcon from "@mui/icons-material/LocalGroceryStoreOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import Imagehead from "./HeadingImage";

function Navbar() {
  const location = useLocation().pathname;
  const currentPath = location;

  const showNavBar =
    currentPath === "/" ||
    currentPath === "/marketplace" ||
    currentPath.startsWith("/");

  if (!showNavBar) return null;
  const centerNavbarLinks = [
    {
      name: "Home",
      path: "/",
      icon: <OtherHousesOutlinedIcon sx={{ fontSize: 40 }} />,
    },
    {
      name: "Messages",
      path: "/message",
      icon: <LocalPostOfficeOutlinedIcon sx={{ fontSize: 40 }} />,
    },
    {
      name: "Videos",
      path: "/video",
      icon: <OndemandVideoIcon sx={{ fontSize: 40 }} />,
    },
    {
      name: "Marketplace",
      path: "/marketPlace",
      icon: <LocalGroceryStoreOutlinedIcon sx={{ fontSize: 40 }} />,
    },
  ];
  const leftNavbarLinks = [
    {
      name: "Help",
      path: "/help",
      icon: <HelpOutlineOutlinedIcon sx={{ fontSize: 40 }} />,
    },
    {
      name: "About",
      path: "/about",
      icon: <InfoOutlinedIcon sx={{ fontSize: 40 }} />,
    },
  ];

  const accountDropdownLinks = [
    { name: "signin", path: "/signin" },
    {
      name: "Sell",
      path: "/createsell",
    },
    { name: "FeedBack", path: "/feedback" },
    { name: "Settings", path: "/setting" },
    { name: "Log Out", path: "/logout" },
  ];

  const [activeCenterLink, setCenterActiveLink] = React.useState(
    accountDropdownLinks[0].name
  );
  const [activeLeftLink, setLeftActiveLink] = React.useState(
    leftNavbarLinks[0].name
  );

  const [openDropdown, setOpenDropdown] = React.useState(false);

  return (
    <div>
      <Imagehead />
      <nav className="flex flex-row ... flex justify-between ...   w-full  p-4 ">
        {/* Left side - Logo */}
        <li className="text-blue-600/100 dark:text-sky-400/100 ">
          <Link to="#">Brand</Link>
        </li>

        {/* Center links */}
        <ul className="flex flex-row ... space-x-4    ">
          {centerNavbarLinks.map((centerLink) => (
            <li
              key={centerLink.name}
              onClick={() => setCenterActiveLink(centerLink.path)}
              className={
                currentPath === centerLink.path
                  ? " border-b-4 border-blue-600/100 hover:cursor-pointer  hover:rounded-md  hover:bg-gray-700 p-2 "
                  : "hover:cursor-pointer  hover:rounded-md  hover:bg-gray-200 p-2 "
              }
            >
              <Link to={centerLink.path}>{centerLink.icon}</Link>
            </li>
          ))}{" "}
        </ul>

        {/* Right links */}
        <ul className="flex flex-row ... space-x-4    ">
          {leftNavbarLinks.map((leftLink) => (
            <li
              key={leftLink.name}
              onClick={() => setLeftActiveLink(leftLink.path)}
              className={
                currentPath === leftLink.path
                  ? " border-b-4 border-blue-600/100 hover:rounded-md  hover:bg-gray-700 p-2 "
                  : "hover:cursor-pointer  hover:rounded-md  hover:bg-gray-200 p-2"
              }
            >
              <Link to={leftLink.path}>{leftLink.icon}</Link>
            </li>
          ))}{" "}
          {/* ===== Account Dropdown ===== */}
          <li className="relative">
            <button
              onClick={() => setOpenDropdown(!openDropdown)}
              className={
                openDropdown
                  ? "border-b-4 border-blue-600/100 hover:rounded-md  hover:bg-gray-700 p-2 "
                  : "hover:cursor-pointer  hover:rounded-md  hover:bg-gray-200 p-2"
              }
            >
              <AccountCircleOutlinedIcon sx={{ fontSize: 40 }} />
            </button>

            {openDropdown && (
              <ul className="absolute right-0 mt-2 w-40 bg-black text-white rounded shadow-lg z-50">
                {accountDropdownLinks.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => setOpenDropdown(item.path)}
                    className={
                      currentPath === item.path
                        ? "border-b-4 border-blue-600/100 hover:rounded-md  hover:bg-gray-700 p-2  "
                        : "hover:cursor-pointer  hover:rounded-md  hover:bg-gray-700 p-2"
                    }
                  >
                    <Link className="p-2 m-2" to={item.path}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
