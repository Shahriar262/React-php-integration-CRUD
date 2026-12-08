import { useState } from "react";
import toast from "react-hot-toast";
import { useOutletContext } from "react-router";

function EditForm({ onClose, product }) {
  const [name, setName] = useState(product.name);
  const [brand, setBrand] = useState(product.brand);
  const [model, setModel] = useState(product.model);
  const [category, setCategory] = useState(String(product.category_id));
  const [price, setPrice] = useState(product.price);
  const [stock, setStock] = useState(product.stock);
  const [warranty, setWarranty] = useState(product.warranty);
  const [images, setImages] = useState(product.images);
  const [shortDescription, setShortDescription] = useState(
    product.shortDescription,
  );
  const [description, setDescription] = useState(product.description);
  const [specifications, setSpecifications] = useState(product.specifications);
  const [features, setFeatures] = useState(product.features);

  const { setProductList } = useOutletContext();

  const handleSubmit = (e) => {
    e.preventDefault();

    const categories = {
      1: "Electronics",
      2: "Accessories",
      3: "Furniture",
      4: "Office Supplies",
      7: "Networking",
      8: "Office Equipment",
      9: "Power Backup",
      10: "Storage",
    };

    const updatedProduct = {
      id: product.id,
      name,
      brand,
      model,
      category_id: Number(category),
      category: categories[category],
      price: Number(price),
      stock: Number(stock),
      warranty,
      images,
      shortDescription,
      description,
      specifications,
      features,
    };

    fetch(
      `${import.meta.env.VITE_API_URL}/products/update.php?id=${product.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProduct),
      },
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Product update failed.");
        }

        return res.json();
      })
      .then(() => {
        setProductList((prev) =>
          prev.map((item) => (item.id === product.id ? updatedProduct : item)),
        );

        toast.success("Product updated successfully!");

        onClose();
      })
      .catch((error) => {
        console.error(error);
        alert(error.message);
      });
  };

  const inputStyle =
    "w-full min-w-0 border border-gray-300 rounded-lg px-3 py-2 sm:py-2.5 text-xs sm:text-sm lg:text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

  const labelStyle =
    "block text-xs sm:text-sm font-medium text-gray-700 mb-1.5";

  const sectionTitleStyle =
    "text-sm sm:text-base font-semibold text-gray-800 mb-3 sm:mb-4";

  return (
    <div className="w-full min-w-0 bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-5 lg:p-7 mb-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-5 sm:mb-7">
        <div>
          <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900">
            Edit Product
          </h2>
          <p className="text-[11px] sm:text-xs lg:text-sm text-gray-500 mt-1">
            Update the product information below
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="shrink-0 text-gray-500 hover:text-gray-800 text-lg sm:text-xl"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-7">
        {/* Basic Information */}
        <div>
          <h3 className={sectionTitleStyle}>Basic Information</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
            <div>
              <label className={labelStyle}>Product Name</label>
              <input
                type="text"
                placeholder="Enter product name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Brand</label>
              <input
                type="text"
                placeholder="Enter brand"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Model</label>
              <input
                type="text"
                placeholder="Enter model"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputStyle}
              >
                <option value="" disabled>
                  Select category
                </option>
                <option value="1">Electronics</option>
                <option value="2">Accessories</option>
                <option value="3">Furniture</option>
                <option value="4">Office Supplies</option>
                <option value="7">Networking</option>
                <option value="8">Office Equipment</option>
                <option value="9">Power Backup</option>
                <option value="10">Storage</option>
              </select>
            </div>

            <div>
              <label className={labelStyle}>Price (Tk)</label>
              <input
                type="number"
                placeholder="Enter price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Stock</label>
              <input
                type="number"
                placeholder="Enter stock quantity"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Warranty</label>
              <input
                type="text"
                placeholder="e.g. 1 Year"
                value={warranty}
                onChange={(e) => setWarranty(e.target.value)}
                className={inputStyle}
              />
            </div>
          </div>
        </div>

        {/* Images */}
        <div>
          <h3 className={sectionTitleStyle}>Product Images</h3>

          <label className={labelStyle}>Image URLs</label>
          <textarea
            rows="3"
            placeholder="Enter image URLs, one per line"
            value={images.join("\n")}
            onChange={(e) => setImages(e.target.value.split("\n"))}
            className={inputStyle}
          />
          <p className="text-[10px] sm:text-xs text-gray-500 mt-1">
            Add multiple image URLs, one URL per line.
          </p>
        </div>

        {/* Description */}
        <div>
          <h3 className={sectionTitleStyle}>Product Description</h3>

          <div className="space-y-3 sm:space-y-4">
            <div>
              <label className={labelStyle}>Short Description</label>
              <textarea
                rows="2"
                placeholder="Write a short product description"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Full Description</label>
              <textarea
                rows="4"
                placeholder="Write detailed product information"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={inputStyle}
              />
            </div>
          </div>
        </div>

        {/* Specifications and Features */}
        <div>
          <h3 className={sectionTitleStyle}>Specifications & Features</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
            <div>
              <label className={labelStyle}>Specifications</label>
              <textarea
                rows="4"
                placeholder={"USB Connection\nComfortable Keys\nDurable Design"}
                value={specifications.join("\n")}
                onChange={(e) => setSpecifications(e.target.value.split("\n"))}
                className={inputStyle}
              />
              <p className="text-[10px] sm:text-xs text-gray-500 mt-1">
                Enter one specification per line.
              </p>
            </div>

            <div>
              <label className={labelStyle}>Features</label>
              <textarea
                rows="4"
                placeholder={
                  "Easy setup\nSuitable for office use\nDurable design"
                }
                value={features.join("\n")}
                onChange={(e) => setFeatures(e.target.value.split("\n"))}
                className={inputStyle}
              />
              <p className="text-[10px] sm:text-xs text-gray-500 mt-1">
                Enter one feature per line.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 border-t border-gray-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
          >
            Update Product
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditForm;
