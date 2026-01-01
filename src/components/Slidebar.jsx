import React from "react";
import { Link, useLocation } from "react-router-dom";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";
import { SquarePlus } from "lucide-react";
import { TabletSmartphone } from "lucide-react";
import { Baby } from "lucide-react";
import { Computer } from "lucide-react";
import { Tv } from "lucide-react";
import { Shirt } from "lucide-react";
import { Gamepad2 } from "lucide-react";
import { Apple } from "lucide-react";
import { House } from "lucide-react";
import { CookingPot } from "lucide-react";
import { HeartPulse } from "lucide-react";
import { Plus } from "lucide-react";

function SlideBar() {
  const location = useLocation().pathname;
  const currentPath = location;

  const showSlideBar =
    currentPath === "/" ||
    currentPath === "/marketplace" ||
    currentPath.startsWith("/");

  if (!showSlideBar) return null;

  const navSlidebar = [
    { name: "Home", path: "/", icon: <House /> },
    { name: "Profile", path: "/profile", icon: <AccountCircleOutlinedIcon /> },
    { name: "Friend", path: "/friend", icon: <PeopleOutlineOutlinedIcon /> },
    { name: "Upload", path: "/upload", icon: <SquarePlus /> },
    { name: "Appliances", path: "/appliances", icon: <CookingPot /> },
    { name: "Baby Products", path: "/babyProducts", icon: <Baby /> },
    { name: "Computing", path: "/computing", icon: <Computer /> },
    { name: "Electronics", path: "/electronics", icon: <Tv /> },
    { name: "Fashion", path: "/fashion", icon: <Shirt /> },
    { name: "Gaming", path: "/gaming", icon: <Gamepad2 /> },
    {
      name: "Health and Beauty",
      path: "/healthandbeauty",
      icon: <HeartPulse />,
    },
    { name: "Home and Office", path: "/homeandoffice", icon: <House /> },
    {
      name: "Phones and Tablets",
      path: "/phonesandtablets",
      icon: <TabletSmartphone />,
    },
    { name: "Super Market", path: "/supermarket", icon: <Apple /> },
    { name: "Create Sell", path: "/createsell", icon: <Plus /> },
  ];

  const [activeLink, setActiveLink] = React.useState(navSlidebar[0].path);

  return (
    <div className="bg-gray-200 p-4 w-[300px] rounded-lg">
      <ul className=" space-y-2 p-4">
        {navSlidebar.map((listedLink) => (
          <li>
            <Link
              key={listedLink.name}
              onClick={() => setActiveLink(listedLink.path)}
              className={
                currentPath === listedLink.path
                  ? " flex gap-2 bg-gray-900 text-white border-transparent rounded-full p-2"
                  : "flex gap-2 hover:text-white hover:bg-gray-700 hover:border-transparent hover:rounded-full hover:p-3"
              }
              to={listedLink.path}
            >
              {listedLink.icon} {listedLink.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SlideBar;
