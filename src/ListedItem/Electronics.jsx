import React from "react";
import { Link } from "react-router-dom";

function Electronics() {
  const categories = [
    {
      title: "Televisions",
      links: [
        { name: "Smart TVs", path: "smart-tvs" },
        { name: "LED TVs", path: "led-tvs" },
        { name: "OLED & QLED TVs", path: "oled-tvs" },
        { name: "Curved TVs", path: "curved-tvs" },
        { name: "TV Mounts & Accessories", path: "tv-accessories" },
      ],
    },
    {
      title: "Audio Devices",
      links: [
        { name: "Home Theatre Systems", path: "home-theater" },
        { name: "Soundbars", path: "soundbars" },
        { name: "Bluetooth Speakers", path: "bluetooth-speakers" },
        { name: "Headphones & Earphones", path: "headphones" },
        { name: "Microphones", path: "microphones" },
        { name: "Car Audio Systems", path: "car-audio" },
      ],
    },
    {
      title: "Cameras",
      links: [
        { name: "Digital Cameras", path: "digital-cameras" },
        { name: "DSLR Cameras", path: "dslr-cameras" },
        { name: "CCTV & Security Cameras", path: "cctv-cameras" },
        { name: "Camera Lenses", path: "camera-lenses" },
        { name: "Drones", path: "drones" },
        { name: "Camera Accessories", path: "camera-accessories" },
      ],
    },
    {
      title: "Gaming & Consoles",
      links: [
        { name: "PlayStation", path: "playstation" },
        { name: "Xbox", path: "xbox" },
        { name: "Nintendo", path: "nintendo" },
        { name: "Virtual Reality (VR)", path: "vr" },
        { name: "Game Controllers", path: "controllers" },
        { name: "Gaming Accessories", path: "gaming-accessories" },
      ],
    },
    {
      title: "Computers & Accessories",
      links: [
        { name: "Laptops", path: "laptops" },
        { name: "Desktop Computers", path: "desktops" },
        { name: "Monitors", path: "monitors" },
        { name: "Keyboards & Mice", path: "keyboards" },
        { name: "Printers & Scanners", path: "printers" },
        { name: "Flash Drives & Memory Cards", path: "flash-drives" },
      ],
    },
    {
      title: "Smart Devices",
      links: [
        { name: "Smart Speakers", path: "smart-speakers" },
        { name: "Smart Watches", path: "smart-watches" },
        { name: "Home Automation", path: "home-automation" },
        { name: "Smart Security Systems", path: "security-systems" },
      ],
    },
    {
      title: "Power & Accessories",
      links: [
        { name: "Voltage Stabilizers", path: "stabilizers" },
        { name: "Surge Protectors", path: "surge-protectors" },
        { name: "UPS Systems", path: "ups" },
        { name: "Extension Cords", path: "extension-cords" },
        { name: "Rechargeable Batteries", path: "batteries" },
      ],
    },
    {
      title: "Networking Devices",
      links: [
        { name: "Modems & Routers", path: "modems" },
        { name: "Network Switches", path: "network-switches" },
        { name: "Wi-Fi Extenders", path: "wifi-extenders" },
        { name: "Ethernet Cables", path: "ethernet-cables" },
      ],
    },
    {
      title: "Home Entertainment",
      links: [
        { name: "Projectors", path: "projectors" },
        { name: "Media Players", path: "media-players" },
        { name: "DVD & Blu-ray Players", path: "dvd-players" },
        { name: "TV Antennas", path: "antennas" },
      ],
    },
    {
      title: "Brands",
      links: [
        { name: "Samsung", path: "samsung" },
        { name: "Sony", path: "sony" },
        { name: "LG", path: "lg" },
        { name: "Hisense", path: "hisense" },
        { name: "Panasonic", path: "panasonic" },
        { name: "Bose", path: "bose" },
        { name: "JBL", path: "jbl" },
      ],
    },
  ];

  return (
    <div className="p-4">
      <h3 className="text-xl font-semibold mb-4">Show Categories</h3>

      <ul className="flex flex-row flex-wrap gap-4">
        {categories.map((category, index) => (
          <li key={index} className="relative group">
            {category.title}
            <ul className="hidden absolute group-hover:block bg-gray-200 p-2 rounded shadow-md z-10">
              {category.links.map((link, idx) => (
                <li key={idx}>
                  <Link to={`/electronics/${link.path}`}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Electronics;
