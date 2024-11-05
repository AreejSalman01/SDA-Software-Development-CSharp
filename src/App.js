import { useState, useEffect } from "react";
import axios from "axios";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";
import ProductsPage from "./pages/ProductsPage";
import Layout from "./components/layout/Layout";
import ProductDetailPage from "./pages/ProductDetailPage";
import WishlistPage from "./pages/WishistPage";
import NotFoundPage from "./pages/NotFoundPage";
import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import AccountCreatedPage from "./pages/AccountCreatedPage";
import UserProfile from "./components/User/UserProfile";
import ProtectedRoute from "./Utils/ProtectedRoute";
import DashboardPage from "./pages/DashboardPage";

function App() {
  const [productResponse, setProductRespons] = useState({
    products: [],
    totalCount: 0,
  });
  const [page, setPage] = useState(1);
  const [productList, setProductList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [allProductsCount, setAllProductsCount] = useState(0);
  const [partialProductCount, setpartialProductCount] = useState(0);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const limit = 10;
  const offset = (page - 1) * limit; // offset changes when page changes

  // console.log(productsUrl);

  function getUrl(searchTerm, minPrice) {
    let productsUrl = `http://localhost:5053/api/v1/products?&offset=${offset}&limit=${limit}&MaxPrice=${maxPrice}`;
   http://localhost:5053/api/v1/products?&offset=0&limit=10

    if (searchTerm) productsUrl += `&search=${searchTerm}`;

    if (minPrice) productsUrl += `&MinPrice=${minPrice}`;
    return productsUrl;
  }
  function fetchProducts() {
    axios
      .get(getUrl(searchTerm, minPrice))
      .then((response) => {
        setProductRespons(response.data);
        setAllProductsCount(response.data.totalCount);//13
        setProductList(response.data.products);
        setpartialProductCount(response.data.partialCount);//13 
        setLoading(false);
        // console.log(response.data.products.length);
        console.log(response);
      }) //successfull fetch
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchProducts();
  }, [offset, searchTerm, minPrice, maxPrice]); //in dependency array we add something that change

  const getUserDataUrl = "http://localhost:5053/api/v1/users/auth";
  const [userProfile, setUserProfile] = useState(null);
  const [userDataLoading, setUserDataLoading] = useState(true);

  function getUserData() {
    setUserDataLoading(true);
    const token = localStorage.getItem("token");

    axios
      .get(getUserDataUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setUserProfile(response.data);
        console.log(response);
        setUserDataLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setUserDataLoading(false);
      });
  }

  useEffect(() => {
    getUserData();
  }, []);

  let isAuthenticate = userProfile ? true : false;

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <Layout isAuthenticate={isAuthenticate} userProfile={userProfile} />
      ),
      children: [
        {
          path: "/",
          element: <HomePage />,
        },
        {
          path: "/products",
          element: (
            <ProductsPage
              loading={loading}
              error={error}
              productList={productList}
              productsCount={partialProductCount} //partial so number of pages changes
              page={page}
              handlePageChange={handlePageChange}
              limit={limit}
              setSearchTerm={setSearchTerm}
              setMinPrice={setMinPrice}
              setMaxPrice={setMaxPrice}
            />
          ),
        },
        {
          path: "/products/:productId",
          element: <ProductDetailPage />,
        },
        {
          path: "/wishList",
          element: <WishlistPage />,
        },
        {
          path: "/register",
          element: <RegisterPage />,
        },
        {
          path: "/login",
          element: <LoginPage getUserData={getUserData} />,
        },
        {
          path: "/accountcreated",
          element: <AccountCreatedPage />,
        },
        {
          path: "/profile",

          element: (
            <ProtectedRoute
              isAuthenticate={isAuthenticate}
              userDataLoading={userDataLoading}
              element={
                <UserProfile
                  userProfile={userProfile}
                  setUserProfile={setUserProfile}
                />
              }
            />
          ),
        },

        {
          path: "/dashboard",

          element: (
            <ProtectedRoute
              isAuthenticate={isAuthenticate}
              userDataLoading={userDataLoading}
              checkAdmin={true}
              userProfile={userProfile}
              element={<DashboardPage />}
            />
          ),
        },

        {
          path: "*",
          element: <NotFoundPage />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
  return (
    <div className="App">
      <ProductsPage
        productList={productList}
        productsCount={partialProductCount} //partial so number of pages changes
        page={page}
        handlePageChange={handlePageChange}
        limit={limit}
        setSearchTerm={setSearchTerm}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
      />
      {/*why not passing setPage instead of handleChange*/}
    </div>
  );
}

export default App;
