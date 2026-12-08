import React from "react";
import EditForm from "../components/EditForm";
import { useNavigate, useOutletContext, useParams } from "react-router";

export default function ProductEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { productList } = useOutletContext();

  const product = productList.find((product) => product.id === Number(id));

  return (
    <div>
      <main className="min-h-screen bg-gray-100 px-3 py-6 sm:px-5 sm:py-8 lg:px-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <EditForm onClose={() => navigate("/")} product={product} />
        </div>
      </main>
    </div>
  );
}
