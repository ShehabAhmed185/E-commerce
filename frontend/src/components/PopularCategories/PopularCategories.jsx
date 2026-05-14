import axios from "axios";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";

export default function PopularCategories() {
  const settings = {
    arrows: false,
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);

  async function getCategories() {
    try {
      const { data } = await axios.get("http://localhost:5000/getCategories");

      if (!data || !data.data) {
        setCategories([]);
      } else {
        setCategories(data.data);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load categories");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="my-6">
      <h2 className="text-3xl my-4 font-semibold">Shop popular category</h2>

      {loading && <p className="text-gray-500">Loading categories...</p>}

      {error && (
        <p className="text-red-500 font-medium">
          {error}
        </p>
      )}

      {!loading && categories.length === 0 && (
        <p className="text-gray-500">No categories found.</p>
      )}

      {!loading && categories.length > 0 && (
        <Slider {...settings}>
          {categories.map((category) => (
            <div key={category._id || category.categoryName} className="focus:outline-none px-2">
              <img
                loading="lazy"
                src={category.imgSrc ? category.imgSrc : "/images/placeholder.jpg"}
                className="h-[200px] w-full object-cover rounded-xl shadow-md"
                alt={category.categoryName || "category"}
              />
              <p className="text-lg text-center mt-2 font-medium">{category.categoryName}</p>
            </div>
          ))}
        </Slider>
      )}
    </div>
  );
}
