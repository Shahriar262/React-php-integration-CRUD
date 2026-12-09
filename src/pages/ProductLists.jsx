import { useNavigate, useOutletContext } from "react-router";
import ProductCard from "../components/ProductCard";
import { FaSpinner } from "react-icons/fa";
import toast from "react-hot-toast";
import CategoryFilter from "../components/CategoryFilter";
import { useState } from "react";

function ProductLists() {
  const {
    productList,
    setProductList,
    currentPage,
    setCurrentPage,
    perPage,
    loading,
    error,
    categories,
    categoryLoading,
  } = useOutletContext();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState(0);

  const productFilter =
    selectedCategory === 0
      ? productList
      : productList.filter(
          (product) => product.category_id === selectedCategory,
        );

  // Pagination

  const startIndex = (currentPage - 1) * perPage;
  const currentProducts = productFilter.slice(startIndex, startIndex + perPage);

  const totalPages = Math.ceil(productFilter.length / perPage);

  // delete functionality
  const handleDelete = (id) => {
    fetch(`${import.meta.env.VITE_API_URL}/products/delete.php?id=${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Product deletion failed.");
        }

        return res.json();
      })
      .then(() => {
        setProductList((prev) => {
          const updatedProducts = prev.filter((item) => item.id !== id);

          const totalPages = Math.max(
            1,
            Math.ceil(updatedProducts.length / perPage),
          );

          if (currentPage > totalPages) {
            setCurrentPage(totalPages);
          }

          return updatedProducts;
        });

        toast.success("Product deleted successfully!");
      })
      .catch((error) => {
        console.error(error);
        alert(error.message);
      });
  };

  return (
    <>
      <div className="bg-gray-100 px-3 py-4 sm:px-5 sm:py-5 lg:px-8 lg:py-6">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                Product Management
              </h1>

              <p className="text-xs sm:text-[13px] text-gray-600 mt-1">
                Manage your products and inventory
              </p>
            </div>

            <button
              onClick={() => navigate("/products/create")}
              className="w-full sm:w-auto shrink-0 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium rounded-lg"
            >
              + Add Product
            </button>
          </div>

          {/* Product Count */}
          {/* <div className="mb-4">
            <p className="text-xs sm:text-sm text-gray-600">
              Total Products:{" "}
              <span className="font-semibold">{productList.length}</span>
            </p>
          </div> */}

          <CategoryFilter
            categories={categories}
            categoryLoading={categoryLoading}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            setCurrentPage={setCurrentPage}
          ></CategoryFilter>

          {/* Product List */}
          {loading ? (
            <div className="flex justify-center py-20">
              <FaSpinner className="animate-spin text-3xl text-blue-600" />
            </div>
          ) : error ? (
            <p className="text-center text-red-600 py-10">{error}</p>
          ) : productList.length === 0 ? (
            <p className="text-center text-gray-500 py-10">
              No products found.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {currentProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => navigate(`/products/${product.id}`)}
                  onDelete={() => handleDelete(product.id)}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="w-full flex justify-center items-center gap-2 mt-6">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-600"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`px-4 py-2 rounded border ${
                  currentPage === index + 1
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                {index + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-600"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductLists;
