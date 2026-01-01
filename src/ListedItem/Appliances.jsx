import React from "react";
import { Link } from "react-router-dom";

function Appliances() {
  const categories = [
    {
      title: "Large Home Appliances",
      links: [
        { name: "Refrigerators & Freezers", path: "refrigerators" },
        { name: "Washing Machines", path: "washing-machines" },
        { name: "Air Conditioners", path: "air-conditioners" },
        { name: "Generators & Power Solutions", path: "generators" },
        { name: "Cookers & Ovens", path: "cookers" },
        { name: "Dishwashers", path: "dishwashers" },
        { name: "Water Dispensers", path: "water-dispensers" },
        { name: "Microwaves", path: "microwaves" },
      ],
    },
    {
      title: "Small Kitchen Appliances",
      links: [
        { name: "Blenders, Mixers & Grinders", path: "blenders" },
        { name: "Electric Kettles", path: "kettles" },
        { name: "Toasters & Sandwich Makers", path: "toasters" },
        { name: "Coffee Makers", path: "coffee-makers" },
        { name: "Rice Cookers", path: "rice-cookers" },
        { name: "Food Processors", path: "food-processors" },
        { name: "Juicers", path: "juicers" },
        { name: "Electric Cooktops", path: "electric-cooktops" },
      ],
    },
    {
      title: "Home & Living Appliances",
      links: [
        { name: "Fans (Standing, Ceiling, Rechargeable)", path: "fans" },
        { name: "Vacuum Cleaners", path: "vacuum-cleaners" },
        { name: "Iron & Steamers", path: "irons" },
        { name: "Air Purifiers", path: "air-purifiers" },
        { name: "Dehumidifiers", path: "dehumidifiers" },
        { name: "Heaters", path: "heaters" },
      ],
    },
    {
      title: "Smart & Modern Appliances",
      links: [
        { name: "Smart TVs", path: "smart-tvs" },
        { name: "Smart Speakers (Alexa, Google Home)", path: "smart-speakers" },
        { name: "Smart Lighting", path: "smart-lighting" },
        { name: "Robot Vacuums", path: "robot-vacuums" },
      ],
    },
    {
      title: "Energy & Power Appliances",
      links: [
        { name: "UPS & Inverters", path: "ups" },
        { name: "Solar Panels & Batteries", path: "solar-panels" },
        { name: "Stabilizers", path: "stabilizers" },
        { name: "Surge Protectors", path: "surge-protectors" },
      ],
    },
    {
      title: "Laundry & Cleaning",
      links: [
        { name: "Steam Cleaners", path: "steam-cleaners" },
        { name: "Dryers", path: "dryers" },
        { name: "Ironing Boards", path: "ironing-boards" },
        { name: "Cleaning Kits", path: "cleaning-kits" },
      ],
    },
    {
      title: "Miscellaneous Appliances",
      links: [
        { name: "Water Heaters", path: "water-heaters" },
        { name: "Sewing Machines", path: "sewing-machines" },
        { name: "Humidifiers", path: "humidifiers" },
        { name: "Mosquito Killers", path: "mosquito-killers" },
        { name: "Security Alarms", path: "security-alarms" },
      ],
    },
    {
      title: "Brands",
      links: [
        { name: "LG", path: "lg" },
        { name: "Samsung", path: "samsung" },
        { name: "Hisense", path: "hisense" },
        { name: "Philips", path: "philips" },
        { name: "Scanfrost", path: "scanfrost" },
        { name: "Panasonic", path: "panasonic" },
        { name: "Haier Thermocool", path: "haier" },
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
                  <Link to={`/appliances/${link.path}`}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Appliances;
