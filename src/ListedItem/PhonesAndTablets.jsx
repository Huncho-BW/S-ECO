import React from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Smartphones",
    sub: [
      { label: "Android Phones", path: "android-phones" },
      { label: "Apple iPhones", path: "iphones" },
      { label: "Windows Phones", path: "windows-phones" },
      { label: "Basic & Feature Phones", path: "basic-phones" },
    ],
  },
  {
    name: "Tablets",
    sub: [
      { label: "Android Tablets", path: "android-tablets" },
      { label: "Apple iPads", path: "ipads" },
      { label: "Windows Tablets", path: "windows-tablets" },
      { label: "Kids’ Tablets", path: "kids-tablets" },
    ],
  },
  {
    name: "Phone Accessories",
    sub: [
      { label: "Phone Cases & Covers", path: "cases" },
      { label: "Screen Protectors", path: "screen-protectors" },
      { label: "Chargers & Cables", path: "chargers" },
      { label: "Power Banks", path: "power-banks" },
      { label: "Phone Holders & Mounts", path: "holders" },
      { label: "Memory Cards", path: "memory-cards" },
      { label: "Replacement Batteries", path: "batteries" },
    ],
  },
  {
    name: "Tablet Accessories",
    sub: [
      { label: "Tablet Cases & Covers", path: "tablet-cases" },
      { label: "Stylus Pens", path: "stylus-pens" },
      { label: "Tablet Keyboards", path: "keyboards" },
      { label: "Tablet Stands & Holders", path: "tablet-stands" },
    ],
  },
  {
    name: "Wearables",
    sub: [
      { label: "Smart Watches", path: "smart-watches" },
      { label: "Fitness Trackers", path: "fitness-trackers" },
      { label: "Smart Bands", path: "smart-bands" },
      { label: "Wearable Accessories", path: "wearable-accessories" },
    ],
  },
  {
    name: "Audio Devices",
    sub: [
      { label: "Bluetooth Headphones", path: "bluetooth-headphones" },
      { label: "Wireless Earbuds", path: "earbuds" },
      { label: "Wired Headphones", path: "wired-headphones" },
      { label: "Bluetooth Speakers", path: "bluetooth-speakers" },
      { label: "Car Speakers", path: "car-speakers" },
    ],
  },
  {
    name: "Networking Devices",
    sub: [
      { label: "Modems & Routers", path: "modems" },
      { label: "Wi-Fi Boosters", path: "wi-fi-boosters" },
      { label: "Mobile Hotspots", path: "mobile-hotspots" },
    ],
  },
  {
    name: "Replacement Parts",
    sub: [
      { label: "Phone Screens", path: "screens" },
      { label: "Motherboards", path: "motherboards" },
      { label: "Speakers & Mics", path: "speakers" },
      { label: "Camera Lenses", path: "camera-lenses" },
    ],
  },
  {
    name: "Power & Charging",
    sub: [
      { label: "Power Adapters", path: "power-adapters" },
      { label: "Charging Docks", path: "charging-docks" },
      { label: "Wireless Chargers", path: "wireless-chargers" },
      { label: "Car Chargers", path: "car-chargers" },
    ],
  },
  {
    name: "Brands",
    sub: [
      { label: "Samsung", path: "samsung" },
      { label: "Apple", path: "apple" },
      { label: "Infinix", path: "infinix" },
      { label: "Tecno", path: "tecno" },
      { label: "Xiaomi", path: "xiaomi" },
      { label: "Oppo", path: "oppo" },
      { label: "Huawei", path: "huawei" },
      { label: "Itel", path: "itel" },
    ],
  },
];

function PhonesAndTablets() {
  return (
    <div className="p-4">
      <h3 className="text-xl font-semibold mb-4">Show Categories</h3>

      <ul className="flex flex-row flex-wrap gap-4">
        {categories.map((cat) => (
          <li key={cat.name} className="relative group">
            {cat.name}
            <ul className="hidden absolute group-hover:block bg-gray-200 p-2 rounded shadow-md z-10">
              {cat.sub.map((item) => (
                <li key={item.path}>
                  <Link to={`/phones-tablets/${item.path}`}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PhonesAndTablets;
