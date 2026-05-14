import axios from "axios";
import React, { useEffect, useState } from "react";
import Loading from "../Loading/Loading";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [subCategories, setSubCategories] = useState(null);
  const [category, setCategory] = useState(null);
  const [subLoading, setSubLoading] = useState(false);

  async function getCategories() {
    try {
      setLoading(true);
      const { data } = await axios.get("http://localhost:5000/getCategories");

      if (!data || !data.data) {
        setCategories([]);
      } else {
        setCategories(data.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function getSubCategories(categoryId) {
    try {
      setSubLoading(true);
      let { data } = await axios.get(
        `http://localhost:5000/getSubCategories/${categoryId}`
      );
      setSubCategories(data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setSubLoading(false);
    }
  }

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <>
      <h2 className="text-3xl my-4">All Categories</h2>
      {loading ? (
        <Loading />
      ) : categories && categories.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              onClick={() => {
                getSubCategories(category._id);
                setCategory(category.categoryName);
              }}
              key={category._id}
              className="w-full bg-white border cursor-pointer border-gray-200 rounded-lg shadow hover:shadow-2xl hover:scale-[1.02] duration-500"
            >
              <div>
                <img
                  loading="lazy"
                  className="rounded-t-lg w-full h-[400px] object-cover"
                  src={category.imgSrc || "/images/placeholder.jpg"}
                  alt={category.categoryName}
                />
              </div>
              <div className="p-5">
                <h5 className="text-xl font-semibold tracking-tight text-green-600">
                  {category.categoryName}
                </h5>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No categories found.</p>
      )}

      {/* Subcategories Section */}
      {subCategories ? (
        <>
          <h2 className="text-3xl py-4 my-8 text-center text-green-600 border-t">
            {category}
          </h2>

          {subLoading ? (
            <Loading />
          ) : (
            <div className="space-y-6">
              {subCategories.map((subcategory) => (
                <div
                  key={subcategory._id}
                  className="bg-white border border-gray-200 rounded-lg shadow p-6"
                >
                  {/* Subcategory Name */}
                  {/* <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                    {subcategory._id}
                  </h3> */}

                  {/* Items Full Width */}
                  {subcategory.items && subcategory.items.length > 0 ? (
                    <div className="space-y-3">
                      {subcategory.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="w-full p-4 bg-gray-50 border rounded-lg text-gray-700 hover:bg-gray-100 duration-200"
                        >
                          {item.itemName || item}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-400 italic">No items available</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      ) : null}
    </>
  );
}
