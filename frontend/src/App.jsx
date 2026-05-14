import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";

import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import Cart from "./components/Cart/Cart";
import Productes from "./components/Productes/Productes";
import Categories from "./components/Categories/Categories";
import Brands from "./components/Brands/Brands";
import Login from "./components/Login/Login";
import Regestier from "./components/Regestier/Regestier";
import Notfound from "./components/Notfound/Notfound";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import Wishlist from "./components/Wishlist/Wishlist";
import CheckOut from "./components/CheckOut/CheckOut";
import AllOrders from "./components/AllOrders/AllOrders";
import ForgetPassword from "./components/ForgetPassword/ForgetPassword";
import ResetPassword from "./components/ResetPassword/ResetPassword";
import EnterNewPassword from "./components/EnterNewPassword/EnterNewPassword";
import Invoice from "./components/Invoice/Invoice";

import ProtectedComponent from "./components/ProtectedComponent/ProtectedComponent";
import ProtectedUser from "./components/ProtectedUser/ProtectedUser";

import NameContextProvider from "./components/context/NameContext";
import CartContextProvider from "./components/context/CartContext";
import WishlistContextProvider from "./components/context/WishlistContext";

import { Toaster } from "react-hot-toast";

import "../node_modules/@fortawesome/fontawesome-free/css/all.min.css";

function App() {

  let routers = createBrowserRouter([
    {
      path: "",
      element: <Layout />,

      children: [

        // HOME

        {
          index: true,

          element: (
            <ProtectedComponent>
              <Home />
            </ProtectedComponent>
          ),
        },

        // CART

        {
          path: "cart",

          element: (
            <ProtectedComponent>
              <Cart />
            </ProtectedComponent>
          ),
        },

        // CHECKOUT

        {
          path: "checkout/:id",

          element: (
            <ProtectedComponent>
              <CheckOut />
            </ProtectedComponent>
          ),
        },

        // INVOICE

        {
          path: "invoice",

          element: (
            <ProtectedComponent>
              <Invoice />
            </ProtectedComponent>
          ),
        },

        // ALL ORDERS

        {
          path: "allorders",

          element: (
            <ProtectedComponent>
              <AllOrders />
            </ProtectedComponent>
          ),
        },

        // WISHLIST

        {
          path: "wishlist",

          element: (
            <ProtectedComponent>
              <Wishlist />
            </ProtectedComponent>
          ),
        },

        // PRODUCTS

        {
          path: "products",

          element: (
            <ProtectedComponent>
              <Productes />
            </ProtectedComponent>
          ),
        },

        // CATEGORIES

        {
          path: "categories",

          element: (
            <ProtectedComponent>
              <Categories />
            </ProtectedComponent>
          ),
        },

        // BRANDS

        {
          path: "brands",

          element: (
            <ProtectedComponent>
              <Brands />
            </ProtectedComponent>
          ),
        },

        // LOGIN

        {
          path: "login",

          element: (
            <ProtectedUser>
              <Login />
            </ProtectedUser>
          ),
        },

        // REGISTER

        {
          path: "register",

          element: (
            <ProtectedUser>
              <Regestier />
            </ProtectedUser>
          ),
        },

        // FORGET PASSWORD

        {
          path: "forgetpassword",

          element: (
            <ProtectedUser>
              <ForgetPassword />
            </ProtectedUser>
          ),
        },

        // RESET PASSWORD

        {
          path: "resetpassword",

          element: (
            <ProtectedUser>
              <ResetPassword />
            </ProtectedUser>
          ),
        },

        // ENTER NEW PASSWORD

        {
          path: "enternewpassword",

          element: (
            <ProtectedUser>
              <EnterNewPassword />
            </ProtectedUser>
          ),
        },

        // PRODUCT DETAILS

        {
          path: "details/:id",

          element: (
            <ProtectedComponent>
              <ProductDetails />
            </ProtectedComponent>
          ),
        },

        {
          path: "products/details/:id",

          element: (
            <ProtectedComponent>
              <ProductDetails />
            </ProtectedComponent>
          ),
        },

        // NOT FOUND

        {
          path: "*",
          element: <Notfound />,
        },

      ],
    },
  ]);

  return (
    <>

      <CartContextProvider>

        <WishlistContextProvider>

          <NameContextProvider>

            <RouterProvider router={routers} />

            <Toaster />

          </NameContextProvider>

        </WishlistContextProvider>

      </CartContextProvider>

    </>
  );
}

export default App;