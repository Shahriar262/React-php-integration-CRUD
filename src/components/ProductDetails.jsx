import { useState } from "react";

function ProductDetails({ product }) {
  const images = product.images || [];
  const specifications = product.specifications || {};
  const features = product.features || [];

  const [selectedImage, setSelectedImage] = useState(images[0]);

  const productInfo = [
    ["Category", product.category],
    ["Brand", product.brand || "Not specified"],
    ["Model", product.model || "Not specified"],
    ["Warranty", product.warranty || "Not specified"],
    ["Available Quantity", `${product.stock} Units`],
  ];

  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        {/* <div className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
          Home <span className="mx-1.5 sm:mx-2">/</span>
          {product.category}
          <span className="mx-1.5 sm:mx-2">/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </div> */}

        {/* Main Product */}
        <div className="p-2 sm:p-4 lg:p-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Gallery */}
            <div>
              <div className="border border-gray-300 rounded-lg h-56 sm:h-72 lg:h-[350px] flex items-center justify-center p-4 sm:p-6">
                {images.length > 0 && (
                  <img
                    src={selectedImage}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain"
                  />
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className={`shrink-0 w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-lg p-2 bg-white border ${
                      image === selectedImage
                        ? "border-blue-600"
                        : "border-gray-300"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Information */}
            <div>
              <p className="text-xs text-gray-600">
                {product.brand} {product.model}
              </p>

              <h1 className="text-base sm:text-lg font-bold text-gray-900 leading-snug mt-1">
                {product.name}
              </h1>

              {/* Price */}
              <div className="border-y border-gray-300 py-[14px] mt-2">
                <p className="text-xs sm:text-[12.5px] font-medium text-gray-600">
                  Price
                </p>
                <p className="text-base font-bold text-blue-700 mt-1">
                  Tk {Number(product.price).toLocaleString("en-BD")}
                </p>
              </div>

              {/* Availability */}
              <div className="flex items-center gap-2 mt-3">
                <span
                  className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${
                    product.stock > 0 ? "bg-green-600" : "bg-red-600"
                  }`}
                />
                <span
                  className={`text-sm font-semibold ${
                    product.stock > 0 ? "text-green-700" : "text-red-700"
                  }`}
                >
                  {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              {/* Product Details */}
              <div className="mt-3 border border-gray-300 rounded-lg divide-y divide-gray-300">
                {productInfo.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-2 gap-2 sm:gap-4 px-3 sm:px-4 py-3 sm:py-3.5 text-xs "
                  >
                    <span className="text-gray-600">{label}</span>
                    <span className="font-semibold text-gray-900 text-right break-words">
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Overview */}
              <div className="mt-5">
                <h2 className="text-base font-bold">
                  Product Overview
                </h2>
                <p className="text-[13.5px] leading-6 sm:leading-7">
                  {product.shortDescription || product.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <section className="bg-white rounded-lg p-3 sm:p-5 mt-3 sm:mt-4">
          <h2 className="text-lg sm:text-xl font-bold">Product Description</h2>

          <div className="h-px bg-gray-300 mt-3 sm:mt-4 mb-4 sm:mb-5" />

          <p className="text-sm sm:text-base leading-7 sm:leading-8 max-w-5xl">
            {product.description}
          </p>
        </section>

        {/* Key Features */}
        <section className="bg-white rounded-lg p-3 sm:p-5 mt-3 sm:mt-4">
          <h2 className="text-lg sm:text-xl font-bold">Key Features</h2>

          <div className="h-px bg-gray-300 mt-3 sm:mt-4 mb-4 sm:mb-5" />

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 sm:gap-y-4">
            {features.map((feature, index) => (
              <li
                key={index}
                className="flex gap-2 sm:gap-3 text-sm sm:text-base"
              >
                <span className="text-green-600 font-bold shrink-0">✓</span>
                <span className="leading-6 sm:leading-7">{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Specifications */}
        <section className="bg-white rounded-lg p-3 sm:p-5 mt-3 sm:mt-4">
          <h2 className="text-lg sm:text-xl font-bold">Specifications</h2>

          <div className="h-px bg-gray-300 mt-3 sm:mt-4 mb-4 sm:mb-5" />

          <div className="max-w-5xl border border-gray-300 rounded-lg overflow-hidden">
            {Object.entries(specifications).map(([key, value], index) => (
              <div
                key={key}
                className={`grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-6 px-3 sm:px-5 py-3 sm:py-4 text-sm sm:text-base ${
                  index % 2 === 0 ? "bg-gray-100" : "bg-white"
                }`}
              >
                <span className="font-semibold text-gray-800">{key}</span>
                <span className="text-gray-700 break-words">{value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default ProductDetails;
