import {
  useEffect,
  useState
} from "react";

import {
  useParams
} from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import {
  getProductById
} from "../services/productService";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  useEffect(() => {

    loadProduct();

  }, []);

  const loadProduct =
  async () => {

    const response =
      await getProductById(id);

    setProduct(response.data);
  };

  if (!product) {

    return (
      <MainLayout>
        Loading...
      </MainLayout>
    );
  }

  return (

    <MainLayout>

      <div
        className="
        bg-white
        p-6
        rounded
        shadow"
      >

        <h1
          className="
          text-2xl
          font-bold
          mb-4"
        >
          {product.productName}
        </h1>

        <div className="space-y-3">

          <p>
            <strong>Description:</strong>
            {" "}
            {product.description}
          </p>

          <p>
            <strong>Category:</strong>
            {" "}
            {product.category}
          </p>

          <p>
            <strong>Price:</strong>
            {" "}
            ₹{product.price}
          </p>

          <p>
            <strong>Quantity:</strong>
            {" "}
            {product.quantity}
          </p>

          <p>
            <strong>Status:</strong>
            {" "}
            {product.status}
          </p>

          <p>
            <strong>Created:</strong>
            {" "}
            {
              new Date(
                product.createdAt
              ).toLocaleString()
            }
          </p>

          <p>
            <strong>Updated:</strong>
            {" "}
            {
              new Date(
                product.updatedAt
              ).toLocaleString()
            }
          </p>

        </div>

      </div>

    </MainLayout>
  );
}

export default ProductDetails;