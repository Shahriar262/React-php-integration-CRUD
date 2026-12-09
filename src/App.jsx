import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { Outlet } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [productList, setProductList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [error, setError] = useState("");

  // Products api
  const product_api_url = `${import.meta.env.VITE_API_URL}/products/`;

  // Categories api
  const category_api_url = `${import.meta.env.VITE_API_URL}/categories/`;

  const perPage = 12;

  useEffect(() => {
    fetch(product_api_url)
      .then((res) => res.json())
      .then((data) => {
        setProductList(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load products.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/categories/`)
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        setCategoryLoading(false);
      })
      .catch((error) => {
        console.error("Failed to load categories:", error);
        setCategoryLoading(false);
      });
  }, []);

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Toaster position="top-right" />

        <Header />

        <main className="flex-1">
          <Outlet
            context={{
              productList,
              setProductList,
              currentPage,
              setCurrentPage,
              perPage,
              loading,
              error,
              categories,
              categoryLoading,
            }}
          />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
