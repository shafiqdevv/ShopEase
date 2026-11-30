
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const initialFormData = {
  title: "",
  category: "",
  description: "",
  image: "",
  price: "",
  rate: 0,
  discount: 0,
  is_featured: false,
  is_new: false,
  is_popular: false,
};

const ProductForm = ({
  isOpen,
  onClose,
  onSubmit,
  categories = [],
  editingProduct,
}) => {
  const [formData, setFormData] = useState(initialFormData);

  // Fill form when editing, reset when creating
  useEffect(() => {
    if (isOpen && editingProduct) {
      setFormData({
        title: editingProduct.title || "",
        category: editingProduct.category || "",
        description: editingProduct.description || "",
        image: editingProduct.image || "",
        price: editingProduct.price || "",
        rate: editingProduct.rate ?? 0,
        discount: editingProduct.discount ?? 0,
        is_featured: editingProduct.is_featured ?? false,
        is_new: editingProduct.is_new ?? false,
        is_popular: editingProduct.is_popular ?? false,
      });
    } else if (isOpen) {
      setFormData(initialFormData);
    }
  }, [isOpen, editingProduct]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      category: Number(formData.category),
      price: Number(formData.price),
      rate: Number(formData.rate),
      discount: Number(formData.discount),
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">
            {editingProduct ? "Update Product" : "Create Product"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="title"
            placeholder="Product title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <textarea
            name="description"
            placeholder="Product description"
            value={formData.description}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            rows="3"
          />

          <input
            type="url"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="number"
            name="rate"
            placeholder="Rating (0-5)"
            value={formData.rate}
            onChange={handleChange}
            min="0"
            max="5"
            step="0.1"
            className="w-full rounded-lg border p-3"
          />

          <input
            type="number"
            name="discount"
            placeholder="Discount (%)"
            value={formData.discount}
            onChange={handleChange}
            min="0"
            max="100"
            className="w-full rounded-lg border p-3"
          />

          {/* Product flags */}
          <div className="grid grid-cols-2 gap-3">
            {[
              ["is_featured", "Featured"],
              ["is_new", "New Arrival"],
              ["is_popular", "Popular"],
            ].map(([name, label]) => (
              <label key={name} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name={name}
                  checked={formData[name]}
                  onChange={handleChange}
                />
                {label}
              </label>
            ))}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-5 py-2 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              {editingProduct ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
