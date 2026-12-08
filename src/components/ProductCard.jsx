import { FaEdit } from "react-icons/fa";
import { FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router";

function ProductCard({ product, onClick, onDelete }) {

  const navigate = useNavigate();

  return (
    <div
      onClick={onClick}
      className="relative bg-white p-3 sm:p-4 flex shadow-xs flex-col items-center text-center hover:shadow-md transition-shadow overflow-hidden cursor-pointer"
    >
      {/* Product Image */}
      <div className="w-full h-40 sm:h-44 flex items-center justify-center -mt-5 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain transition-transform duration-300 ease-in-out hover:scale-110"
        />
      </div>

      {/* Product Name */}
      <h2 className="text-sm font-bold text-gray-900 line-clamp-1">
        {product.name}
      </h2>

      {/* Product Description */}
      <p className="text-[13px] text-gray-700 mt-1 line-clamp-2 min-h-10">
        {product.shortDescription}
      </p>

      {/* Product Price */}
      <p className="text-sm font-bold text-gray-900 mt-4 mb-5">
        Tk {product.price.toLocaleString("en-BD")}
      </p>

      {/* Action Icons */}
      <div className="flex items-center justify-between w-full px-4 mt-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/products/${product.id}/edit`);
          }}
          className="text-gray-500 hover:text-blue-600 transition-colors"
          title="Edit Product"
        >
          <FaEdit />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="text-gray-500 hover:text-red-600 transition-colors"
          title="Delete Product"
        >
          <FiTrash2 size={17} />
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
