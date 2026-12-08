import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { Outlet } from "react-router";

function App() {
  const [productList, setProductList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = `${import.meta.env.VITE_API_URL}/products/`;
  console.log(API_URL);

  const perPage = 12;

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setTimeout(() => {
          setProductList(data);
          setLoading(false);
        }, 300);
      })
      .catch((err) => {
        setError("Failed to load products.");
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Toaster position="top-right" />

      <Outlet
        context={{
          productList,
          setProductList,
          currentPage,
          setCurrentPage,
          perPage,
          loading,
          error,
        }}
      />
    </>
  );
}

export default App;
