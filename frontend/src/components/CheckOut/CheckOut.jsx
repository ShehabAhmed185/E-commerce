import axios from "axios";
import { useFormik } from "formik";
import React, { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";

import { CartContext } from "../context/CartContext";

export default function CheckOut() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const { cart, setCart, getCart } = useContext(CartContext);

  const headers = {
    token: localStorage.getItem("userToken"),
  };

  const validationSchema = Yup.object().shape({
    details: Yup.string().required("Details is required"),
    phone: Yup.string()
      .required("Phone is required")
      .matches(/^(002|\+20)?01[0125][0-9]{8}$/, "Ex:(01111111111)"),
    city: Yup.string().required("City is required"),
  });

  // REMOVE PRODUCT
  async function removeProduct(productId) {
    return axios.delete(
      `http://localhost:5000/removeProduct/${productId}`,
      { headers }
    );
  }

  // PAY + CLEAR CART
  async function PayNow(shippingAddress) {
    try {
      setLoading(true);

      // 1. create order / pay
      const { data } = await axios.post(
        `http://localhost:5000/payNow/${id}`,
        { shippingAddress },
        { headers }
      );

      // 2. remove all products in parallel (faster)
      if (cart?.products?.length > 0) {
        await Promise.all(
          cart.products.map((item) =>
            removeProduct(item.productId)
          )
        );
      }

      // 3. IMPORTANT: refresh cart in context (fix UI bug)
      if (getCart) {
        await getCart();
      } else if (setCart) {
        setCart({ products: [] });
      }

      // 4. go to invoice AFTER cart update
      navigate("/invoice", {
        state: {
          shippingAddress,
          orderData: data,
        },
      });
    } catch (error) {
      console.log("Checkout error:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    validationSchema,
    onSubmit: PayNow,
  });

  return (
    <div className="md:w-1/2 mx-auto my-8 py-7">
      <h3 className="text-3xl font-semibold mb-4">Check Out</h3>

      <form onSubmit={formik.handleSubmit}>
        <input
          type="text"
          name="details"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.details}
          placeholder="Details"
          className="block w-full border-b mb-4"
        />

        <input
          type="tel"
          name="phone"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.phone}
          placeholder="Phone"
          className="block w-full border-b mb-4"
        />

        <input
          type="text"
          name="city"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.city}
          placeholder="City"
          className="block w-full border-b mb-4"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-5 py-2 rounded"
          disabled={loading}
        >
          {loading ? "Loading..." : "Get Invoice"}
        </button>
      </form>
    </div>
  );
}