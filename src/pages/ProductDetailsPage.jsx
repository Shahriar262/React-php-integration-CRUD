import { useOutletContext, useParams } from "react-router";
import ProductDetails from "../components/ProductDetails";

function ProductDetailsPage() {
  const { id } = useParams();
  const { productList, loading, error } = useOutletContext();
  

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
    <main className="min-h-screen pt-3 pb-6 sm:pt-4 sm:pb-8 lg:pt-5 lg:pb-7">
      <div className="max-w-7xl mx-auto">
    
        <ProductDetails product={product} />
      </div>
    </main>
  );
}

export default ProductDetailsPage;
