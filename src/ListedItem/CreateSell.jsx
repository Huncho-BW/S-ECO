import React, { useState } from "react";
import categories from "../Config/SellCategoriesApi";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AddLocationAltIcon from "@mui/icons-material/AddLocationAlt";
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";

function CreateSell() {
  const navigate = useNavigate();
  const [select, setselectCategories] = useState(null);
  const [selectSub, setselectedSub] = useState(null);
  const [selectedCate, setSelectedCate] = useState("");
  const [selectedPath, setSelectedPath] = useState("");
  const [discrip, setDiscription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState([]);
  const [query, setQuery] = useState("");
  const [suggestion, setSuggestion] = useState([]);
  const [productName, setProductname] = useState("");
  const [condition, setCondition] = useState(null);
  const [sellerName, setSellerName] = useState("");
  const [phoneNum, setPhoneNum] = useState("");
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState(null);
  const [color, setColor] = useState("");
  const [delivery, setDelivery] = useState(null);

  async function handleLocation(e) {
    const keyToken = "pk.9bfc5a2b69089535c40223c8dc4b7368";
    const value = e.target.value;
    setQuery(value);

    if (value.length > 3) {
      try {
        const req = await axios.get(
          ` https://api.locationiq.com/v1/autocomplete`,
          {
            params: {
              key: keyToken,
              q: value,
              limit: 5,
              format: "json",
            },
          }
        );

        setSuggestion(req.data);
      } catch (err) {
        console.error("Error fetching location:", err);
      }
    } else {
      setSuggestion([]);
    }
  }

  function handleImage(e) {
    const file = Array.from(e.target.files);
    if (file.length === 0) return alert("Please Select an Image ");

    setImage((prevValue) => [...prevValue, ...file]);
  }

  function updateDatedImage(e, index) {
    const file = e.target.files[0];
    if (!file) return;
    setImage((prevValue) =>
      prevValue.map((img, i) => (i === index ? file : img))
    );
  }

  async function handlieSubmit(e) {
    e.preventDefault();

    if (image.length === 0) return alert("Please Select an Image ");

    const formData = new FormData();
    formData.append("product", productName);
    formData.append("categories", selectedCate);
    formData.append("subCategories", selectedPath);
    formData.append("description", discrip);
    formData.append("price", price);
    formData.append("condi", condition);

    formData.append("location", query);
    formData.append("sell", sellerName);
    formData.append("email", email);
    formData.append("option", selected);
    formData.append("tel", phoneNum);
    formData.append("text", color);
    formData.append("delivery", delivery);
    formData.append("tel", phoneNum);

    image.forEach((img) => {
      formData.append("image", img);
    });

    try {
      const res = await axios.post(
        "http://localhost:8000/api/product",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      navigate("/saveProduct");
      console.log(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl flex flex-col shadow-md space-y-5  ">
      <div>
        <h1>Add New Product</h1>
      </div>

      <form onSubmit={handlieSubmit}>
        <fieldset className="flex flex-col">
          <legend className="m-3 p-2">
            Fill out the form below to list your product for sale
          </legend>

          <input
            type="text"
            onChange={(e) => setProductname(e.target.value)}
            value={productName}
            name="product"
            placeholder="Product Name"
            className="border rounded-xl m-2 p-2  focus:border-blue-400 outline-none"
          />

          <div className="m-2">
            <Listbox
              value={select}
              onChange={(value) => {
                setselectCategories(value);
                setselectedSub(null);
              }}
            >
              <ListboxButton className="border p-2 w-full text-left">
                {select ? select.cateTitle : "Select Category"}
              </ListboxButton>

              <ListboxOptions className="border mt-1 bg-white">
                {categories.map((cate) => (
                  <ListboxOption key={cate.cateTitle} value={cate}>
                    {cate.cateTitle}
                  </ListboxOption>
                ))}
              </ListboxOptions>
            </Listbox>

            {select && (
              <Listbox
                value={selectSub}
                onChange={(value) => {
                  setselectedSub(value);
                  setSelectedCate(select.cateTitle);
                  setSelectedPath(value.path);
                }}
              >
                <ListboxButton className="border p-2 w-full overflow-y-auto text-left">
                  {selectSub ? selectSub.path : "Select Sub Category"}
                </ListboxButton>

                <ListboxOptions className="max-h-60 overflow-y-auto border mt-1 bg-white ">
                  {select.subCate.map((sub, i) => (
                    <ListboxOption
                      className="border-b px-4 py-2 hover:bg-blue-100"
                      key={i}
                      value={sub}
                    >
                      {sub.path}
                    </ListboxOption>
                  ))}
                </ListboxOptions>
              </Listbox>
            )}

            {selectSub && (
              <div className="mt-3 text-sm text-gray-700">
                ✅ Selected: <b>{selectedCate}</b> → <b>{selectedPath}</b>
              </div>
            )}
          </div>

          <div className="flex flex-col m-2">
            <textarea
              onChange={(e) => setDiscription(e.target.value)}
              value={discrip}
              name="description"
              placeholder="Description"
              className="border w-100% h-24 focus:border-blue-400 outline-none "
            ></textarea>
            <label>optional</label>
          </div>

          <div className="flex items-center border rounded-lg px-3 py-2 w-full max-w-sm m-2">
            <span className="text-gray-600 mr-2 text-lg">₦</span>
            <input
              onChange={(e) => setPrice(e.target.value)}
              value={price}
              name="price"
              type="number"
              placeholder="Price"
              inputMode="decimal"
              className="flex-1 outline-none bg-transparent text-gray-800 placeholder-gray-400"
            />
          </div>

          <div className=" m-2 ">
            <div className="">Condition</div>

            <div className="flex  justify-between">
              <label> Brand New</label>
              <input
                type="radio"
                value="Brand New"
                onChange={(e) => setCondition(e.target.value)}
                name="condi"
              />

              <label>Used</label>
              <input
                type="radio"
                value="Used"
                onChange={(e) => setCondition(e.target.value)}
                name="condi"
              />

              <label>Fairly Used </label>
              <input
                type="radio"
                value="Fairly Used"
                onChange={(e) => setCondition(e.target.value)}
                name="condi"
              />
            </div>
          </div>

          <div className="flex flex-col space-y-3 m-2">
            <label className="font-medium text-gray-800">Upload Image</label>
            <h1 className="text-sm font-semibold text-gray-700">
              Add at least 1 photo to the category
            </h1>
            <span className="text-xs text-gray-500">
              The first picture is the title picture — click it to update or
              change.
            </span>

            <input
              name="image"
              type="file"
              multiple
              accept="image/*"
              onChange={handleImage}
              className="block text-sm text-gray-600
      file:mr-3 file:py-2 file:px-4
      file:rounded-md file:border-0
      file:text-sm file:font-semibold
      file:bg-gray-100 file:text-gray-700
      hover:file:bg-gray-200"
            />

            <div className="flex flex-wrap gap-3 mt-3">
              {image &&
                image.map((img, index) => (
                  <div
                    key={index}
                    className="relative group cursor-pointer"
                    onClick={() =>
                      document.getElementById(`update-${index}`).click()
                    }
                  >
                    <img
                      src={URL.createObjectURL(img)}
                      alt={`preview ${index}`}
                      className="w-24 h-24 object-cover rounded-lg border border-gray-300 shadow-sm hover:opacity-80 transition"
                    />

                    <input
                      id={`update-${index}`}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => updateDatedImage(e, index)}
                    />

                    {index === 0 && (
                      <span className="absolute top-1 left-1 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-md">
                        Main
                      </span>
                    )}
                  </div>
                ))}
            </div>
          </div>

          <div className="m-2">
            <input
              type="text"
              value={query}
              name="location"
              onChange={handleLocation}
              placeholder="Choose location"
              className="border rounded-lg w-full p-2"
            />

            {suggestion.length > 0 && (
              <ul className="border rounded-lg mt-2 bg-white shadow">
                {suggestion.map((place, index) => (
                  <li
                    key={index}
                    className="p-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setQuery(place.display_name);
                      setSuggestion([]);
                    }}
                  >
                    {place.display_name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex m-2 justify-between">
            <input
              type="text"
              placeholder="Seller Name"
              className="border rounded-xl  p-2"
              onChange={(e) => setSellerName(e.target.value)}
              value={sellerName}
              name="sell"
            />
            <input
              type="email"
              name="email"
              placeholder="Contact Email"
              className="border rounded-xl  p-2"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
            <input
              type="tel"
              name="tel"
              placeholder="Phone Contact"
              className="border rounded-xl  p-2"
              onChange={(e) => setPhoneNum(e.target.value)}
              value={phoneNum}
            />
          </div>

          <div className="m-2">
            <select
              className="border border-gray-300 rounded-md p-2 w-full bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="option"
              onChange={(e) => setSelected(e.target.value)}
            >
              <option value="">Select Gender</option>
              <option value="Boy">Boy</option>
              <option value="girl">girl</option>
              <option value="unisex">unisex</option>
            </select>
          </div>

          <div className="block m-2  focus-within:shadow-lg">
            <input
              type="text"
              placeholder="Type color "
              className="border   focus-within:border-blue-500 rounded-xl outline-none p-2"
              onChange={(e) => setColor(e.target.value)}
              value={color}
            />
          </div>

          <div className="mt-5">
            <label
              htmlFor="delivery"
              className="block text-sm font-medium text-gray-800 mb-2"
            >
              Delivery Option
            </label>

            <select
              id="delivery"
              name="delivery"
              className="w-full border border-gray-300 rounded-md p-2 text-gray-700 
      bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
      transition ease-in-out"
              onChange={(e) => setDelivery(e.target.value)}
            >
              <option value="">Select Delivery Option</option>
              <option value="Door Pick Up">Door Pick Up</option>
              <option value="Door Drop Off">Door Drop Off</option>
            </select>

            <p className="text-xs text-gray-500 mt-1">
              Choose how you want to deliver your product.
            </p>
          </div>

          <div>
            <button
              type="submit"
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold shadow-sm transition"
            >
              Submit Listing
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  );
}

export default CreateSell;
