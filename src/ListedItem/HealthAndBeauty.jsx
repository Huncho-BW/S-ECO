import React from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Skincare",
    items: [
      { label: "Face Creams & Moisturizers", path: "face-creams" },
      { label: "Cleansers & Toners", path: "cleansers" },
      { label: "Serums & Oils", path: "serums" },
      { label: "Body Lotions", path: "body-lotions" },
      { label: "Sunscreens", path: "sunscreens" },
      { label: "Exfoliators & Scrubs", path: "exfoliators" },
    ],
  },
  {
    name: "Hair Care",
    items: [
      { label: "Shampoos", path: "shampoos" },
      { label: "Conditioners", path: "conditioners" },
      { label: "Hair Treatments & Oils", path: "hair-treatments" },
      { label: "Hair Color", path: "hair-color" },
      { label: "Wigs & Extensions", path: "wigs" },
      { label: "Hair Styling Tools", path: "styling-tools" },
    ],
  },
  {
    name: "Makeup",
    items: [
      { label: "Foundation & Powder", path: "foundation" },
      { label: "Lipsticks & Lip Gloss", path: "lipsticks" },
      { label: "Eyeshadow & Mascaras", path: "eyeshadow" },
      { label: "Makeup Brushes", path: "makeup-brushes" },
      { label: "Makeup Removers", path: "removers" },
    ],
  },
  {
    name: "Fragrances",
    items: [
      { label: "Perfumes", path: "perfumes" },
      { label: "Body Sprays", path: "body-sprays" },
      { label: "Deodorants", path: "deodorants" },
      { label: "Colognes", path: "cologne" },
      { label: "Fragrance Sets", path: "fragrance-sets" },
    ],
  },
  {
    name: "Bath & Body",
    items: [
      { label: "Soaps & Shower Gels", path: "soaps" },
      { label: "Body Scrubs", path: "body-scrubs" },
      { label: "Bath Salts", path: "bath-salts" },
      { label: "Handwash & Sanitizers", path: "handwash" },
      { label: "Body Oils", path: "body-oils" },
    ],
  },
  {
    name: "Oral Care",
    items: [
      { label: "Toothpaste", path: "toothpaste" },
      { label: "Toothbrushes", path: "toothbrushes" },
      { label: "Mouthwash", path: "mouthwash" },
      { label: "Teeth Whitening", path: "whitening" },
    ],
  },
  {
    name: "Men's Grooming",
    items: [
      { label: "Shaving & Trimmers", path: "shaving" },
      { label: "Beard Oils", path: "beard-oil" },
      { label: "Aftershave", path: "aftershave" },
      { label: "Body Lotions", path: "mens-lotion" },
      { label: "Perfumes for Men", path: "mens-perfume" },
    ],
  },
  {
    name: "Health & Wellness",
    items: [
      { label: "Vitamins & Supplements", path: "vitamins" },
      { label: "Herbal & Natural Remedies", path: "herbal" },
      { label: "Weight Management", path: "weight-loss" },
      { label: "Sexual Wellness", path: "sexual-wellness" },
      { label: "First Aid & Health Monitors", path: "first-aid" },
    ],
  },
  {
    name: "Feminine Care",
    items: [
      { label: "Sanitary Pads & Tampons", path: "sanitary-pads" },
      { label: "Feminine Wash", path: "feminine-wash" },
      { label: "Panty Liners", path: "panty-liners" },
      { label: "Wipes & Towelettes", path: "wipes" },
    ],
  },
  {
    name: "Brands",
    items: [
      { label: "Nivea", path: "nivea" },
      { label: "Dove", path: "dove" },
      { label: "Olay", path: "olay" },
      { label: "L'Oréal", path: "loreal" },
      { label: "Garnier", path: "garnier" },
      { label: "Colgate", path: "colgate" },
      { label: "Oral-B", path: "oralb" },
    ],
  },
];

function HealthAndBeauty() {
  return (
    <div className="p-4">
      <h3 className="text-xl font-semibold mb-4">Show Categories</h3>

      <ul className="flex flex-row flex-wrap gap-4">
        {categories.map((category) => (
          <li key={category.name} className="relative group">
            {category.name}
            <ul className="hidden absolute group-hover:block bg-gray-200 p-2 rounded shadow-md z-10">
              {category.items.map((item) => (
                <li key={item.path}>
                  <Link to={`/health-beauty/${item.path}`}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HealthAndBeauty;
