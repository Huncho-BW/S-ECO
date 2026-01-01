import React from "react";
import { Link } from "react-router-dom";

function Gaming() {
  const gamingCategories = [
    {
      title: "Consoles",
      links: [
        { name: "PlayStation Consoles", path: "playstation" },
        { name: "Xbox Consoles", path: "xbox" },
        { name: "Nintendo Consoles", path: "nintendo" },
        { name: "Handheld Consoles", path: "handhelds" },
        { name: "Retro & Classic Consoles", path: "retro" },
      ],
    },
    {
      title: "Games",
      links: [
        { name: "PlayStation Games", path: "playstation-games" },
        { name: "Xbox Games", path: "xbox-games" },
        { name: "Nintendo Games", path: "nintendo-games" },
        { name: "PC Games", path: "pc-games" },
        { name: "Mobile Games", path: "mobile-games" },
        { name: "Game Download Codes", path: "download-codes" },
      ],
    },
    {
      title: "Gaming Accessories",
      links: [
        { name: "Controllers & Gamepads", path: "controllers" },
        { name: "Gaming Headsets", path: "headsets" },
        { name: "Charging Docks & Cables", path: "charging-docks" },
        { name: "Memory Cards", path: "memory-cards" },
        { name: "Gaming Chairs", path: "gaming-chairs" },
        { name: "Cooling Fans & Stands", path: "cooling-fans" },
      ],
    },
    {
      title: "PC Gaming",
      links: [
        { name: "Gaming Laptops", path: "gaming-laptops" },
        { name: "Gaming Desktops", path: "desktops" },
        { name: "Monitors", path: "monitors" },
        { name: "Keyboards & Mice", path: "keyboards" },
        { name: "Graphics Cards (GPU)", path: "graphics-cards" },
        { name: "Gaming Routers", path: "routers" },
      ],
    },
    {
      title: "Virtual Reality",
      links: [
        { name: "VR Headsets", path: "vr-headsets" },
        { name: "VR Controllers", path: "vr-controllers" },
        { name: "Motion Sensors", path: "motion-sensors" },
        { name: "VR Accessories", path: "vr-accessories" },
        { name: "Compatible Games", path: "compatible-games" },
      ],
    },
    {
      title: "Game Merchandise",
      links: [
        { name: "Action Figures", path: "action-figures" },
        { name: "Posters & Art Prints", path: "posters" },
        { name: "T-Shirts & Hoodies", path: "apparel" },
        { name: "Mugs & Collectibles", path: "mugs" },
        { name: "Keychains & Badges", path: "keychains" },
      ],
    },
    {
      title: "Online Gaming & Subscriptions",
      links: [
        { name: "PlayStation Plus", path: "playstation-plus" },
        { name: "Xbox Game Pass", path: "xbox-game-pass" },
        { name: "Nintendo Online", path: "nintendo-online" },
        { name: "EA Play", path: "ea-play" },
        { name: "Steam Wallet Codes", path: "steam-wallet" },
        { name: "Gift Cards", path: "gift-cards" },
      ],
    },
    {
      title: "Gaming Furniture",
      links: [
        { name: "Gaming Desks", path: "desks" },
        { name: "Gaming Chairs", path: "chairs" },
        { name: "Monitor Stands", path: "monitor-stands" },
        { name: "Lighting & RGB Decor", path: "rgb-decor" },
      ],
    },
    {
      title: "eSports & Streaming",
      links: [
        { name: "Streaming Microphones", path: "microphones" },
        { name: "Webcams", path: "webcams" },
        { name: "Capture Cards", path: "capture-cards" },
        { name: "Ring Lights", path: "ring-lights" },
        { name: "Streaming Software", path: "software" },
      ],
    },
    {
      title: "Brands",
      links: [
        { name: "Sony", path: "sony" },
        { name: "Microsoft", path: "microsoft" },
        { name: "Nintendo", path: "nintendo-brand" },
        { name: "Logitech", path: "logitech" },
        { name: "Razer", path: "razer" },
        { name: "Redragon", path: "redragon" },
        { name: "ASUS ROG", path: "asus-rog" },
        { name: "Alienware", path: "alienware" },
      ],
    },
  ];

  return (
    <div className="p-4">
      <ul className="flex flex-row flex-wrap gap-4">
        {gamingCategories.map((category, index) => (
          <li className="relative group" key={index}>
            {category.title}
            <ul className="hidden absolute group-hover:block bg-gray-200 p-2 rounded shadow-md z-10">
              {category.links.map((link, idx) => (
                <li key={idx}>
                  <Link to={`/gaming/${link.path}`}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Gaming;
