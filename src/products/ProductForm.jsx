import { useForm } from "react-hook-form";

const ProductForm = ({
  defaultValues,
  onSubmit,
  loading
}) => {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 bg-white p-6 rounded shadow"
    >

      <div>
        <label>Product Name</label>

        <input
          className="w-full border p-2 rounded"
          {...register("productName", {
            required: "Product Name Required",
            minLength: {
              value: 3,
              message:
                "Minimum 3 characters"
            }
          })}
        />

        <p className="text-red-500 text-sm">
          {errors.productName?.message}
        </p>
      </div>

      <div>
        <label>Description</label>

        <textarea
          rows={4}
          className="w-full border p-2 rounded"
          {...register("description", {
            required: "Description Required"
          })}
        />

        <p className="text-red-500 text-sm">
          {errors.description?.message}
        </p>
      </div>

      <div>
        <label>Category</label>

        <input
          className="w-full border p-2 rounded"
          {...register("category", {
            required: "Category Required"
          })}
        />

        <p className="text-red-500 text-sm">
          {errors.category?.message}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">

        <div>
          <label>Price</label>

          <input
            type="number"
            className="w-full border p-2 rounded"
            {...register("price", {
              required: "Price Required",
              min: {
                value: 1,
                message:
                  "Price must be greater than 0"
              }
            })}
          />

          <p className="text-red-500 text-sm">
            {errors.price?.message}
          </p>
        </div>

        <div>
          <label>Quantity</label>

          <input
            type="number"
            className="w-full border p-2 rounded"
            {...register("quantity", {
              required: "Quantity Required",
              min: {
                value: 0,
                message:
                  "Quantity cannot be negative"
              }
            })}
          />

          <p className="text-red-500 text-sm">
            {errors.quantity?.message}
          </p>
        </div>

      </div>

      <div>
        <label>Status</label>

        <select
          className="w-full border p-2 rounded"
          {...register("status")}
        >
          <option value="Active">
            Active
          </option>

          <option value="Inactive">
            Inactive
          </option>
        </select>
      </div>

      <button
        disabled={loading}
        className="
          bg-blue-600
          text-white
          px-4
          py-2
          rounded"
      >
        {
          loading
            ? "Saving..."
            : "Save Product"
        }
      </button>

    </form>
  );
};

export default ProductForm;