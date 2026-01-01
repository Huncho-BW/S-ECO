import React from "react";
import { Link } from "react-router-dom";

function Fashion() {
  const categories = [
    {
      title: "Men's Fashion",
      links: [
        { name: "Shirts", path: "mens-shirts" },
        { name: "Trousers & Jeans", path: "mens-trousers" },
        { name: "Suits & Blazers", path: "mens-suits" },
        { name: "Shoes", path: "mens-shoes" },
        { name: "T-Shirts & Polos", path: "mens-tshirts" },
        { name: "Underwear", path: "mens-underwear" },
        { name: "Jackets & Hoodies", path: "mens-jackets" },
        { name: "Watches & Accessories", path: "mens-accessories" },
      ],
    },
    {
      title: "Women's Fashion",
      links: [
        { name: "Dresses", path: "womens-dresses" },
        { name: "Tops & Blouses", path: "womens-tops" },
        { name: "Jeans & Trousers", path: "womens-jeans" },
        { name: "Shoes & Heels", path: "womens-shoes" },
        { name: "Handbags", path: "womens-bags" },
        { name: "Lingerie & Sleepwear", path: "womens-lingerie" },
        { name: "Accessories & Jewelry", path: "womens-accessories" },
        { name: "Jackets & Coats", path: "womens-outerwear" },
      ],
    },
    {
      title: "Kids & Babies",
      links: [
        { name: "Boys’ Clothing", path: "boys-clothing" },
        { name: "Girls’ Clothing", path: "girls-clothing" },
        { name: "Baby Wear", path: "baby-wear" },
        { name: "Kids’ Shoes", path: "kids-shoes" },
        { name: "School Bags", path: "school-bags" },
        { name: "Kids’ Accessories", path: "kids-accessories" },
      ],
    },
    {
      title: "Footwear",
      links: [
        { name: "Sneakers", path: "sneakers" },
        { name: "Heels", path: "heels" },
        { name: "Loafers", path: "loafers" },
        { name: "Sandals & Slippers", path: "slippers" },
        { name: "Boots", path: "boots" },
      ],
    },
    {
      title: "Bags & Accessories",
      links: [
        { name: "Handbags", path: "handbags" },
        { name: "Backpacks", path: "backpacks" },
        { name: "Wallets", path: "wallets" },
        { name: "Watches", path: "watches" },
        { name: "Sunglasses", path: "sunglasses" },
        { name: "Jewelry", path: "jewelry" },
        { name: "Hats & Caps", path: "hats" },
      ],
    },
    {
      title: "Traditional & Cultural Wear",
      links: [
        { name: "Ankara & Native Wears", path: "ankara" },
        { name: "Kaftans & Agbada", path: "kaftan" },
        { name: "Aso-Ebi", path: "aso-ebi" },
        { name: "Hijabs & Abayas", path: "hijabs" },
        { name: "Head Ties & Scarves", path: "head-ties" },
      ],
    },
    {
      title: "Sports & Activewear",
      links: [
        { name: "Sportswear", path: "sportswear" },
        { name: "Tracksuits", path: "tracksuits" },
        { name: "Gym Wear", path: "gym-wear" },
        { name: "Sneakers", path: "sneakers-sports" },
        { name: "Sports Accessories", path: "sports-accessories" },
      ],
    },
    {
      title: "Fashion Accessories",
      links: [
        { name: "Belts", path: "belts" },
        { name: "Ties & Bowties", path: "ties" },
        { name: "Bracelets", path: "bracelets" },
        { name: "Rings", path: "rings" },
        { name: "Earrings", path: "earrings" },
        { name: "Necklaces", path: "necklaces" },
      ],
    },
    {
      title: "Brands",
      links: [
        { name: "Nike", path: "nike" },
        { name: "Adidas", path: "adidas" },
        { name: "Zara", path: "zara" },
        { name: "Gucci", path: "gucci" },
        { name: "H&M", path: "hm" },
        { name: "Prada", path: "prada" },
        { name: "Louis Vuitton", path: "louis-vuitton" },
      ],
    },
  ];

  return (
    <div className="p-4">
      <div>
        <h3 className="text-xl font-semibold mb-4">Show Categories</h3>
        <ul className="flex flex-row flex-wrap gap-4">
          {categories.map((cate, index) => (
            <li className="relative group" key={index}>
              {" "}
              {cate.title}{" "}
              <ul className="hidden absolute group-hover:block bg-gray-200 p-2 rounded shadow-md z-10">
                {cate.links.map((cate, idx) => (
                  <li key={idx}>
                    {" "}
                    <Link to={`/fashion/${cate.path}`}> {cate.name}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Fashion;
