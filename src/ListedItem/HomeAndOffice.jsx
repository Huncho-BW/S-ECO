import React from "react";
import { Link } from "react-router-dom";

function HomeAndOffice() {
  const categories = [
    {
      title: "Furniture",
      items: [
        { name: "Sofas & Couches", path: "/home-office/sofas" },
        { name: "Beds & Bed Frames", path: "/home-office/beds" },
        { name: "Wardrobes & Cabinets", path: "/home-office/wardrobes" },
        { name: "Tables & Desks", path: "/home-office/tables" },
        { name: "Chairs & Stools", path: "/home-office/chairs" },
        { name: "TV Stands & Shelves", path: "/home-office/tv-stands" },
        { name: "Office Furniture", path: "/home-office/office-furniture" },
      ],
    },
    {
      title: "Home Décor",
      items: [
        { name: "Wall Art & Paintings", path: "/home-office/wall-art" },
        { name: "Mirrors", path: "/home-office/mirrors" },
        { name: "Clocks", path: "/home-office/clocks" },
        { name: "Decorative Vases", path: "/home-office/vases" },
        { name: "Artificial Plants & Flowers", path: "/home-office/plants" },
        { name: "Rugs & Carpets", path: "/home-office/rugs" },
        { name: "Candles & Diffusers", path: "/home-office/candles" },
      ],
    },
    {
      title: "Kitchen & Dining",
      items: [
        { name: "Cookware & Bakeware", path: "/home-office/cookware" },
        { name: "Plates & Bowls", path: "/home-office/plates" },
        { name: "Cups, Mugs & Glassware", path: "/home-office/mugs" },
        { name: "Cutlery Sets", path: "/home-office/cutlery" },
        { name: "Kitchen Storage", path: "/home-office/storage" },
        { name: "Tablecloths & Napkins", path: "/home-office/tablecloths" },
        { name: "Serving Utensils", path: "/home-office/serving-utensils" },
      ],
    },
    {
      title: "Office Supplies",
      items: [
        { name: "Printers & Ink", path: "/home-office/printers" },
        { name: "Stationery", path: "/home-office/stationery" },
        { name: "Files & Folders", path: "/home-office/files" },
        { name: "Office Chairs & Desks", path: "/home-office/office-chairs" },
        { name: "Paper Shredders", path: "/home-office/shredders" },
        { name: "Laminators", path: "/home-office/laminators" },
      ],
    },
    {
      title: "Lighting",
      items: [
        { name: "Ceiling Lights", path: "/home-office/ceiling-lights" },
        { name: "Table Lamps", path: "/home-office/table-lamps" },
        { name: "Floor Lamps", path: "/home-office/floor-lamps" },
        { name: "Wall Lights", path: "/home-office/wall-lights" },
        { name: "LED Bulbs", path: "/home-office/led-bulbs" },
        { name: "Outdoor Lighting", path: "/home-office/outdoor-lighting" },
      ],
    },
    {
      title: "Bedding & Bath",
      items: [
        { name: "Bedsheets & Duvets", path: "/home-office/bedsheets" },
        { name: "Pillows & Pillowcases", path: "/home-office/pillows" },
        { name: "Towels", path: "/home-office/towels" },
        { name: "Blankets", path: "/home-office/blankets" },
        {
          name: "Mattress Protectors",
          path: "/home-office/mattress-protectors",
        },
        { name: "Bathroom Sets", path: "/home-office/bathroom-sets" },
      ],
    },
    {
      title: "Home Improvement",
      items: [
        { name: "Tools & Hardware", path: "/home-office/tools" },
        { name: "Electrical Fittings", path: "/home-office/electrical" },
        { name: "Paint & Wall Treatments", path: "/home-office/paint" },
        { name: "Plumbing Equipment", path: "/home-office/plumbing" },
        { name: "Garden Tools", path: "/home-office/garden-tools" },
        {
          name: "Home Safety Equipment",
          path: "/home-office/safety-equipment",
        },
      ],
    },
    {
      title: "Cleaning & Laundry",
      items: [
        { name: "Brooms & Brushes", path: "/home-office/brooms" },
        { name: "Mops & Buckets", path: "/home-office/mops" },
        { name: "Detergents & Cleaners", path: "/home-office/detergents" },
        { name: "Ironing Boards", path: "/home-office/ironing-boards" },
        { name: "Laundry Baskets", path: "/home-office/laundry-baskets" },
        { name: "Air Fresheners", path: "/home-office/air-fresheners" },
      ],
    },
    {
      title: "Security & Safety",
      items: [
        { name: "Smoke Detectors", path: "/home-office/smoke-detectors" },
        { name: "Fire Extinguishers", path: "/home-office/fire-extinguishers" },
        { name: "Surge Protectors", path: "/home-office/surge-protectors" },
        { name: "Door Locks & Padlocks", path: "/home-office/door-locks" },
        { name: "Safes", path: "/home-office/safes" },
        { name: "Motion Sensors", path: "/home-office/motion-sensors" },
      ],
    },
    {
      title: "Home Essentials",
      items: [
        { name: "Storage Boxes & Baskets", path: "/home-office/storage-boxes" },
        { name: "Clothes Hangers", path: "/home-office/hangers" },
        { name: "Waste Bins", path: "/home-office/waste-bins" },
        { name: "Doormats", path: "/home-office/doormats" },
        {
          name: "Ironing Accessories",
          path: "/home-office/ironing-accessories",
        },
      ],
    },
    {
      title: "Brands",
      items: [
        { name: "IKEA", path: "/home-office/ikea" },
        { name: "Hisense", path: "/home-office/hisense" },
        { name: "Samsung", path: "/home-office/samsung" },
        { name: "LG", path: "/home-office/lg" },
        { name: "Scanfrost", path: "/home-office/scanfrost" },
        { name: "Philips", path: "/home-office/philips" },
        { name: "Orl", path: "/home-office/orl" },
      ],
    },
  ];

  return (
    <div className="p-4">
      <h3 className="text-xl font-semibold mb-4">Show Categories</h3>
      <ul className="flex flex-row flex-wrap gap-4">
        {categories.map((category) => (
          <li key={category.title} className="relative group">
            {category.title}
            <ul className="hidden absolute group-hover:block bg-gray-200 p-2 rounded shadow-md z-10">
              {category.items.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomeAndOffice;
