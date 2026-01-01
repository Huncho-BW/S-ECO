import React from "react";
import { Link } from "react-router-dom";

function Supermarket() {
  const superMarkets = [
    {
      link: "/supermarket/beverages",
      name: "supermarket beverages",
    },

    { link: "supermarket/food", name: "supermarket food" },
    {
      link: "supermarket/cleaning",
      name: "supermarket cleaning",
    },
    { link: "supermarket/personal-care", name: "supermarket personal-care" },
  ];

  return (
    <div className="p-4">
      {superMarkets.map((superMarket, index) => (
        <ul>
          <li>
            {" "}
            <Link key={index} to={superMarket.link}>
              {superMarket.name}
            </Link>
          </li>
        </ul>
      ))}
    </div>
  );
}

export default Supermarket;
