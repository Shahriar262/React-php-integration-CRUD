import { useNavigate, useOutletContext, useParams } from "react-router";
import ProductDetails from "../components/ProductDetails";

function ProductDetailsPage() {
  const { id } = useParams();
  const { productList, loading, error } = useOutletContext();
  const navigate = useNavigate();

  const product = productList.find((item) => item.id === Number(id));

  if (loading) {
    return <p>Loading product...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }
  
  if (!product) {
    return <p>Product not found!</p>;
  }

  return (
    <main className="min-h-screen bg-gray-100 px-3 py-6 sm:px-5 sm:py-8 lg:px-8 lg:py-10">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="mb-5 px-4 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-200 rounded-lg"
        >
          ← Back to Products
        </button>

        <ProductDetails product={product} />
      </div>
    </main>
  );
}

export default ProductDetailsPage;
