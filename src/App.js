import { useState, useEffect } from "react";
import axios from "axios";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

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

  const handleChange = (event, value) => {
    setPage(value);
  };

  const limit = 4;
  const offset = (page - 1) * limit; // offset changes when page changes

  // console.log(productsUrl);

  function getUrl(searchTerm, minPrice) {
    let productsUrl = `http://localhost:5053/api/v1/products?&offset=${offset}&limit=${limit}&MaxPrice=${maxPrice}`;

    if (searchTerm) productsUrl += `&search=${searchTerm}`;

    if (minPrice) productsUrl += `&MinPrice=${minPrice}`;
    return productsUrl;
  }
  function fetchProducts() {
    axios
      .get(getUrl(searchTerm, minPrice))
      .then((response) => {
        setProductRespons(response.data);
        setAllProductsCount(response.data.totalCount);
        setProductList(response.data.products);
        setpartialProductCount(response.data.partialCount);
        setLoading(false);
        // console.log(response.data.products.length);
        console.log(response);
      }) //successfull fetch
      .catch((error) => {
        setError(error);
        setLoading(false);      });
  }

  useEffect(() => {
    fetchProducts();
  }, [offset, searchTerm, minPrice, maxPrice]); //in dependency array we add something that change

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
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
              handleChange={handleChange}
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
          element: <LoginPage />,
        },
        {
          path: "/accountcreated",
          element: <AccountCreatedPage/>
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
        handleChange={handleChange}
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
