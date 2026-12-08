import { useNavigate } from "react-router";
import ProductForm from "../components/ProductForm";

function ProductCreate() {
 const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-gray-100 px-3 py-6 sm:px-5 sm:py-8 lg:px-8 lg:py-10">
      <div className="max-w-7xl mx-auto">
        <ProductForm onClose={()=>navigate("/")} />
      </div>
    </main>
  );
}

export default ProductCreate;