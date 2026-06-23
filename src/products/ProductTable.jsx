import {
  Link
} from "react-router-dom";

const ProductTable = ({
  products,
  onDelete
}) => {

  return (

    <table
      className="
      w-full
      bg-white
      shadow"
    >

      <thead>

        <tr
          className="
          bg-gray-100"
        >

          <th>Name</th>
          <th>Category</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Status</th>
          <th>Actions</th>

        </tr>

      </thead>

      <tbody>

        {
          products.map(
            (product) => (

              <tr
                key={product._id}
              >

                <td>
                  {product.productName}
                </td>

                <td>
                  {product.category}
                </td>

                <td>
                  ₹{product.price}
                </td>

                <td>
                  {product.quantity}
                </td>

                <td>
                  {product.status}
                </td>

                <td
                  className="
                  flex gap-2"
                >

                  <Link
                    to={`/products/${product._id}`}
                  >
                    View
                  </Link>

                  <Link
                    to={`/products/edit/${product._id}`}
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() =>
                      onDelete(
                        product._id
                      )
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            )
          )
        }

      </tbody>

    </table>
  );
};

export default ProductTable;