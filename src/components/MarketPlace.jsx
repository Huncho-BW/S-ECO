import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MarketPlace() {
  // TODO: Make the layout fully responsive for mobile and desktop using Tailwind grid/flex utilities
  // TODO: Fix class → className issues (some places still use "class" instead of "className")
  // TODO: Consider lazy loading images to improve performance on pages with many products
  //       Example: <img loading="lazy" ... />
  // TODO: Add empty state or error handling if no products are returned or fetch fails
  // TODO: Replace placeholder Link="#" with actual routes to product detail pages
  // TODO: Optionally implement pagination for large product lists to reduce initial load
  // TODO: Later, integrate CDN for resized images to improve global delivery speed
  // TODO: Optionally, add caching on the frontend (e.g., React Query, SWR) to avoid repeated API calls
  // TODO: Adjust Tailwind classes for price/product info to make text more readable and clean

  const [product, setProduct] = useState([]);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/product");
        console.log("This is my listed Product : ", res.data.allproductListing);
        setProduct(res.data.allproductListing);
      } catch (err) {
        console.error(" the product Fetch has an Error :", err);
      }
    };
    fetchProduct(); // call it back
  }, []);

  return (
    <div>
      <h3>Top Deals Today</h3>
      <div className=" flex flex-wrap gap-4 ">
        {product.map((item, i) => (
          <div className="flex flex-wrap gap-4 border p-4 w-100 h-120" key={i}>
            <div>
              <Link to="#">
                <div>
                  <img
                    className="w-20 h-20 "
                    src="/images/avater4.jpg"
                    alt=""
                  />
                </div>
              </Link>
              <div>
                <Link to="#">
                  <img
                    className=" object-cover "
                    src={`http://localhost:8000/api/product/image/${encodeURIComponent(
                      item.files[0].filename
                    )}?w=200&h=200`}
                    alt={item.meta.cate.subCate.listedProduct.product}
                    loading="lazy"
                  />

                  <h1>
                    {" "}
                    <span class="text-gray-600 mr-2 text-lg">₦</span>
                    {item.meta.cate.subCate.listedProduct.price}
                  </h1>
                  <h3 className="text-gray-800 font-semibold  justify flex-wrap ">
                    {item.meta.cate.subCate.listedProduct.product}{" "}
                  </h3>
                  <p className="text-gray-600 justify flex-wrap">
                    {item.meta.cate.subCate.listedProduct.description}
                  </p>
                  <p className="text-gray-600 justify flex-wrap">
                    {item.meta.cate.subCate.listedProduct.delivery}{" "}
                  </p>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MarketPlace;
