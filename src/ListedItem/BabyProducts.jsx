import React from "react";
import { Link } from "react-router-dom";

function BabyProducts() {
  // 🧩 Data structure for baby product categories
  const categories = [
    {
      title: "Baby Clothing & Accessories",
      links: [
        { name: "Newborn Clothing (0–3 months)", path: "newborn-clothing" },
        { name: "Bodysuits & Rompers", path: "bodysuits" },
        { name: "Sleepwear & Pajamas", path: "sleepwear" },
        { name: "Socks, Hats & Mittens", path: "socks" },
        { name: "Shoes & Booties", path: "shoes" },
        { name: "Bibs & Burp Cloths", path: "bibs" },
      ],
    },
    {
      title: "Baby Care & Health",
      links: [
        { name: "Baby Lotion & Cream", path: "lotion" },
        { name: "Baby Soap & Shampoo", path: "soap" },
        { name: "Diapers & Wipes", path: "diapers" },
        { name: "Diaper Rash Creams", path: "diaper-cream" },
        { name: "Baby Powder", path: "baby-powder" },
        { name: "Baby Oral Care", path: "oral-care" },
        { name: "First Aid & Thermometers", path: "first-aid" },
      ],
    },
    {
      title: "Feeding & Nursing",
      links: [
        { name: "Feeding Bottles & Nipples", path: "feeding-bottles" },
        { name: "Breast Pumps", path: "breast-pumps" },
        { name: "Nursing Pillows", path: "nursing-pillows" },
        { name: "Bottle Warmers & Sterilizers", path: "bottle-warmers" },
        { name: "Pacifiers & Teethers", path: "pacifiers" },
        { name: "High Chairs & Feeding Sets", path: "high-chairs" },
      ],
    },
    {
      title: "Baby Gear & Travel",
      links: [
        { name: "Strollers & Prams", path: "strollers" },
        { name: "Car Seats", path: "car-seats" },
        { name: "Baby Carriers & Slings", path: "carriers" },
        { name: "Diaper Bags", path: "diaper-bags" },
        { name: "Playpens & Travel Cots", path: "playpens" },
      ],
    },
    {
      title: "Nursery & Bedding",
      links: [
        { name: "Baby Cots & Cribs", path: "cots" },
        { name: "Mattresses & Bedding Sets", path: "mattresses" },
        { name: "Mosquito Nets", path: "mosquito-nets" },
        { name: "Changing Tables", path: "changing-tables" },
        { name: "Baby Monitors", path: "baby-monitors" },
        { name: "Night Lights", path: "night-lights" },
      ],
    },
    {
      title: "Toys & Learning",
      links: [
        { name: "Soft Toys & Rattles", path: "soft-toys" },
        { name: "Educational Toys", path: "educational-toys" },
        { name: "Activity Gyms & Play Mats", path: "play-mats" },
        { name: "Building Blocks", path: "blocks" },
        { name: "Musical Toys", path: "musical-toys" },
      ],
    },
    {
      title: "Bathing & Safety",
      links: [
        { name: "Baby Bath Tubs", path: "bath-tubs" },
        { name: "Towels & Washcloths", path: "towels" },
        { name: "Bath Thermometers", path: "bath-thermometers" },
        { name: "Safety Gates & Locks", path: "safety-gates" },
        { name: "Corner Protectors", path: "corner-protectors" },
      ],
    },
    {
      title: "Food & Formula",
      links: [
        { name: "Baby Formula", path: "baby-formula" },
        { name: "Cereal & Snacks", path: "baby-cereal" },
        { name: "Food Storage Containers", path: "food-storage" },
        { name: "Bottle Cleaning Brushes", path: "bottle-brushes" },
      ],
    },
    {
      title: "Brands",
      links: [
        { name: "Pampers", path: "pampers" },
        { name: "Aveeno Baby", path: "aveeno-baby" },
        { name: "Johnson’s Baby", path: "johnsons" },
        { name: "Milton", path: "milton" },
        { name: "Huggies", path: "huggies" },
        { name: "Tommee Tippee", path: "tommee-tippee" },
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
                  <Link to={`/babyProducts/${link.path}`}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BabyProducts;
