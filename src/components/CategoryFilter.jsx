import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

function CategoryFilter({
  categories,
  categoryLoading,
  selectedCategory,
  setSelectedCategory,
  setCurrentPage,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
    setIsOpen(false);
  };

  return (
    <section className="mb-5">
      <div className="flex items-center justify-between gap-2 mb-3">
        {/* Heading and Description */}
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-bold text-gray-800">
            Shop by Category
          </h2>

          <p className="text-[11px] sm:text-[13px] text-gray-600 mt-1">
            Find products from your favorite categories
          </p>
        </div>

        {/* Category Dropdown */}
        <div className="relative shrink-0">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 text-xs sm:text-[14.5px] font-medium text-gray-700 hover:text-blue-600 mr-1 sm:mr-3 whitespace-nowrap"
          >
            <span>
              {selectedCategory === 0
                ? "All Products"
                : categories.find(
                    (category) => category.id === selectedCategory,
                  )?.name}
            </span>
            <FaChevronDown
              className={`text-[10px] transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-44 sm:w-52 max-h-64 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg py-1">
              {/* All Products */}
              <button
                onClick={() => handleCategoryChange(0)}
                className={`block w-full text-left px-3 py-2.5 text-xs sm:text-sm ${
                  selectedCategory === 0
                    ? "text-blue-600 bg-blue-50 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                All Products
              </button>

              {/* API Categories */}
              {categoryLoading ? (
                <p className="px-3 py-2 text-xs text-gray-500">
                  Loading categories...
                </p>
              ) : (
                categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)}
                    className={`block w-full text-left px-3 py-2.5 text-xs sm:text-sm ${
                      selectedCategory === category.id
                        ? "text-blue-600 bg-blue-50 font-medium"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {category.name}
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default CategoryFilter;
